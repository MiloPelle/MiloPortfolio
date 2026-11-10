import React, { Component } from "react";
import "./Header.css";
import { Fade } from "react-reveal";
import { NavLink, Link } from "react-router-dom";
import { greeting, settings } from "../../portfolio.js";
import SeoHeader from "../seoHeader/SeoHeader";

// The Open Source page still exists at /opensource; set this to true to show
// its link in the navbar again once you have real open-source contributions.
const SHOW_OPEN_SOURCE_LINK = false;

// Navbar links, in order. Add a new page here to show it in the menu.
const NAV_LINKS = [
  { to: "/home", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/education", label: "Education" },
  { to: "/experience", label: "Experience" },
  { to: "/projects", label: "Projects" },
  { to: "/opensource", label: "Open Source", hidden: !SHOW_OPEN_SOURCE_LINK },
  { to: "/goals", label: "Career Goals" },
  { to: "/resume", label: "Resume" },
  { to: "/contact", label: "Contact" },
];

const onMouseEnter = (event, color) => {
  const el = event.target;
  el.style.backgroundColor = color;
};

const onMouseOut = (event) => {
  const el = event.target;
  el.style.backgroundColor = "transparent";
};

class Header extends Component {
  render() {
    const theme = this.props.theme;
    const link = settings.isSplash ? "/splash" : "home";
    return (
      <Fade top duration={1000} distance="20px">
        <SeoHeader />
        <div>
          <header className="header">
            <NavLink to={link} tag={Link} className="logo">
              <span style={{ color: theme.text }}> &lt;</span>
              <span className="logo-name" style={{ color: theme.text }}>
                {greeting.logo_name}
              </span>
              <span style={{ color: theme.text }}>/&gt;</span>
            </NavLink>
            <input className="menu-btn" type="checkbox" id="menu-btn" />
            <label className="menu-icon" htmlFor="menu-btn">
              <span className="navicon"></span>
            </label>
            <ul className="menu" style={{ backgroundColor: theme.body }}>
              {NAV_LINKS.filter((item) => !item.hidden).map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    tag={Link}
                    activeStyle={{ fontWeight: "bold" }}
                    style={{ color: theme.text }}
                    onMouseEnter={(event) => onMouseEnter(event, theme.highlight)}
                    onMouseOut={(event) => onMouseOut(event)}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </header>
        </div>
      </Fade>
    );
  }
}
export default Header;
