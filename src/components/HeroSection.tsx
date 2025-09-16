const HeroSection = () => {
  return (
    <div id="heroSection" className="max-w-7xl mx-auto pt-15 px-6">
      <div className="flex flex-col items-center lg:mt-40">
        <h2 className="text-4xl font-bold mb-4 text-center">
          <span className="px-2 py-[0.1rem] bg-clip-text text-transparent bg-gradient-to-r from-green-600 via-emerald-500 to-teal-500">
            YourGames
          </span>
          the Ultimate Gaming Platform, Press Start to Fun—
          <span className="px-2 py-[0.1rem] bg-clip-text text-transparent bg-gradient-to-r from-green-600 via-emerald-500 to-teal-500">
            Your Next Adventure Awaits!
          </span>
        </h2>
      </div>
    </div>
  );
};

export default HeroSection;
