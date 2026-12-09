import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { DEMO_ROOMS } from '../data/rooms'
import { BlurRevealText, Perspective3DCard, Perspective3DLayer } from './effects'

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

export interface WorkshopGalleryProps {
  onSelectRoom?: (roomIndex: number) => void
}

const CURATED_GALLERY_SLOTS = [
  { roomIndex: 0, angleIndex: 1, number: '01' },
  { roomIndex: 2, angleIndex: 1, number: '02' },
  { roomIndex: 4, angleIndex: 1, number: '03' },
  { roomIndex: 5, angleIndex: 1, number: '04' },
] as const

export function WorkshopGallery({ onSelectRoom }: WorkshopGalleryProps) {
  const tiles = CURATED_GALLERY_SLOTS.map((slot) => {
    const room = DEMO_ROOMS[slot.roomIndex] ?? DEMO_ROOMS[0]
    const angle = room.angles[slot.angleIndex] ?? room.angles[0]
    return {
      id: `${room.id}-${angle?.id ?? 'main'}`,
      number: slot.number,
      roomIndex: slot.roomIndex,
      roomNumber: room.number,
      title: room.title,
      subtitle: `${angle?.label ?? room.shortTitle} · ${room.styleTag}`,
      image: angle?.image ?? room.mainImage,
    }
  })

  return (
    <section
      id="galeri"
      className="border-t border-black/10 bg-[#F4F0EA] py-24 text-zinc-950 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: EASE }}
          className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#B58E63]" aria-hidden="true" />
              <p className="text-[11.5px] font-medium tracking-[0.26em] uppercase text-[#8C6740]">
                Stüdyo Perspektifleri
              </p>
            </div>
            <BlurRevealText
              as="h2"
              text="7 konsept odadan seçkin mimari kareler."
              className="mt-5 font-display text-4xl font-medium leading-[1.06] tracking-[-0.01em] text-zinc-950 sm:text-5xl lg:text-6xl"
            />
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-zinc-600">
            V-Ray mimari ışık altında sunulan gerçek Siteler işçilik örneklerimiz. Herhangi bir
            kareye tıklayarak o odanın interaktif 2.15× parça incelemesine geçebilirsiniz.
          </p>
        </motion.div>

        {/* 2 × 2 3D Perspective Studio Gallery (aspect-[16/10]) */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
          {tiles.map((tile, i) => (
            <motion.div
              key={tile.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.75, delay: (i % 2) * 0.1, ease: EASE }}
            >
              <Perspective3DCard
                tone="light"
                maxTilt={9}
                glare
                cursorLabel="İNCELE"
                onClick={() => onSelectRoom?.(tile.roomIndex)}
                className="group bg-white"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#E5DDD0]">
                  <img
                    src={tile.image}
                    alt={`${tile.title} — ${tile.subtitle}`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#100F0E]/45 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-80"
                  />
                  <Perspective3DLayer
                    translateZ={30}
                    className="pointer-events-none absolute top-3.5 left-3.5"
                  >
                    <span className="inline-block border border-[#C5A072]/50 bg-[#100F0E]/88 px-2.5 py-1 text-[10px] font-semibold tracking-[0.18em] uppercase text-[#F4E4C8]">
                      Oda {tile.roomNumber}
                    </span>
                  </Perspective3DLayer>
                </div>
                <Perspective3DLayer translateZ={26}>
                  <div className="flex items-start justify-between gap-4 px-6 py-5">
                    <div className="min-w-0">
                      <div className="font-display text-2xl font-medium text-zinc-950 transition-colors group-hover:text-[#8C6740]">
                        {tile.title}
                      </div>
                      <div className="mt-1 text-sm text-zinc-600">{tile.subtitle}</div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2 pt-1">
                      <span className="font-display text-2xl italic text-[#B58E63]">
                        {tile.number}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#8C6740]" />
                    </div>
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
