interface NavbarListItemsProps {
  ulClassName?: string;
  liClassName?: string;
  onLinkClick?: () => void;
}

const NavbarListItems = ({
  ulClassName = "hidden md:flex md:items-center md:space-x-6",
  liClassName = "",
  onLinkClick,
}: NavbarListItemsProps) => {
  type NavItem = {
    label: string;
    href: string;
  };
  const NavItems: NavItem[] = [
    { label: "Home", href: "/#heroSection" },
    { label: "About", href: "/#aboutSection" },
    { label: "Games", href: "/#gamesSection" },
    { label: "Contact", href: "/#contactSection" },
  ];

  return (
    <ul className={ulClassName}>
      {NavItems.map((item, index) => (
        <li key={index} className={liClassName}>
          <a
            href={item.href}
            className="hover:text-green-500"
            onClick={onLinkClick}
          >
            {item.label}
          </a>
        </li>
      ))}
    </ul>
  );
};

export default NavbarListItems;
