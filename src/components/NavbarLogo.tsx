import logo from "../assets/logo.webp";

const NavbarLogo = () => {
  return (
    <>
      <div className="flex items-center flex-shrink-0">
        <img
          src={logo}
          alt="Logo"
          className="h-10 w-10 md:h-15 md:w-15 mr-2 overflow-hidden"
        />
        <h1 className="text-md md:text-xl tracking-tight font-semibold">
          Your
          <span className="py-[0.1rem] bg-clip-text text-transparent bg-gradient-to-r from-green-600 via-emerald-500 to-teal-500">
            Games
          </span>
        </h1>
      </div>
    </>
  );
};

export default NavbarLogo;
