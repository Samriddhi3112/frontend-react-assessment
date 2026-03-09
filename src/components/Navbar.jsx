import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Navbar = ({ setSearch, sidebarOpen, setSidebarOpen }) => {

  const navigate = useNavigate();
  const [input, setInput] = useState("");

  const handleSearch = (e) => {
    setInput(e.target.value);
    setSearch(e.target.value);
  };

  return (

    <div className="navbar">

      <div
        className="logo"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        ☰
      </div>

      <input
        className="search"
        placeholder="Search products..."
        value={input}
        onChange={handleSearch}
      />

      <div className="nav-icons">
        <span>🛒</span>
        <span>👤</span>
      </div>

    </div>

  );

};

export default Navbar;