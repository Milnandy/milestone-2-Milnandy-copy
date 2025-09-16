const AboutSection = () => {
  const getImageUrl = (name: string) => {
    return new URL(`/src/assets/${name}`, import.meta.url).href;
  };
  return (
    <div id="aboutSection" className="container px-10 mx-auto relative mt-60">
      <div className="flex flex-col gap-10 md:flex-row justify-center">
        <div className="flex-1 rounded-xl overflow-hidden">
          <img
            src={getImageUrl("number-guessing-game.webp")}
            alt="Number Guessing Game"
          />
        </div>
        <div className="flex flex-col flex-1 gap-3 justify-center">
          <h2 className="text-2xl font-bold">Start your adventure</h2>
          <p>
            YourGames is the ultimate gaming platform that offers a wide variety
            of games for all types of players. Whether you're into action,
            adventure, or strategy games, we have something for everyone.
          </p>
          <div>
            <a
              href="#gamesSection"
              className="inline-block p-[2px] rounded-3xl bg-gradient-to-r from-green-600 via-emerald-500 to-teal-500 font-bold hover:scale-105 transition-transform duration-300"
            >
              <span className="block px-6 py-2 rounded-3xl bg-neutral-900">
                <span className="bg-gradient-to-r from-green-600 via-emerald-500 to-teal-500 bg-clip-text text-transparent">
                  Our Games
                </span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutSection;
