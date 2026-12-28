
import React from "react";
import { Link } from "react-router-dom";
import FloatingContact from "../components/FloatingContact";
import BackToTop from '../components/BackToTop';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const quickLinks = [
        { name: "Home", path: "/" },
        { name: "About Us", path: "/about" },
        // { name: "Our Products", path: "/" },
        { name: "Contact Us", path: "/contact" },
    ];

    const productLinks = [
        {
            name: "Black ABS Granules",
            path: "/black-abs-Granules",
        },
        {
            name: "Milky White ABS Granules",
            path: "/milky-white-abs-granules",
        },
        {
            name: "Coloured ABS Granules",
            path: "/coloured-abs-granules",
        },
        {
            name: "Black PP Granules",
            path: "/black-pp-granules",
        },
        {
            name: "White PP Granules",
            path: "/white-pp-granules",
        },
        {
            name: "Natural PP Granules",
            path: "/natural-pp-granules",
        },
        {
            name: "Coloured PP Granules",
            path: "/coloured-pp-granules",
        },
        {
            name: "Black HIPS Granules",
            path: "/black-hips-granules",
        },
        {
            name: "White HIPS Granules",
            path: "/white-hips-granules",
        },
    ];

    return (
        <>
            <footer className="site-footer">

                {/* =========================
                    TOP CTA STRIP
                ========================= */}

                <div className="footer-cta">
                    <div className="container">
                        <div className="row align-items-center gy-4">

                            <div className="col-lg-8">
                                <div className="d-flex align-items-center gap-3">

                                    <div className="footer-cta-icon">
                                        <i className="fa-solid fa-headset"></i>
                                    </div>

                                    <div>
                                        <h3 className="mb-2">
                                            Looking for Quality Plastic Granules?
                                        </h3>

                                        <p className="mb-0">
                                            Connect with our team for reliable polymer
                                            solutions, product details and bulk enquiries.
                                        </p>
                                    </div>

                                </div>
                            </div>

                            <div className="col-lg-4 text-lg-end">
                                <Link to="/contact" className="footer-quote-btn">
                                    Get a Quote
                                    <i className="fa-solid fa-arrow-right"></i>
                                </Link>
                            </div>

                        </div>
                    </div>
                </div>

                {/* =========================
                    MAIN FOOTER
                ========================= */}

                <div className="footer-main">
                    <div className="container">
                        <div className="row gy-5">

                            {/* COLUMN 1 - COMPANY INFORMATION */}

                            <div className="col-lg-4 col-md-6">
                                <div className="footer-widget">

                                    <Link to="/" className="footer-logo">
                                        <img
                                            src="/img/logo.png"
                                            alt="Devansh Polymers Logo"
                                            className="img-fluid"
                                        />
                                    </Link>

                                    <p className="footer-about-text">
                                        Established in 2010, Devansh Polymers is a trusted manufacturer
                                        and supplier of PP, ABS and HIPS plastic granules in Bawana, Delhi.
                                        Specializing in Black PP, Black CP, Black ABS and coloured granules,
                                        we deliver quality polymer solutions for diverse industrial needs.
                                    </p>
                                </div>
                            </div>

                            {/* COLUMN 2 - QUICK LINKS */}

                            <div className="col-lg-2 col-md-6">
                                <div className="footer-widget">

                                    <h4 className="footer-widget-title">
                                        Quick Links
                                    </h4>

                                    <ul className="footer-links list-unstyled mb-0">
                                        {quickLinks.map((item) => (
                                            <li key={item.path}>
                                                <Link to={item.path}>
                                                    <i className="fa-solid fa-angle-right"></i>
                                                    {item.name}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>

                                </div>
                            </div>

                            {/* COLUMN 3 - OUR PRODUCTS */}

                            <div className="col-lg-3 col-md-6">
                                <div className="footer-widget">

                                    <h4 className="footer-widget-title">
                                        Our Products
                                    </h4>

                                    <ul className="footer-links list-unstyled mb-0">
                                        {productLinks.map((item) => (
                                            <li key={item.path}>
                                                <Link to={item.path}>
                                                    <i className="fa-solid fa-angle-right"></i>
                                                    {item.name}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>

                                </div>
                            </div>

                            {/* COLUMN 4 - CONTACT INFORMATION */}

                            <div className="col-lg-3 col-md-6">
                                <div className="footer-widget">

                                    <h4 className="footer-widget-title">
                                        Contact Information
                                    </h4>

                                    <ul className="footer-contact list-unstyled mb-0">


                                        <li>
                                            <div className="footer-contact-icon">
                                                <i className="fa-solid fa-phone"></i>
                                            </div>

                                            <div>
                                                <strong>Phone Number</strong>
                                                <a href="tel:+918700289631">
                                                    +91 87002 89631
                                                </a>
                                                <a href="tel:+919818084447">
                                                    +91 98180 84447
                                                </a>
                                                <a href="tel:+917065778117">
                                                    +91 70657 78117
                                                </a>
                                                <a href="tel:+917701930926">
                                                    +91 77019 30926
                                                </a>
                                            </div>
                                        </li>

                                        <li>
                                            <div className="footer-contact-icon">
                                                <i className="fa-solid fa-envelope"></i>
                                            </div>

                                            <div>
                                                <strong>Email Address</strong>
                                                <a href="mailto:devanshpolymers@gmail.com">
                                                    devanshpolymers@gmail.com
                                                </a>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="footer-contact-icon">
                                                <i className="fa-solid fa-location-dot"></i>
                                            </div>

                                            <div>
                                                <strong>Our Location</strong>
                                                <p>F-203, Sector 5, DSIIDC Industrial Area, Bawana, Delhi – 110039, India.</p>
                                            </div>
                                        </li>

                                    </ul>
                                    {/* Social Media Icons */}

                                    <div className="footer-social-wrapper">

                                        <h5 className="footer-social-title">Follow Us</h5>

                                        <div className="footer-social">

                                            <a
                                                href="https://www.facebook.com/devanshpolymers/"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label="Facebook"
                                            >
                                                <i className="fa-brands fa-facebook-f"></i>
                                            </a>

                                            <a
                                                href="https://www.instagram.com/"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label="Instagram"
                                            >
                                                <i className="fa-brands fa-instagram"></i>
                                            </a>

                                            <a
                                                href="https://www.linkedin.com/feed/foryou/"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label="LinkedIn"
                                            >
                                                <i className="fa-brands fa-linkedin-in"></i>
                                            </a>

                                            <a
                                                href="https://www.youtube.com/@devanshpolymers"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label="YouTube"
                                            >
                                                <i className="fa-brands fa-youtube"></i>
                                            </a>

                                        </div>

                                    </div>
                                </div>

                            </div>

                        </div>
                    </div>
                </div>

                {/* =========================
                    BOTTOM FOOTER
                ========================= */}

                <div className="footer-bottom">
                    <div className="container">
                        <div className="row align-items-center gy-2">

                            <div className="col-md-6 text-center text-md-start">
                                <p className="mb-0">
                                    © {currentYear}{" "}
                                    <strong>Devansh Polymers</strong>.
                                    All Rights Reserved.
                                </p>
                            </div>

                            <div className="col-md-6 text-center text-md-end">
                                <p className="mb-0">
                                    Designed by{" "}
                                    <a
                                        href="https://viraladsmedia.com/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <strong>Viral Ads Media</strong>
                                    </a>
                                </p>
                            </div>

                        </div>
                    </div>
                </div>

            </footer>

            <FloatingContact />

            <BackToTop />

        </>
    );
};

export default Footer;
