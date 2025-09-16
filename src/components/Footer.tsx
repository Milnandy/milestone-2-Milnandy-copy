import NavbarListItems from "./NavbarListItems";
import GamesSectionListItems from "@/components/GamesSectionListItems";

const Footer = () => {
  return (
    <footer className="bg-neutral-900 text-white py-10 mt-60">
      <div className="container mx-auto px-5">
        <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-10">
          <div className="flex flex-1 w-full justify-between flex-col mb-4 md:mb-0 h-40">
            <h2 className="text-md md:text-xl tracking-tight font-semibold">
              Your
              <span className="py-[0.1rem] bg-clip-text text-transparent bg-gradient-to-r from-green-600 via-emerald-500 to-teal-500">
                Games
              </span>
            </h2>
            <p className="text-sm">
              &copy; 2025 YourGames. All rights reserved.
            </p>
          </div>
          <div className="flex flex-1 flex-col w-full justify-items-start md:justify-around md:flex-row space-x-4 gap-10 md:gap-2">
            <div className="flex flex-col">
              <p className="font-bold">Content</p>
              <NavbarListItems
                liClassName="hover:scale-125 transition-transform duration-300"
                ulClassName="flex flex-col space-y-2 mt-2"
              />
            </div>
            <div className="flex flex-col">
              <p className="font-bold">Games</p>
              <GamesSectionListItems
                liClassName="hover:text-green-500 hover:scale-125 transition-transform duration-300"
                ulClassName="flex flex-col space-y-2 mt-2"
              />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
