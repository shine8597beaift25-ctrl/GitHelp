import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { GitBranch, Menu, X } from "lucide-react";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/commands", label: "Commands" },
  { to: "/errors", label: "Error Finder" },
  { to: "/chatbot", label: "Chatbot" },
  { to: "/cheatsheet", label: "Cheat Sheet" },
];

export const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="nav no-print" data-testid="navbar">
      <div className="container nav-inner">
        <NavLink to="/" className="brand" data-testid="brand-logo" onClick={() => setOpen(false)}>
          <span className="brand-mark">
            <GitBranch size={20} />
          </span>
          Git<span>Help</span>
        </NavLink>

        <button
          className="nav-toggle"
          aria-label="Toggle navigation"
          data-testid="nav-toggle"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>

        <div className={`nav-links ${open ? "open" : ""}`} data-testid="nav-links">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
              data-testid={`nav-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
