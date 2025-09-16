import NavbarListItems from "./NavbarListItems";
import NavbarLogo from "./NavbarLogo";
import { ModeToggle } from "./mode-toggle";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const toggleNavbar = () => setMobileDrawerOpen(!mobileDrawerOpen);
  const closeDrawer = () => {
    setMobileDrawerOpen(false);
  };
  return (
    <>
      <nav className="sticky top-0 z-50 backdrop-blur-lg">
        <div className="container px-5 md:px-10 mx-auto relative text-sm py-3">
          <div className="flex justify-between items-center">
            <NavbarLogo />
            <div className="flex">
              <div className="flex md:hidden">
                <button onClick={toggleNavbar}>
                  {mobileDrawerOpen ? <X /> : <Menu />}
                </button>
              </div>
              <div className="hidden md:flex">
                <NavbarListItems liClassName="hover:scale-125 transition-transform duration-300" />
              </div>
              <div className="mx-3">
                <ModeToggle />
              </div>
            </div>
          </div>

          <div
            className={`
        fixed right-0 z-20 mt-[0.9rem] bg-neutral-900 w-full p-12 
        flex flex-col justify-center items-center lg:hidden
        transition-all duration-300 ease-in-out
        ${
          mobileDrawerOpen
            ? "translate-y-[-0.05rem] opacity-100"
            : "-translate-y-full opacity-0 pointer-events-none"
        }
      `}
          >
            <NavbarListItems
              ulClassName=""
              liClassName="py-4"
              onLinkClick={closeDrawer}
            />
          </div>
        </div>

        <div className="h-[2px] bg-gradient-to-r from-green-600 via-emerald-500 to-teal-500"></div>
      </nav>
    </>
  );
};

export default Navbar;
