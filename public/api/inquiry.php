<?php
/**
 * HOLZ (https://www.holz.com.tr) — İsimtescil Linux Hosting PHP Talep & E-Posta Servisi
 *
 * - İletişim formundan gelen randevu/teklif taleplerini doğrudan info@holz.com.tr adresine
 *   UTF-8 Türkçe HTML e-posta (ve varsa yüklenen referans fotoğrafı ekli) olarak iletir.
 * - Türkiye telefon numarası doğrulama (+90 normalizasyonu), honeypot spam koruması,
 *   same-origin doğrulaması ve IP hız limiti (15 dk / maks 8 talep) içerir.
 * - Sunucu e-posta gönderimi başarısız olursa ASLA sahte "gönderildi" dönmez;
 *   mode: "whatsapp_handoff" döndürerek ziyaretçiyi dürüstçe WhatsApp'a (0532 678 08 27) aktarır.
 */

declare(strict_types=1);

// -----------------------------------------------------------------------------
// YAPILANDIRMA (İsimtescil cPanel kurumsal e-posta adresiniz)
// -----------------------------------------------------------------------------
$LEAD_TO_EMAIL    = 'info@holz.com.tr';
$LEAD_FROM_EMAIL  = 'info@holz.com.tr'; // cPanel'de açtığınız @holz.com.tr adresiyle SPF/DKIM uyumlu
$LEAD_FROM_NAME   = 'HOLZ Web Sitesi';

// İsteğe bağlı Telegram bildirimi (doldurulursa e-postaya ek olarak anında Telegram'a da düşer)
$TELEGRAM_BOT_TOKEN = '';
$TELEGRAM_CHAT_ID   = '';

// -----------------------------------------------------------------------------
// GÜVENLİK BAŞLIKLARI
// -----------------------------------------------------------------------------
header('Content-Type: application/json; charset=UTF-8');
header('Cache-Control: no-store, private');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex, nofollow');

$method = isset($_SERVER['REQUEST_METHOD']) ? strtoupper((string)$_SERVER['REQUEST_METHOD']) : 'GET';
if ($method === 'OPTIONS') {
    header('Allow: POST, OPTIONS');
    http_response_code(200);
    exit;
}

if ($method !== 'POST') {
    header('Allow: POST, OPTIONS');
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Yalnızca POST isteği desteklenir.'], JSON_UNESCAPED_UNICODE);
    exit;
}

