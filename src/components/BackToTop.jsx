import React, { useState, useEffect } from "react";

const BackToTop = () => {

    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {

        const toggleVisibility = () => {
            setIsVisible(window.scrollY > 300);
        };

        toggleVisibility();

        window.addEventListener("scroll", toggleVisibility, {
            passive: true
        });

        return () => {
            window.removeEventListener("scroll", toggleVisibility);
        };

    }, []);

    const scrollToTop = () => {

        window.scrollTo({
            top: 0,
            behavior: window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches ? "instant" : "smooth"
        });

    };

    return (

        <button
            type="button"
            className={`dp-back-to-top ${isVisible ? "dp-back-to-top-visible" : ""
                }`}
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
            tabIndex={isVisible ? 0 : -1}
            aria-hidden={!isVisible}
        >

            <i
                className="fa-solid fa-arrow-up"
                aria-hidden="true"
            ></i>

        </button>

    );

};

export default BackToTop;