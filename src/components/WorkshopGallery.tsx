import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { DEMO_ROOMS } from '../data/rooms'
import { getRoomImageSrcSet, getRoomImageVariant } from '../lib/roomImages'
import { BlurRevealText, Perspective3DCard, Perspective3DLayer } from './effects'

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

export interface WorkshopGalleryProps {
  onSelectRoom?: (roomIndex: number, angleIndex?: number) => void
}

const EDITORIAL_GALLERY_SLOTS = [
  {
    roomIndex: 2,
    angleIndex: 1,
    number: '01',
    spanClass: 'lg:col-span-6',
    heightClass: 'h-0 pb-[62.5%] lg:h-[400px] lg:pb-0',
    focalClass: 'object-[50%_56%]',
  },
  {
    roomIndex: 0,
    angleIndex: 2,
    number: '02',
    spanClass: 'lg:col-span-6',
    heightClass: 'h-0 pb-[62.5%] lg:h-[400px] lg:pb-0',
    focalClass: 'object-[50%_58%]',
  },
  {
    roomIndex: 4,
    angleIndex: 1,
    number: '03',
    spanClass: 'lg:col-span-7',
    heightClass: 'h-0 pb-[62.5%] lg:h-[380px] lg:pb-0',
    focalClass: 'object-[46%_56%]',
  },
  {
    roomIndex: 5,
    angleIndex: 2,
    number: '04',
    spanClass: 'lg:col-span-5',
    heightClass: 'h-0 pb-[62.5%] lg:h-[380px] lg:pb-0',
    focalClass: 'object-[52%_58%]',
  },
  {
    roomIndex: 1,
    angleIndex: 2,
    number: '05',
    spanClass: 'lg:col-span-5',
    heightClass: 'h-0 pb-[62.5%] lg:h-[380px] lg:pb-0',
    focalClass: 'object-[50%_58%]',
  },
  {
    roomIndex: 3,
    angleIndex: 1,
    number: '06',
    spanClass: 'lg:col-span-7',
    heightClass: 'h-0 pb-[62.5%] lg:h-[380px] lg:pb-0',
    focalClass: 'object-[52%_58%]',
  },
  {
    roomIndex: 6,
    angleIndex: 2,
    number: '07',
    spanClass: 'md:col-span-2 lg:col-span-12',
    heightClass: 'h-0 pb-[62.5%] lg:h-[420px] lg:pb-0',
    focalClass: 'object-[52%_64%]',
  },
] as const

export function WorkshopGallery({ onSelectRoom }: WorkshopGalleryProps) {
  const tiles = EDITORIAL_GALLERY_SLOTS.map((slot) => {
    const room = DEMO_ROOMS[slot.roomIndex] ?? DEMO_ROOMS[0]
    const angle = room.angles[slot.angleIndex] ?? room.angles[0]
    return {
      id: `${room.id}-${angle?.id ?? 'main'}`,
      number: slot.number,
      roomIndex: slot.roomIndex,
      angleIndex: slot.angleIndex,
      roomNumber: room.number,
      title: room.title,
      subtitle: angle?.caption ?? `${angle?.label ?? room.shortTitle} · ${room.styleTag}`,
      angleLabel: angle?.label ?? room.shortTitle,
      image: angle?.image ?? room.mainImage,
      spanClass: slot.spanClass,
      heightClass: slot.heightClass,
      focalClass: slot.focalClass,
    }
  })

  return (
    <section
      className="border-t border-black/10 bg-[#F4F0EA] py-16 text-zinc-950 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: EASE }}
          className="flex flex-col gap-8 border-b border-black/10 pb-10 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#B58E63]" aria-hidden="true" />
              <p className="text-[11.5px] font-medium tracking-[0.26em] uppercase text-[#8C6740]">
                2.5K Gerçek Showroom Seçkisi
              </p>
            </div>
            <BlurRevealText
              as="h2"
              text="Showroom’umuzdan editoryal kareler."
              className="mt-5 font-display text-4xl font-medium leading-[1.06] tracking-[-0.01em] text-zinc-950 sm:text-5xl lg:text-6xl"
            />
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-zinc-600">
            Ankara Siteler showroom’umuzdan 2.5K Retina çözünürlükte birebir gerçek çekimler.
            Herhangi bir kareye tıklayarak o odanın interaktif 2.15× parça incelemesine
            geçebilirsiniz.
          </p>
        </motion.div>

        {/* 6-Frame Asymmetric Editorial Bento Magazine Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-14 sm:gap-7 md:grid-cols-2 lg:grid-cols-12">
          {tiles.map((tile, i) => (
            <motion.div
              key={tile.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.72, delay: (i % 2) * 0.08, ease: EASE }}
              className={tile.spanClass}
            >
              <Perspective3DCard
                tone="light"
                maxTilt={8}
                glare
                onClick={() => onSelectRoom?.(tile.roomIndex, tile.angleIndex)}
                className="group h-full bg-white p-2.5 sm:p-3"
              >
                <div className={`relative w-full overflow-hidden bg-[#100F0E] ${tile.heightClass}`}>
                  <img
                    src={getRoomImageVariant(tile.image, 960)}
                    srcSet={getRoomImageSrcSet(tile.image)}
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 45vw"
                    alt={`${tile.title} — ${tile.angleLabel}`}
                    loading="lazy"
                    decoding="async"
                    className={`absolute inset-0 block h-full w-full object-cover transition-transform duration-[950ms] ease-out group-hover:scale-[1.05] ${tile.focalClass}`}
                  />
                  {/* Soft museum edge vignette calming ceiling lights */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(16,15,14,0.3) 0%, rgba(16,15,14,0) 24%, rgba(16,15,14,0) 64%, rgba(16,15,14,0.58) 100%)',
                    }}
                  />
                  <Perspective3DLayer
                    translateZ={28}
                    className="pointer-events-none absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2"
                  >
                    <span className="inline-block border border-[#C5A072]/55 bg-[#100F0E]/88 px-2 py-0.5 text-[9.5px] font-semibold tracking-[0.15em] uppercase text-[#F4E4C8] sm:px-2.5 sm:py-1 sm:text-[10px] sm:tracking-[0.18em]">
                      Oda {tile.roomNumber} · {tile.angleLabel}
                    </span>
                    <span className="inline-block bg-[#100F0E]/80 px-2 py-1 font-display text-sm italic text-[#C5A072]">
                      {tile.number}
                    </span>
                  </Perspective3DLayer>
                </div>

                <Perspective3DLayer translateZ={24}>
                  <div className="flex items-start justify-between gap-4 px-3 pb-2 pt-4 sm:px-3.5">
                    <div className="min-w-0">
                      <div className="font-display text-2xl font-medium leading-snug text-zinc-950 transition-colors group-hover:text-[#8C6740]">
                        {tile.title}
                      </div>
                      <div className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-zinc-600">
                        {tile.subtitle}
                      </div>
                    </div>
                    <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#8C6740]" />
                  </div>
                </Perspective3DLayer>
              </Perspective3DCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
