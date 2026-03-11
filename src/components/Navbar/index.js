import { Link } from "react-router-dom";

import "./index.css";
import { FaHospitalUser } from "react-icons/fa6";
import { FaUserDoctor } from "react-icons/fa6";
import { MdLocalHospital } from "react-icons/md";
import { FaHospital } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="navbar-container">
      <div>
        <Link to="/" className="nav-link">
          <p className="logo">
            C@RE PLUS
            <FaHospital size={25} />
          </p>
        </Link>
      </div>
      <ul className="nav-list">
        <Link to="/appointments" className="nav-link">
          <li className="nav-icon">
            <MdLocalHospital size={30} />
          </li>
        </Link>
        <Link to="/doctors" className="nav-link">
          <li className="nav-icon">
            <FaUserDoctor size={25} />
          </li>
        </Link>
        <Link to="/patients" className="nav-link">
          <li className="nav-icon">
            <FaHospitalUser size={25} />
          </li>
        </Link>
        <Link to="/login">
          <li>
            <button className="logout-btn" type="button">
              Logout
            </button>
          </li>
        </Link>
      </ul>
    </nav>
  );
};

export default Navbar;
