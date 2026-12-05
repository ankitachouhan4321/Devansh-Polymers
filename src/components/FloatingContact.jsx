import React, { useState } from "react";

const FloatingContact = () => {

    const [showSocial, setShowSocial] = useState(false);

    const phoneNumber = "+918045813401";
    const whatsappNumber = "+918045813401";
    const emailAddress = "info@example.com";

    const whatsappMessage = encodeURIComponent(
        "Hello Devansh Polymers, I would like to know more about your plastic granules and product pricing."
    );

    const contactLinks = [
        {
            title: "Call Us",
            icon: "fa-solid fa-phone-volume",
            className: "dp-fc-call",
            link: `tel:${phoneNumber}`,
            external: false,
        },
        {
            title: "WhatsApp Us",
            icon: "fa-brands fa-whatsapp",
            className: "dp-fc-whatsapp",
            link: `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`,
            external: true,
        },
        {
            title: "Email Us",
            icon: "fa-solid fa-envelope",
            className: "dp-fc-email",
            link: `mailto:${emailAddress}`,
            external: false,
        },
    ];

    const socialLinks = [
        {
            title: "Facebook",
            icon: "fa-brands fa-facebook-f",
            className: "dp-fc-facebook",
            link: "https://www.facebook.com/devanshpolymers/",
            external: true,
        },
        {
            title: "Instagram",
            icon: "fa-brands fa-instagram",
            className: "dp-fc-instagram",
            link: "https://www.instagram.com/",
            external: true,
        },
        {
            title: "YouTube",
            icon: "fa-brands fa-youtube",
            className: "dp-fc-youtube",
            link: "https://www.youtube.com/@devanshpolymers",
            external: true,
        },
    ];

    const renderLink = (item) => (

        <a
            key={item.title}
            href={item.link}
            className={`dp-fc-item ${item.className}`}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noopener noreferrer" : undefined}
            aria-label={item.title}
        >

            <span className="dp-fc-label" aria-hidden="true">
                {item.title}
            </span>

            <span className="dp-fc-icon">

                <i
                    className={item.icon}
                    aria-hidden="true"
                ></i>

            </span>

        </a>

    );

    return (

        <aside
            className="dp-floating-contact"
            aria-label="Contact and social media links"
        >

            {/* Main Contact Icons */}

            <div className="dp-fc-contact-links">

                {contactLinks.map(renderLink)}

            </div>

            {/* Expandable Social Media Icons */}

            <div
                id="dp-social-links"
                className={`dp-fc-social-links ${
                    showSocial ? "dp-fc-social-active" : ""
                }`}
                hidden={!showSocial}
            >

                {showSocial && socialLinks.map(renderLink)}

            </div>

            {/* Social Media Toggle */}

            <button
                type="button"
                className="dp-fc-item dp-fc-toggle"
                onClick={() => setShowSocial(!showSocial)}
                aria-label={
                    showSocial
                        ? "Hide social media links"
                        : "Show social media links"
                }
                aria-expanded={showSocial}
                aria-controls="dp-social-links"
            >

                <span className="dp-fc-label" aria-hidden="true">
                    {showSocial ? "Close" : "Follow Us"}
                </span>

                <span className="dp-fc-icon">

                    <i
                        className={
                            showSocial
                                ? "fa-solid fa-xmark"
                                : "fa-solid fa-share-nodes"
                        }
                        aria-hidden="true"
                    ></i>

                </span>

            </button>

        </aside>

    );

};

export default FloatingContact;