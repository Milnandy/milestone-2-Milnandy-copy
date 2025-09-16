import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { gamesData } from "@/components/GamesSectionListItems";

type GamesSectionProps = {
  className?: string;
};

function GamesSection({ className }: GamesSectionProps) {
  const getImageUrl = (name: string) => {
    return new URL(`/src/assets/${name}`, import.meta.url).href;
  };

  return (
    <div
      id="gamesSection"
      className={`container mt-60 px-10 mx-auto relative flex justify-center ${className}`}
    >
      <h2 className="sr-only">Our Games</h2>
      <Carousel
        opts={{ align: "start" }}
        orientation="horizontal"
        className="w-full max-w-3xl"
      >
        <CarouselContent className="-mt-1 h-[50vh]">
          {gamesData.map((game) => (
            <CarouselItem key={game.id} className="pt-1 md:basis-3/4">
              <div
                style={{ backgroundImage: `url(${getImageUrl(game.image)})` }}
                className="
                  relative h-full w-full rounded-lg bg-cover bg-center
                  flex justify-between items-end p-4 text-left overflow-hidden
                "
              >
                <div className="absolute inset-0 bg-black/30 z-0"></div>

                <div className="relative z-10">
                  <h3 className="text-lg font-semibold text-white">
                    {game.title}
                  </h3>
                  <p className="text-sm text-neutral-300 mt-1">
                    {game.description}
                  </p>
                </div>

                <a
                  href={game.href}
                  className="relative z-10 mt-4 px-6 py-2 border-1 rounded-3xl hover:bg-white hover:text-black hover:scale-105 transition-transform duration-300"
                >
                  Play Now
                </a>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
}

export default GamesSection;
