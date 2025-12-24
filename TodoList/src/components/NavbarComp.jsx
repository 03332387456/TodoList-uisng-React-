

function NavbarComp({ title }) {
 return (
    <nav className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <ul className="flex justify-center">
          <li className="font-bold text-3xl md:text-5xl text-white transition-transform duration-300 hover:scale-105 hover:text-blue-100">
            {title}
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default NavbarComp
