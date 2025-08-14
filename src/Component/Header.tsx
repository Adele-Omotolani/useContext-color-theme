import React, { useContext } from 'react'
import { Link } from 'react-router-dom';
import { myContext } from './theme';



const Header: React.FC = () => {


const {handleBg} = useContext(myContext)

  return (
    <header className="h-[80px] w-[full] bg-black text-white  flex justify-evenly items-center">
      <h1>Logo</h1>
      <ul className="flex gap-6">
        <Link to="/">
          <li className="cursor-pointer">Home</li>
        </Link>
        <Link to="/about">
          {" "}
          <li className="cursor-pointer">About</li>
        </Link>
        <Link to="/features">
          <li className="cursor-pointer">Features</li>
        </Link>
        <Link to="/service">
          {" "}
          <li className="cursor-pointer">Service</li>
        </Link>
        <Link to="/contact">
          {" "}
          <li className="cursor-pointer">Contact</li>
        </Link>
      </ul>
      <button className="cursor-pointer" onClick={handleBg}>
        Click to change theme
      </button>
    </header>
  );
};

export default Header