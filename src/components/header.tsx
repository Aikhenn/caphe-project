import { Link } from "react-router-dom";

function Header() {
    return ( 
    <div className='text-white w-screen bg-[#106001] p-4 flex justify-center gap-4 font-bold text-center'>
        <Link to='/'>Home</Link>
        <Link to='/menu'>Menu</Link>
        <Link to='/About'>About Us</Link>
        <Link to='/Contact'>Contact</Link>
      </div>
     );
}

export default Header;