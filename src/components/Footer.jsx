
import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const quickLinks = [
        { name: "Home", path: "/" },
        { name: "About Us", path: "/about" }, 
        { name: "Our Products", path: "/#products" },
        { name: "Contact Us", path: "/contact" },
    ];

    const productLinks = [
        {
            name: "PP Dark Blue Plastic Granules",
            path: "/products/pp-dark-blue-plastic-granules",
        },
        {
            name: "ABS Green Plastic Granules",
            path: "/products/abs-green-plastic-granules",
        },
        {
            name: "ABS Natural Plastic Granules",
            path: "/products/abs-natural-plastic-granules",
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
                                        Established in 2010, Devansh Polymers is a
                                        manufacturer and supplier of quality PP and
                                        ABS plastic granules. With robust infrastructural
                                        facilities, a skilled team and customer-focused
                                        policies, we deliver reliable polymer solutions
                                        for diverse industrial requirements.
                                    </p>

                                    <div className="footer-business-info">

                                        <div className="footer-info-item">
                                            <i className="fa-solid fa-industry"></i>

                                            <div>
                                                <span>Nature of Business</span>
                                                <strong>
                                                    Manufacturer & Supplier
                                                </strong>
                                            </div>
                                        </div>

                                        <div className="footer-info-item">
                                            <i className="fa-solid fa-calendar-check"></i>

                                            <div>
                                                <span>Year of Establishment</span>
                                                <strong>2010</strong>
                                            </div>
                                        </div>

                                    </div>

                                    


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
                                                <i className="fa-solid fa-location-dot"></i>
                                            </div>

                                            <div>
                                                <strong>Our Location</strong>
                                                <p>Delhi, India</p>
                                            </div>
                                        </li>

                                        <li>
                                            <div className="footer-contact-icon">
                                                <i className="fa-solid fa-headset"></i>
                                            </div>

                                            <div>
                                                <strong>Product Enquiries</strong>
                                                <Link to="/contact">
                                                    Contact Our Team
                                                </Link>
                                            </div>
                                        </li>

                                        <li>
                                            <div className="footer-contact-icon">
                                                <i className="fa-solid fa-boxes-stacked"></i>
                                            </div>

                                            <div>
                                                <strong>Bulk Requirements</strong>
                                                <Link to="/contact">
                                                    Request a Quotation
                                                </Link>
                                            </div>
                                        </li>

                                    </ul>
                    {/* Social Media Icons */}

                    <div className="footer-social-wrapper">

                      <h5 className="footer-social-title">Follow Us</h5>

                      <div className="footer-social">

                        <a
                          href="YOUR_FACEBOOK_URL"
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Facebook"
                        >
                          <i className="fa-brands fa-facebook-f"></i>
                        </a>

                        <a
                          href="YOUR_INSTAGRAM_URL"
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Instagram"
                        >
                          <i className="fa-brands fa-instagram"></i>
                        </a>

                        <a
                          href="YOUR_LINKEDIN_URL"
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="LinkedIn"
                        >
                          <i className="fa-brands fa-linkedin-in"></i>
                        </a>

                        <a
                          href="YOUR_YOUTUBE_URL"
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

        </>
    );
};

export default Footer;
