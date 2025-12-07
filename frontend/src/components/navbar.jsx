import { Link, useParams } from "react-router-dom";
import { FaUser } from "react-icons/fa";
import "./navbar.css"
export function Navbar() {
  const { id } = useParams();
const name = localStorage.getItem("name")
  return (
    <nav>
      <div className="nav-left">{name}</div>

      <div className="navlinks">
        <Link to={`/home/${id}`}>Home</Link>

        <div className="dropdown-wrapper">
          <p className="tasks-btn">Tasks</p>

          <div className="dropdown">
            <Link to={`/ViewAll/backlog/${id}`}>Backlog</Link>
            <Link to={`/ViewAll/ongoing/${id}`}>Ongoing</Link>
            <Link to={`/ViewAll/completed/${id}`}>Completed</Link>
          </div>
        </div>

        
      </div>
    </nav>
  );
}