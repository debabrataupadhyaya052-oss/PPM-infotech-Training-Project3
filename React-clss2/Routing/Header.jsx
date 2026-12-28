import Home from "./Home";
import About from "./About";
import Service from "./Service";
import Contact from "./Contact";

import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

function Header() {
  return (
    <div>
      <BrowserRouter>

        <nav style={{
          display: "flex",
          gap: "20px",
          background: "black",
          color: "white",
          fontSize: "20px",
          padding: "20px",
          marginBottom: "40px"
        }}>

          <Link to="/" style={{ color: "white" }}>Home</Link>
          <Link to="/about" style={{ color: "white" }}>About</Link>
          <Link to="/service" style={{ color: "white" }}>Service</Link>
          <Link to="/contact" style={{ color: "white" }}>Contact</Link>

        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/service" element={<Service />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

      </BrowserRouter>
    </div>
  );
}

export default Header;
