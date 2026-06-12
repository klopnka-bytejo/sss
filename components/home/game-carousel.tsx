"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"
import { getGameArt } from "@/lib/game-art"

export interface CarouselGame {
  id: string
  name: string
  slug: string
  tagline?: string
}

export function GameCarousel({ games }: { games: CarouselGame[] }) {
  const [api, setApi] = React.useState<CarouselApi>()

  React.useEffect(() => {
    if (!api) return
    const interval = setInterval(() => {
      api.scrollNext()
    }, 4000)
    return () => clearInterval(interval)
  }, [api])

  return (
    <div className="relative" style={{ perspective: "1200px" }}>
      <Carousel
        setApi={setApi}
        opts={{ align: "start", loop: true }}
        className="w-full"
      >
        <CarouselContent className="-ml-4">
          {games.map((game) => (
            <CarouselItem
              key={game.id}
              className="pl-4 basis-1/2 sm:basis-1/3 lg:basis-1/4 xl:basis-1/5"
            >
              <Link
                href={`/games/${game.slug}`}
                className="group block game-card-3d"
              >
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-border/40 bg-card transition-all duration-300 group-hover:border-primary/60 group-hover:shadow-[0_20px_50px_-12px_oklch(0.7_0.18_200_/_0.35)]">
                  <Image
                    src={getGameArt(game.slug)}
                    alt={game.name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <h3 className="font-bold text-foreground leading-tight mb-0.5">
                      {game.name}
                    </h3>
                    {game.tagline && (
                      <p className="text-xs text-muted-foreground line-clamp-1">{game.tagline}</p>
                    )}
                    <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-primary opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
                      View services
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </div>
              </Link>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden md:flex -left-4 bg-card/80 backdrop-blur border-border/50 hover:bg-primary hover:text-primary-foreground" />
        <CarouselNext className="hidden md:flex -right-4 bg-card/80 backdrop-blur border-border/50 hover:bg-primary hover:text-primary-foreground" />
      </Carousel>
    </div>
  )
}