// -----------------------------------------------------------------------------
// YARDIMCI FONKSİYONLAR
// -----------------------------------------------------------------------------
function holz_json_exit(int $status, array $payload): void
{
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function holz_is_allowed_origin(): bool
{
    $fetchSite = strtolower((string)($_SERVER['HTTP_SEC_FETCH_SITE'] ?? ''));
    if ($fetchSite === 'cross-site') {
        return false;
    }

    $origin = trim((string)($_SERVER['HTTP_ORIGIN'] ?? ''));
    $host   = strtolower(trim(explode(',', (string)($_SERVER['HTTP_HOST'] ?? ''))[0]));
    if ($origin === '') {
        return $fetchSite === 'same-origin' || $fetchSite === '';
    }

    $parsed = parse_url($origin);
    if (!is_array($parsed) || empty($parsed['host'])) {
        return false;
    }

    $originHost = strtolower((string)$parsed['host']);
    $originPort = isset($parsed['port']) ? ':' . $parsed['port'] : '';
    if ($host !== '' && ($originHost === $host || ($originHost . $originPort) === $host)) {
        return true;
    }

    if (preg_match('/^(?:www\.)?holz\.com\.tr$/i', $originHost)) {
        return true;
    }

    return false;
}

function holz_client_ip(): string
{
    $raw = (string)($_SERVER['REMOTE_ADDR'] ?? 'unknown');
    $ip  = trim(explode(',', $raw)[0]);
    return substr(preg_replace('/[^0-9a-fA-F:\.]/', '', $ip) ?: 'unknown', 0, 64);
}

function holz_check_rate_limit(string $ip, int $maxReq = 8, int $windowSec = 900): bool
{
    $file = rtrim(sys_get_temp_dir(), DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR . 'holz_rl_' . sha1($ip) . '.json';
    $now  = time();
    $hits = [];

    if (is_file($file)) {
        $raw = @file_get_contents($file);
        if (is_string($raw)) {
            $decoded = json_decode($raw, true);
            if (is_array($decoded)) {
                foreach ($decoded as $ts) {
                    if (is_int($ts) && ($now - $ts) < $windowSec) {
                        $hits[] = $ts;
                    }
                }
            }
        }
    }

    if (count($hits) >= $maxReq) {
        @file_put_contents($file, json_encode($hits), LOCK_EX);
        return false;
    }

    $hits[] = $now;
    @file_put_contents($file, json_encode($hits), LOCK_EX);
    return true;
}

function holz_normalize_tr_phone(string $raw): ?array
{
    $digits = preg_replace('/\D+/', '', $raw) ?? '';
    $ten    = $digits;

    if (strpos($ten, '0090') === 0 && strlen($ten) === 14) {
        $ten = substr($ten, 4);
    } elseif (strpos($ten, '90') === 0 && strlen($ten) === 12) {
        $ten = substr($ten, 2);
    } elseif (strpos($ten, '0') === 0 && strlen($ten) === 11) {
        $ten = substr($ten, 1);
    }

    if (!preg_match('/^[23458]\d{9}$/', $ten)) {
        return null;
    }

    return [
        'e164'      => '+90' . $ten,
        'formatted' => '0' . substr($ten, 0, 3) . ' ' . substr($ten, 3, 3) . ' ' . substr($ten, 6, 2) . ' ' . substr($ten, 8, 2),
    ];
}

function holz_sanitize_url(string $raw): string
{
    $s = trim($raw);
    if ($s === '') {
        return '';
    }
    $parsed = parse_url($s);
    if (!is_array($parsed) || empty($parsed['scheme']) || empty($parsed['host'])) {
        return '';
    }
    $scheme = strtolower((string)$parsed['scheme']);
    if ($scheme !== 'https' && $scheme !== 'http') {
        return '';
    }
    return substr($s, 0, 500);
}

function holz_parse_image_dataurl(string $raw): ?array
{
    $s = trim($raw);
    if ($s === '' || strlen($s) > 4500000) {
        return null;
    }
    if (!preg_match('/^data:(image\/(?:jpeg|jpg|png|webp));base64,([A-Za-z0-9+\/=\r\n]+)$/i', $s, $m)) {
        return null;
    }
    $mime = strtolower($m[1]) === 'image/jpg' ? 'image/jpeg' : strtolower($m[1]);
    $bin  = base64_decode($m[2], true);
    if ($bin === false || strlen($bin) < 128 || strlen($bin) > 3400000) {
        return null;
    }

    // Gerçek görsel dosyası olduğunu magic-byte üzerinden doğrula
    if (function_exists('getimagesizefromstring')) {
        $info = @getimagesizefromstring($bin);
        if ($info === false) {
            return null;
        }
    }

    $ext = $mime === 'image/png' ? 'png' : ($mime === 'image/webp' ? 'webp' : 'jpg');
    return [
        'mime'   => $mime,
        'ext'    => $ext,
        'binary' => $bin,
        'base64' => chunk_split(base64_encode($bin)),
    ];
}

function holz_escape(string $str): string
{
    return htmlspecialchars($str, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function holz_make_inquiry_id(): string
{
    try {
        $rand = strtoupper(bin2hex(random_bytes(2)));
    } catch (Throwable $e) {
        $rand = strtoupper(substr(md5((string)microtime(true)), 0, 4));
    }
    return 'HLZ-' . date('ymd') . '-' . $rand;
}

function holz_send_email(
    string $to,
    string $fromEmail,
    string $fromName,
    array $lead,
    ?array $imageObj
): bool {
    if (!function_exists('mail') || $to === '') {
        return false;
    }

    $subjectRaw = 'Yeni HOLZ Talebi [' . $lead['inquiryId'] . '] — ' . $lead['name'];
    $subject    = '=?UTF-8?B?' . base64_encode($subjectRaw) . '?=';
    $fromHeader = '=?UTF-8?B?' . base64_encode($fromName) . '?= <' . $fromEmail . '>';

    $itemsHtml = '<p style="color:#666;">Belirtilmedi</p>';
    if (!empty($lead['items'])) {
        $lis = [];
        foreach ($lead['items'] as $item) {
            $lis[] = '<li style="margin:4px 0;">' . holz_escape((string)$item) . '</li>';
        }
        $itemsHtml = '<ul style="margin:6px 0 0 18px;padding:0;">' . implode('', $lis) . '</ul>';
    }

    $refUrlHtml = '';
    if ($lead['referenceUrl'] !== '') {
        $safeUrl    = holz_escape($lead['referenceUrl']);
        $refUrlHtml = '<p><strong>Referans Bağlantısı:</strong> <a href="' . $safeUrl . '">' . $safeUrl . '</a></p>';
    }

    $msgHtml = $lead['message'] !== ''
        ? nl2br(holz_escape($lead['message']))
        : '—';

    $htmlBody = '<!doctype html><html lang="tr"><body style="font-family:Arial,Helvetica,sans-serif;color:#18181b;line-height:1.55;">'
        . '<div style="max-width:620px;margin:0 auto;border:1px solid #e5e0d8;background:#faf8f5;padding:24px;">'
        . '<p style="margin:0 0 6px;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#8c6740;">HOLZ · WWW.HOLZ.COM.TR</p>'
        . '<h2 style="margin:0 0 16px;font-size:20px;color:#141413;">Yeni Showroom &amp; Bilgi Talebi (' . holz_escape($lead['inquiryId']) . ')</h2>'
        . '<p><strong>Ad Soyad:</strong> ' . holz_escape($lead['name']) . '</p>'
        . '<p><strong>Telefon:</strong> ' . holz_escape($lead['phoneFormatted']) . ' (' . holz_escape($lead['phoneE164']) . ')</p>'
        . '<p><strong>Seçilen Parçalar / Koleksiyonlar:</strong></p>' . $itemsHtml
        . $refUrlHtml
        . '<p style="margin-top:14px;"><strong>Mesaj / Ölçü Notu:</strong><br/>' . $msgHtml . '</p>'
        . '<hr style="border:none;border-top:1px solid #e5e0d8;margin:20px 0;"/>'
        . '<p style="font-size:12px;color:#71717a;margin:0;">Tarih: ' . holz_escape($lead['createdAt']) . ' · Kaynak: https://www.holz.com.tr</p>'
        . '</div></body></html>';

    $headers = [
        'MIME-Version: 1.0',
        'From: ' . $fromHeader,
        'Reply-To: ' . $fromEmail,
        'X-Mailer: HOLZ-Web/1.0',
    ];

    if ($imageObj !== null) {
        $boundary  = '==HOLZ_MIXED_' . md5((string)microtime(true));
        $headers[] = 'Content-Type: multipart/mixed; boundary="' . $boundary . '"';

        $filename = $lead['inquiryId'] . '.' . $imageObj['ext'];
        $body     = "--{$boundary}\r\n"
            . "Content-Type: text/html; charset=UTF-8\r\n"
            . "Content-Transfer-Encoding: base64\r\n\r\n"
            . chunk_split(base64_encode($htmlBody)) . "\r\n"
            . "--{$boundary}\r\n"
            . "Content-Type: {$imageObj['mime']}; name=\"{$filename}\"\r\n"
            . "Content-Transfer-Encoding: base64\r\n"
            . "Content-Disposition: attachment; filename=\"{$filename}\"\r\n\r\n"
            . $imageObj['base64'] . "\r\n"
            . "--{$boundary}--";
    } else {
        $headers[] = 'Content-Type: text/html; charset=UTF-8';
        $headers[] = 'Content-Transfer-Encoding: base64';
        $body      = chunk_split(base64_encode($htmlBody));
    }

    $headerStr = implode("\r\n", $headers);
    $isWindows = (DIRECTORY_SEPARATOR === '\\');
    $ok = $isWindows
        ? @mail($to, $subject, $body, $headerStr)
        : @mail($to, $subject, $body, $headerStr, '-f' . $fromEmail);
    if (!$ok && !$isWindows) {
        $ok = @mail($to, $subject, $body, $headerStr);
    }
    return (bool)$ok;
}

function holz_send_telegram(string $token, string $chatId, array $lead): bool
{
    if ($token === '' || $chatId === '' || !function_exists('curl_init')) {
        return false;
    }
    $lines = [
        '<b>Yeni HOLZ Talebi · ' . holz_escape($lead['inquiryId']) . '</b>',
        '<b>Müşteri:</b> ' . holz_escape($lead['name']),
        '<b>Telefon:</b> ' . holz_escape($lead['phoneFormatted']) . ' (' . holz_escape($lead['phoneE164']) . ')',
    ];
    if (!empty($lead['items'])) {
        $lines[] = '<b>Seçilen Parçalar:</b>';
        foreach ($lead['items'] as $item) {
            $lines[] = '• ' . holz_escape((string)$item);
        }
    }
    if ($lead['referenceUrl'] !== '') {
        $lines[] = '<b>Referans Bağlantısı:</b> ' . holz_escape($lead['referenceUrl']);
    }
    if ($lead['message'] !== '') {
        $lines[] = '<b>Not:</b> ' . holz_escape($lead['message']);
    }

    $ch = curl_init('https://api.telegram.org/bot' . rawurlencode($token) . '/sendMessage');
    if ($ch === false) {
        return false;
    }
    curl_setopt_array($ch, [
        CURLOPT_POST           => true,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT        => 10,
        CURLOPT_HTTPHEADER     => ['Content-Type: application/json'],
        CURLOPT_POSTFIELDS     => json_encode([
            'chat_id'                  => $chatId,
            'text'                     => implode("\n", $lines),
            'parse_mode'               => 'HTML',
            'disable_web_page_preview' => true,
        ]),
    ]);
    curl_exec($ch);
    $code = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    return $code >= 200 && $code < 300;
}

// -----------------------------------------------------------------------------
// İSTEK DOĞRULAMA & İŞLEME
// -----------------------------------------------------------------------------
if (!holz_is_allowed_origin()) {
    holz_json_exit(403, ['ok' => false, 'error' => 'Yetkisiz kaynak (Origin).']);
}

$ip = holz_client_ip();
if (!holz_check_rate_limit($ip)) {
    holz_json_exit(429, [
        'ok'    => false,
        'error' => 'Kısa sürede çok fazla talep gönderildi. Lütfen birkaç dakika sonra tekrar deneyin.',
    ]);
}

$rawBody = file_get_contents('php://input');
if (!is_string($rawBody) || $rawBody === '' || strlen($rawBody) > 5200000) {
    holz_json_exit(400, ['ok' => false, 'error' => 'Talep verisi okunamadı veya boyut sınırı aşıldı.']);
}

$body = json_decode($rawBody, true);
if (!is_array($body)) {
    holz_json_exit(400, ['ok' => false, 'error' => 'Geçersiz JSON verisi.']);
}

// Honeypot spam kontrolü
if (trim((string)($body['website'] ?? '')) !== '') {
    holz_json_exit(200, [
        'ok'        => true,
        'delivered' => true,
        'inquiryId' => holz_make_inquiry_id(),
        'mode'      => 'server_delivered',
    ]);
}

$name = trim((string)($body['name'] ?? ''));
if (function_exists('mb_substr')) {
    $name = mb_substr($name, 0, 100, 'UTF-8');
    $nameLen = mb_strlen($name, 'UTF-8');
} else {
    $name = substr($name, 0, 100);
    $nameLen = strlen($name);
}

if ($nameLen < 2) {
    holz_json_exit(400, ['ok' => false, 'error' => 'Lütfen adınızı ve soyadınızı eksiksiz yazın.']);
}

$normalizedPhone = holz_normalize_tr_phone((string)($body['phone'] ?? ''));
if ($normalizedPhone === null) {
    holz_json_exit(400, [
        'ok'    => false,
        'error' => 'Lütfen geçerli bir Türkiye telefon numarası girin (örn. 0532 000 00 00 veya 0312 ...).',
    ]);
}

$message = trim((string)($body['message'] ?? ''));
$message = function_exists('mb_substr') ? mb_substr($message, 0, 2500, 'UTF-8') : substr($message, 0, 2500);

$referenceUrl = holz_sanitize_url((string)($body['referenceUrl'] ?? $body['pinterestUrl'] ?? ''));

$items = [];
if (isset($body['items']) && is_array($body['items'])) {
    foreach ($body['items'] as $entry) {
        $clean = trim((string)$entry);
        if ($clean !== '') {
            $items[] = function_exists('mb_substr') ? mb_substr($clean, 0, 220, 'UTF-8') : substr($clean, 0, 220);
        }
        if (count($items) >= 12) {
            break;
        }
    }
}

$imageObj = null;
if (!empty($body['referenceImageDataUrl']) && is_string($body['referenceImageDataUrl'])) {
    $imageObj = holz_parse_image_dataurl($body['referenceImageDataUrl']);
    if ($imageObj === null) {
        holz_json_exit(400, [
            'ok'    => false,
            'error' => 'Referans fotoğraf formatı geçersiz veya boyut sınırı (3 MB) aşıldı.',
        ]);
    }
}

$inquiryId = holz_make_inquiry_id();
$lead = [
    'inquiryId'      => $inquiryId,
    'createdAt'      => date('d.m.Y H:i:s'),
    'name'           => $name,
    'phoneE164'      => $normalizedPhone['e164'],
    'phoneFormatted' => $normalizedPhone['formatted'],
    'items'          => $items,
    'referenceUrl'   => $referenceUrl,
    'message'        => $message,
];

$channels = [];
if (holz_send_email($LEAD_TO_EMAIL, $LEAD_FROM_EMAIL, $LEAD_FROM_NAME, $lead, $imageObj)) {
    $channels[] = 'email';
}
if (holz_send_telegram($TELEGRAM_BOT_TOKEN, $TELEGRAM_CHAT_ID, $lead)) {
    $channels[] = 'telegram';
}

$delivered = count($channels) > 0;
holz_json_exit(200, [
    'ok'             => true,
    'inquiryId'      => $inquiryId,
    'delivered'      => $delivered,
    'channels'       => $channels,
    'mode'           => $delivered ? 'server_delivered' : 'whatsapp_handoff',
    'photoDelivered' => $delivered && ($imageObj !== null),
]);
