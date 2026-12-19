
import React, { useState } from "react";
import {
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
    FaYoutube
} from "react-icons/fa";


const links = [
    { title: "Home", url: "/" },
    { title: "About Us", url: "/about" },
    { title: "Products", dropdown: true },
    { title: "Industries", url: "/industries" },
    { title: "Contact Us", url: "/contact" },
];

const products = [
    { title: "Black ABS Granules", url: "/black-abs-granules" },
    { title: "Milky White ABS Granules", url: "/milky-white-abs-granules" },
    { title: "Coloured ABS Granules", url: "/coloured-abs-granules" },
    { title: "Black PP Granules", url: "/black-pp-granules" },
    { title: "White PP Granules", url: "/white-pp-granules" },
    { title: "Natural PP Granules", url: "/natural-pp-granules" },
    { title: "Coloured PP Granules", url: "/coloured-pp-granules" },
    { title: "Black HIPS Granules", url: "/black-hips-granules" },
    { title: "White HIPS Granules", url: "/white-hips-granules" },
 

];

const Icon = ({ name, size = 17 }) => {
    const paths = {
        phone: (
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 3 5.18 2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.72l.45 2.81a2 2 0 0 1-.57 1.7L8.1 11a16 16 0 0 0 4.9 4.9l1.77-1.78a2 2 0 0 1 1.7-.57l2.81.45A2 2 0 0 1 22 16.92Z" />
        ),
        mail: (
            <>
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m2 6 10 7 10-7" />
            </>
        ),
        location: (
            <>
                <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.5" />
            </>
        ),
        search: (
            <>
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
            </>
        ),
        menu: (
            <path d="M4 6h16M4 12h16M4 18h16" />
        ),
        close: (
            <path d="M5 5 19 19M19 5 5 19" />
        ),
        arrow: (
            <path d="M5 12h14m-6-6 6 6-6 6" />
        ),
    };

    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            {paths[name]}
        </svg>
    );
};

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);

    const [dropdownOpen, setDropdownOpen] = useState(false);

    const closeMenu = () => {
        setMenuOpen(false);
        setDropdownOpen(false);
    };

    return (
        <header className="dp-header">

            {/* TOP CONTACT BAR */}
            <div className="dp-topbar">
                <div className="dp-container dp-top-inner">
                    <div className="dp-contact-info">
                        <a href="tel:+918045813401">
                            <Icon name="phone" />
                            <span> +91 80458 13401</span>
                        </a>

                        <span className="dp-top-divider" />

                        <span className="dp-address">
                            <Icon name="location" />
                            <span> DSIIDC Industrial Area, Bawana, Delhi – 110039, India.</span>
                        </span>

                        <span className="dp-top-divider" />

                        <a href="mailto:info@example.com">
                            <Icon name="mail" />
                            <span>info@example.com</span>
                        </a>
                    </div>


                    <div className="dp-social">
                        <a href="https://www.facebook.com/devanshpolymers/
" aria-label="Facebook" target="_blank" rel="noopener noreferrer">
                            <FaFacebookF />
                        </a>

                        <a href="https://www.instagram.com/" aria-label="Instagram" target="_blank">
                            <FaInstagram />
                        </a>

                        <a href="https://www.linkedin.com/" aria-label="LinkedIn" target="_blank">
                            <FaLinkedinIn />
                        </a>

                        <a href="https://www.youtube.com/@devanshpolymers" aria-label="YouTube" target="_blank">
                            <FaYoutube />
                        </a>
                    </div>

                   
                </div>
            </div>

            {/* MAIN NAVIGATION */}
            <div className="dp-navbar">
                <div className="dp-container dp-nav-inner">

                    {/* COMPANY LOGO */}
                    <a href="/" className="dp-logo col-lg-2 col-md-3 col-5" aria-label="Devansh Polymers Home">
                        <img src="/img/logo.png" alt="Devansh Polymers" className="img-fluid w-75" />
                        
                    </a>

                    {/* NAV LINKS */}
                    {/* NAV LINKS */}
                    <nav
                        id="dp-main-menu"
                        className={`dp-nav-links ${menuOpen ? "active" : ""}`}
                        aria-label="Main navigation"
                    >
                        {links.map((link) =>
                            link.dropdown ? (
                                <div
                                    className={`product-dropdown ${dropdownOpen ? "open" : ""}`}
                                    key={link.title}
                                    onMouseEnter={() => {
                                        if (window.matchMedia("(min-width: 992px) and (hover: hover)").matches) {
                                            setDropdownOpen(true);
                                        }
                                    }}
                                    onMouseLeave={() => {
                                        if (window.matchMedia("(min-width: 992px) and (hover: hover)").matches) {
                                            setDropdownOpen(false);
                                        }
                                    }}
                                    onBlur={(e) => {
                                        if (!e.currentTarget.contains(e.relatedTarget)) {
                                            setDropdownOpen(false);
                                        }
                                    }}
                                    onKeyDown={(e) => {
                                        if (e.key === "Escape") {
                                            setDropdownOpen(false);
                                            e.currentTarget.querySelector("button")?.focus();
                                        }
                                    }}
                                >
                                    <button
                                        type="button"
                                        className="dropdown-toggle-btn"
                                        onClick={() => setDropdownOpen((prev) => !prev)}
                                        aria-expanded={dropdownOpen}
                                        aria-controls="product-dropdown-menu"
                                    >
                                        {link.title}

                                        <svg
                                            width="14"
                                            height="14"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            aria-hidden="true"
                                        >
                                            <path d="m6 9 6 6 6-6" />
                                        </svg>
                                    </button>

                                    <ul
                                        className="product-dropdown-menu"
                                        id="product-dropdown-menu"
                                    >
                                        {products.map((product) => (
                                            <li key={product.title}>
                                                <a
                                                    href={product.url}
                                                    onClick={closeMenu}
                                                >
                                                    {product.title}
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ) : (
                                <a
                                    key={link.title}
                                    href={link.url}
                                    onClick={closeMenu}
                                >
                                    {link.title}
                                </a>
                            )
                        )}
                    </nav>
                    {/* ACTIONS */}
                    <div className="dp-actions">
                       

                        <a href="/contact" className="main-btn">
                            Get a Quote
                            <Icon name="arrow" size={17} />
                        </a>

                        <button
                            className="dp-menu-toggle"
                            aria-label="Toggle menu"
                            aria-controls="dp-main-menu"
                            aria-expanded={menuOpen}
                            onClick={() => setMenuOpen(!menuOpen)}
                        >
                            <Icon name={menuOpen ? "close" : "menu"} size={25} />
                        </button>
                    </div>
                </div>

                
            </div>
        </header>
        
    );
}
