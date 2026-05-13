import { LuArrowDownRight } from "react-icons/lu";

const NavbarBtn = () => {
  return (
    <a
      href="/Nour-CV.pdf"
      target="_blank"
      rel="noopener noreferrer"
    >
      <button className="px-4 py-2 rounded-full text-xl font-bold font-body text-white border-cyan border flex items-center gap-1 bg-gradient-to-r from-darkCyan to-pink transition-all duration-500 hover:scale-110 hover:border-pink cursor-pointer hover:shadow-cyan">
        Hire Me
        <div className="sm:hidden md:block">
          <LuArrowDownRight />
        </div>
      </button>
    </a>
  );
};

export default NavbarBtn;
