import { Link } from 'react-scroll';
const links = [
  { link: "heroSection", section: "hero" },];
const NavbarLogo = () => {
  return (
    <div>
      <Link to="hero" smooth={true} duration={500} offset={-130} className="cursor-pointer">
        <h1 className="text-white text-2xl sm:hidden md:block">Nour Soussou</h1>
      </Link>
      
      <Link to="hero" smooth={true} duration={500} offset={-130} className="cursor-pointer">
        <h1 className="text-white font-special font-extrabold text-4xl md:hidden sm:block">N.S</h1>
      </Link>
    </div>
  );
};

export default NavbarLogo;
