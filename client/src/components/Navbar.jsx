import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>EstateHub</h2>
      <div>
        <Link to="/">Home</Link>
        <Link to="/properties">Properties</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </nav>
  );
}

export default Navbar;
