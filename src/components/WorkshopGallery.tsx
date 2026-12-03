import { motion } from 'framer-motion'
import { GALLERY_TILES } from '../data/siteData'

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

interface WorkshopGalleryProps {
  onOpenProduct?: (productId: string) => void
}

export function WorkshopGallery({ onOpenProduct }: WorkshopGalleryProps) {
  return (
    <section id="galeri" className="bg-[#F4F0EA] py-24 text-zinc-950 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: EASE }}
          className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <p className="text-[11.5px] font-medium tracking-[0.26em] uppercase text-[#8C6740]">
              Galeri
            </p>
            <h2 className="mt-5 font-display text-5xl font-medium leading-[1.02] tracking-[-0.01em] sm:text-6xl">
              Showroom’dan <span className="italic text-[#8C6740]">seçkiler.</span>
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-zinc-600">
            Salon, yemek odası, duvar ünitesi ve aydınlatma kurgularımızdan seçilmiş mimari
            sahne görünümleri.
          </p>
        </motion.div>

        {/* 2 × 2 */}
        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2">
          {GALLERY_TILES.map((tile, i) => (
            <motion.figure
              key={tile.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, delay: (i % 2) * 0.1, ease: EASE }}
              onClick={() => onOpenProduct?.(tile.productId)}
              className="group cursor-pointer overflow-hidden border border-black/8 bg-white"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#E5DDD0]">
                <img
                  src={tile.render}
                  alt={tile.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
                />
              </div>
              <figcaption className="flex items-start justify-between gap-4 px-6 py-5">
                <div>
                  <div className="font-display text-2xl font-medium text-zinc-950 transition-colors group-hover:text-[#8C6740]">
                    {tile.title}
                  </div>
                  <div className="mt-1 text-sm text-zinc-600">{tile.subtitle}</div>
                </div>
                <span className="shrink-0 font-display text-2xl italic text-[#B58E63]">
                  {tile.number}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
