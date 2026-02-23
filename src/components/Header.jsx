import { NavLink } from "react-router-dom";

function Header() {
  const properties = "underline underline-offset-8 text-yellow-700 "
  return (
    <>
      <header className="text-black border-slate-50 border-b-5">
        <nav className="bg-white" aria-label="Main Navigation">
          <div className="flex justify-between">
            <div>
              <img className="md:h-[10vh] h-[9vh]" src="/logo.jpeg" alt="MDN Builders company logo" />
            </div>
            <div className="flex md:gap-6 gap-3 m-6">
              <NavLink to="/" className={({isActive})=>`
               ${isActive ? properties : ''}hover:text-yellow-700 text-xs md:text-xl`}><span>Home</span></NavLink>
              <NavLink to="/about" className={({isActive})=>`
               ${isActive ? properties : ''}hover:text-yellow-700 text-xs md:text-xl`}><span>About</span></NavLink>
              <NavLink to="/services" className={({isActive})=>`
               ${isActive ? properties : ''}hover:text-yellow-700 text-xs md:text-xl`}><span>Services</span></NavLink>

              <NavLink to="/case-study" className={({isActive})=>`
               ${isActive ? properties : ''}hover:text-yellow-700 text-xs md:text-xl`}><span>Case Studies</span></NavLink>

              <NavLink to="/contact" className={({isActive})=>`
               ${isActive ? properties : ''}hover:text-yellow-700 text-xs md:text-xl text-center`}><span>Contact Us</span></NavLink>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}

export default Header