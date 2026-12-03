import React from 'react'
import { Link } from 'react-router-dom'

import About from '../components/About'

import {
    MapPin,
    CalendarDays,
    Factory,
    Boxes,
    ShieldCheck,
    Users,
} from "lucide-react";

const stripData = [
    {
        icon: <CalendarDays size={19} />,
        text: "Established in 2010",
    },
    {
        icon: <Factory size={19} />,
        text: "Manufacturer & Supplier",
    },
    {
        icon: <Boxes size={19} />,
        text: "PP & ABS Plastic Granules",
    },
    {
        icon: <MapPin size={19} />,
        text: "Based in Delhi, India",
    },
    {
        icon: <ShieldCheck size={19} />,
        text: "Trusted Quality & Reliable Supply",
    },
    {
        icon: <Users size={19} />,
        text: "Customer-Focused Approach",
    },
];

const products = [
    {
        id: 1,
        title: "Plastic Granules",
        images: [
            "/img/prod/1.png",
            "/img/prod/1.1.png",
        ],
        description:
            "Quality PP granules for diverse plastic manufacturing and industrial applications.",
        link: "/products/pp-dark-blue-plastic-granules",
    },
    {
        id: 2,
        title: "ABS Granules",
        images: [
            "/img/prod/2.png",
            "/img/prod/2.1.png",
        ],
        description:
            "Green ABS plastic granules suitable for various industrial manufacturing needs.",
        link: "/products/abs-green-plastic-granules",
    },
    {
        id: 3,
        title: "PP Granules",
        images: [
            "/img/prod/3.jpg",
            "/img/prod/3.1.jpg",
        ],
        description:
            "Natural ABS plastic granules for versatile manufacturing and plastic production.",
        link: "/products/abs-natural-plastic-granules",
    },
];

const Home = () => {
    return (
        <>
            {/* hero start */}
            <section className="dp-hero">

                {/* Background Video */}
                <video
                    className="dp-hero-video"
                    autoPlay
                    muted
                    loop
                    playsInline
                    poster="/images/hero-poster.jpg"
                >
                    <source
                        src="/img/hero.mp4"
                        type="video/mp4"
                    />
                </video>

                {/* Dark Overlay */}
                <div className="dp-hero-overlay"></div>

                {/* Animated Company Name */}
                <div className="dp-hero-content">
                    <div className="dp-hero-title-wrap">
                        <h1 className="dp-hero-title">
                            <span className="dp-reveal">
                                DEVANSH
                            </span>
                            <span className="dp-reveal dp-reveal-delay">
                                POLYMERS
                            </span>
                        </h1>
                    </div>
                </div>

            </section>
            {/* hero end */}

            {/* strip start */}
            <section className="dp-top-strip">
                <div className="dp-strip-track">

                    {[0, 1].map((group) => (
                        <div
                            className="dp-strip-group"
                            key={group}
                            aria-hidden={group === 1}
                        >
                            {stripData.map((item, index) => (
                                <div className="dp-strip-item" key={index}>
                                    <span className="dp-strip-icon">
                                        {item.icon}
                                    </span>

                                    <span className="dp-strip-text">
                                        {item.text}
                                    </span>
                                </div>
                            ))}
                        </div>
                    ))}

                </div>
            </section>
            {/* strip end */}

            {/* about start */}
            <About />
            {/* about end */}

            {/* Sustainability Section Start */}
            <section className="dp-sustainability-section">

                <div className="container">

                    <div className="row align-items-center g-4">

                        {/* Left Side Content */}

                            <div className="col-lg-6 col-md-12">

                                <div className="dp-sustainability-content">

                                    <div className="dp-quote-icon">
                                        <i className="fa-solid fa-quote-left"></i>
                                    </div>

                                    <h2 className="heading">
                                        Transforming <span>Plastic Waste</span>  
                                          into a <span>Sustainable Future.</span>
                                    </h2>

                                    <p className="dp-sustainability-description">
                                        At Devansh Polymers, we believe that plastic waste
                                        can become a valuable resource. As a manufacturer
                                        and supplier of PP and ABS plastic granules, we
                                        focus on responsible material utilization and
                                        quality manufacturing. Our approach to plastic
                                        recycling supports waste reduction, resource
                                        conservation and the growing demand for
                                        sustainable industrial materials.
                                    </p>

                                    <div className="dp-sustainability-tagline">
                                        Reduce Waste. Reuse Resources.
                                        <span> Rebuild the Future.</span>
                                    </div>

                                    <Link
                                        to="/about"
                                        className="dp-sustainability-btn"
                                    >
                                        Explore Our Sustainability Approach
                                        <i className="fa-solid fa-arrow-right"></i>
                                    </Link>

                                </div>

                            </div>

                        {/* Middle Recycling Process */}
                      <div className="col-lg-1 d-none d-lg-block">

                        </div>

                        <div className="col-lg-5 col-12">


                            <div className="dp-recycling-process">

                                {/* 01 - Recycled Materials */}

                                <div className="dp-process-item dp-process-blue">

                                    <div className="dp-process-icon">

                                        <svg viewBox="0 0 120 120" fill="currentColor">

                                            <path d="M38 14H64L80 41L91 35L85 62L58 57L69 50L53 25L39 49L20 38Z" />

                                            <path d="M96 57L112 83L97 108H65V119L43 97L65 77V89H86L78 75Z" />

                                            <path d="M37 108H22L7 83L23 55L12 49L40 43L47 70L35 63L25 83L37 91Z" />

                                        </svg>

                                    </div>

                                    <div className="dp-process-text">
                                        <h5>Recycle</h5>
                                        <p>Use recycled materials.</p>
                                    </div>

                                </div>

                                {/* 02 - Waste Collection */}

                                <div className="dp-process-item dp-process-orange">

                                    <div className="dp-process-icon">

                                        <svg viewBox="0 0 120 120" fill="currentColor">

                                            {/* Person */}

                                            <circle cx="87" cy="17" r="11" />

                                            <path
                                                d="M85 34L78 66L66 105M78 66L99 105M81 36L60 51L40 42M85 38L98 59"
                                                stroke="currentColor"
                                                strokeWidth="12"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                fill="none"
                                            />

                                            {/* Waste Bin */}

                                            <path d="M12 55H57L51 108H19Z" />

                                            <rect
                                                x="8"
                                                y="45"
                                                width="53"
                                                height="7"
                                                rx="3"
                                            />

                                            {/* Recycling Symbol */}

                                            <text
                                                x="34"
                                                y="89"
                                                fontSize="29"
                                                textAnchor="middle"
                                                fill="var(--white)"
                                            >
                                                ♻
                                            </text>

                                        </svg>

                                    </div>

                                    <div className="dp-process-text">
                                        <h5>Collect</h5>
                                        <p>Responsible waste collection.</p>
                                    </div>

                                </div>

                                {/* 03 - Material Cleaning */}

                                <div className="dp-process-item dp-process-purple">

                                    <div className="dp-process-icon">

                                        <svg viewBox="0 0 120 120" fill="currentColor">

                                            {/* Cleaning Container */}

                                            <path d="M20 55H100L91 108H29Z" />

                                            <path
                                                d="M32 67H88L83 95H37Z"
                                                fill="var(--white)"
                                            />

                                            {/* Water */}

                                            <path
                                                d="M34 80Q47 72 60 80Q73 88 86 80L83 95H37Z"
                                                fill="currentColor"
                                            />

                                            {/* Material Inlets */}

                                            <path d="M12 12H39L51 35L40 43L23 30Z" />

                                            <path d="M108 12H81L69 35L80 43L97 30Z" />

                                            {/* Animated Water Drop */}

                                            <g className="dp-process-water">

                                                <path
                                                    d="M60 29C60 29 49 43 49 50A11 11 0 0 0 71 50C71 43 60 29 60 29Z"
                                                    fill="currentColor"
                                                />

                                            </g>

                                        </svg>

                                    </div>

                                    <div className="dp-process-text">
                                        <h5>Clean</h5>
                                        <p>Clean and prepare materials.</p>
                                    </div>

                                </div>

                                {/* 04 - Sorting and Granulating */}

                                <div className="dp-process-item dp-process-orange">

                                    <div className="dp-process-icon">

                                        <svg viewBox="0 0 120 120">

                                            {/* Sorting Funnel */}

                                            <path
                                                d="M12 23H108L72 65V96L49 112V65Z"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="8"
                                                strokeLinejoin="round"
                                            />

                                            {/* Plastic Granules */}

                                            <g className="dp-process-granules">

                                                <circle
                                                    cx="34"
                                                    cy="36"
                                                    r="4"
                                                    fill="currentColor"
                                                />

                                                <circle
                                                    cx="49"
                                                    cy="43"
                                                    r="4"
                                                    fill="currentColor"
                                                />

                                                <circle
                                                    cx="65"
                                                    cy="35"
                                                    r="4"
                                                    fill="currentColor"
                                                />

                                                <circle
                                                    cx="81"
                                                    cy="37"
                                                    r="4"
                                                    fill="currentColor"
                                                />

                                            </g>

                                        </svg>

                                    </div>

                                    <div className="dp-process-text">
                                        <h5>Process</h5>
                                        <p>Sorting and granulating.</p>
                                    </div>

                                </div>

                                {/* 05 - Waste Reduction */}

                                <div className="dp-process-item dp-process-blue">

                                    <div className="dp-process-icon">

                                        <svg viewBox="0 0 120 120" fill="currentColor">

                                            {/* Waste Truck Container */}

                                            <g transform="rotate(-12 40 50)">

                                                <rect
                                                    x="7"
                                                    y="34"
                                                    width="65"
                                                    height="43"
                                                    rx="4"
                                                />

                                                <circle cx="24" cy="29" r="9" />

                                                <circle cx="40" cy="24" r="12" />

                                                <circle cx="56" cy="29" r="9" />

                                                <path
                                                    d="M20 43V67M34 43V67M48 43V67M61 43V67"
                                                    stroke="var(--white)"
                                                    strokeWidth="4"
                                                    strokeLinecap="round"
                                                />

                                            </g>

                                            {/* Truck Cabin */}

                                            <path d="M76 48H95L111 68V86H76Z" />

                                            <path
                                                d="M82 55H93L103 68H82Z"
                                                fill="var(--white)"
                                            />

                                            {/* Truck Base */}

                                            <rect
                                                x="7"
                                                y="81"
                                                width="107"
                                                height="8"
                                                rx="3"
                                            />

                                            {/* Wheels */}

                                            <circle cx="25" cy="94" r="12" />

                                            <circle cx="91" cy="94" r="12" />

                                            <circle
                                                cx="25"
                                                cy="94"
                                                r="5"
                                                fill="var(--white)"
                                            />

                                            <circle
                                                cx="91"
                                                cy="94"
                                                r="5"
                                                fill="var(--white)"
                                            />

                                        </svg>

                                    </div>

                                    <div className="dp-process-text">
                                        <h5>Restore</h5>
                                        <p>Reduce environmental impact.</p>
                                    </div>

                                </div>

                            </div>


                        </div>

                        {/* Right Side Sustainability Image */}

                      

                    </div>

                </div>

                {/* Floating Decorative Leaves */}

                <span className="dp-floating-leaf dp-leaf-1">
                    <i className="fa-solid fa-leaf"></i>
                </span>

                <span className="dp-floating-leaf dp-leaf-2">
                    <i className="fa-solid fa-leaf"></i>
                </span>

                <span className="dp-floating-leaf dp-leaf-3">
                    <i className="fa-solid fa-leaf"></i>
                </span>

            </section>
            {/* Sustainability Section End */}



            {/* product-sec start */}
            <section className="dp-products-section">
                <div className="container">

                    {/* Section Heading */}

                    <div className="dp-products-heading text-center">
                        <span className="sub-heading text-center">

                            Our Products
                        </span>
                        <h2 className="heading">
                            Quality Plastic Granules for Every Industrial Need
                        </h2>

                        <p>
                            Devansh Polymers is a manufacturer and supplier of
                            PP and ABS plastic granules, offering a diverse range
                            of materials and colours to meet various manufacturing
                            requirements. With a focus on quality, consistency and
                            reliable supply, our products support diverse industrial
                            applications. Explore our range of plastic granules
                            designed to meet your business requirements.
                        </p>

                    </div>

                    {/* Product Cards */}

                    <div className="row g-4">

                        {products.map((product) => (
                            <div
                                className="col-lg-4 col-sm-6 col-12"
                                key={product.id}
                            >

                                <div className="dp-product-image">

                                    <Link to={product.link}>

                                        {product.images.map((image, index) => (
                                            <img
                                                key={index}
                                                src={image}
                                                alt={`${product.title} - View ${index + 1}`}
                                                className={`dp-product-slide dp-slide-${index + 1}`}
                                                loading="lazy"
                                            />
                                        ))}

                                    </Link>

                                </div>

                                <div className="dp-product-content">

                                    <h3>{product.title}</h3>

                                    <p>{product.description}</p>

                                    <div className="d-flex align-items-around">

                                        <button>
                                            <Link
                                                to={product.link}
                                                className="main-btn"
                                            >
                                                View More <span>→</span>
                                            </Link>
                                        </button>

                                        <button>
                                            <Link
                                                to={product.link}
                                                className="third-btn"
                                            >
                                                Enquire Now <span>→</span>
                                            </Link>
                                        </button>

                                    </div>

                                </div>

                            </div>
                        ))}

                    </div>

                </div>
            </section>


            {/* Why Choose Us Start */}

            <section className="dp-why-section">
                <div className="container">

                    {/* Section Heading */}

                    <div className="text-center mb-5">

                        <div className="sub-heading">
                            Why Choose Devansh Polymers
                        </div>

                        <h2 className="heading">
                            Reliable Polymer Solutions Built for Industry
                        </h2>

                        <p className="text-center">
                            Since 2010, Devansh Polymers has been committed
                            to delivering quality PP and ABS plastic granules
                            with manufacturing expertise, reliable supply
                            and a customer-focused approach.
                        </p>

                    </div>

                    {/* Why Choose Us Features */}

                    <div className="row g-3">

                        {[
                            {
                                icon: "fa-solid fa-building",
                                title: "Established Since 2010",
                                description:
                                    "Years of experience in the plastic granules industry with a strong focus on quality and customer satisfaction.",
                            },
                            {
                                icon: "fa-solid fa-gears",
                                title: "Manufacturing Expertise",
                                description:
                                    "Strong manufacturing capabilities to meet diverse industrial polymer requirements.",
                            },
                            {
                                icon: "fa-solid fa-cubes",
                                title: "Wide Product Range",
                                description:
                                    "A diverse range of PP and ABS plastic granules for different manufacturing applications.",
                            },
                            {
                                icon: "fa-solid fa-shield-halved",
                                title: "Quality Assurance",
                                description:
                                    "Focused on delivering quality plastic granules for dependable industrial performance.",
                            },
                            {
                                icon: "fa-solid fa-recycle",
                                title: "Sustainable Solutions",
                                description:
                                    "Promoting recycled plastic materials and responsible resource utilization.",
                            },
                            {
                                icon: "fa-solid fa-industry",
                                title: "Robust Infrastructure",
                                description:
                                    "Well-equipped infrastructural facilities supporting efficient manufacturing operations.",
                            },
                            {
                                icon: "fa-solid fa-truck-fast",
                                title: "Reliable Supply",
                                description:
                                    "A wide business network to support diverse industrial demands and bulk requirements.",
                            },
                            {
                                icon: "fa-solid fa-users-gear",
                                title: "Skilled Professionals",
                                description:
                                    "A dedicated and skilled team focused on quality production and customer requirements.",
                            },
                            {
                                icon: "fa-solid fa-headset",
                                title: "Customer Satisfaction",
                                description:
                                    "Customer-driven policies focused on dependable service and long-term business relationships.",
                            },
                        ].map((item, index) => (

                            <div
                                className="col-lg-4 col-md-6 col-12"
                                key={index}
                            >

                                <div className="dp-why-card">

                                    <div className="dp-why-icon">
                                        <i className={item.icon}></i>
                                    </div>

                                    <div className="dp-why-content">

                                        <h3>{item.title}</h3>

                                        <p>{item.description}</p>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                </div>
            </section>

            {/* Why Choose Us End */}

            {/* =========================
    OUR STRENGTHS START
========================= */}

            <section className="dp-strength-section">

                <div className="container">

                    {/* Section Heading */}

                    <div className="text-center mb-4">

                        <div className="sub-heading">
                            Our Strengths
                        </div>

                        <h2 className="heading">
                            Premium Plastic Materials for Every Need
                        </h2>

                        <p className="text-center">
                            At Devansh Polymers, we manufacture and supply
                            quality PP and ABS plastic granules to meet diverse
                            industrial requirements. Our robust infrastructure,
                            skilled professionals and customer-focused approach
                            make us a reliable polymer solutions provider.
                        </p>

                    </div>

                    {/* Strength Cards */}

                    <div className="row g-4">

                        {[
                            {
                                icon: "fa-solid fa-industry",
                                title: "Infrastructure",
                                theme: "blue",
                                description:
                                    "Our robust infrastructural facilities support efficient manufacturing of PP and ABS plastic granules, helping us cater to diverse industrial and customer requirements.",
                            },
                            {
                                icon: "fa-solid fa-users",
                                title: "Our Team",
                                theme: "orange",
                                description:
                                    "Our skilled and dedicated professionals form the backbone of Devansh Polymers, working together to deliver quality products and reliable customer service.",
                            },
                            {
                                icon: "fa-solid fa-shield-halved",
                                title: "Quality Assurance",
                                theme: "purple",
                                description:
                                    "We understand the importance of material quality and product consistency. Our approach focuses on delivering dependable plastic granules for manufacturing needs.",
                            },
                            {
                                icon: "fa-solid fa-handshake",
                                title: "Our Commitment",
                                theme: "blue",
                                description:
                                    "Since 2010, we have focused on customer-driven policies, dependable polymer solutions and building trustworthy, long-term business relationships.",
                            },
                        ].map((item, index) => (

                            <div
                                className="col-lg-3 col-md-6 col-12"
                                key={index}
                            >

                                <div
                                    className={`dp-strength-card dp-strength-${item.theme}`}
                                >

                                    {/* Decorative Card Number */}

                                    <span className="dp-strength-number">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>

                                    {/* Card Icon */}

                                    <div className="dp-strength-icon">

                                        <i
                                            className={item.icon}
                                            aria-hidden="true"
                                        ></i>

                                    </div>

                                    {/* Card Content */}

                                    <div className="dp-strength-content">

                                        <h3>{item.title}</h3>

                                        <p>{item.description}</p>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                </div>

            </section>

            {/* =========================
    OUR STRENGTHS END
========================= */}


            {/* =========================
    QUALITY & SUPPLY START
========================= */}

            <section className="dp-quality-section">

                <div className="container">

                    <div className="row align-items-center g-4">

                        {/* Left Content */}

                        <div className="col-lg-4 col-md-12">

                            <div className="dp-quality-content dp-quality-left">

                                <div className="dp-quality-icon">
                                    <i className="fa-solid fa-circle-check"></i>
                                </div>

                                <h3>Meeting Your Expectations</h3>

                                <p>
                                    At Devansh Polymers, our range of PP and ABS
                                    plastic granules caters to the diverse material
                                    requirements of our customers. We focus on
                                    quality, product consistency and customer
                                    satisfaction to support reliable industrial
                                    manufacturing.
                                </p>

                            </div>

                        </div>

                        {/* Center Circular Product Images */}

                        <div className="col-lg-4 col-md-12">

                            <div className="dp-quality-visual">

                                {/* Decorative Outer Circle */}

                                <div className="dp-quality-ring"></div>

                                {/* Main Product Image */}

                                <div className="dp-quality-main-image">

                                    <img
                                        src="/img/prod/1.jpg"
                                        alt="PP Dark Blue Plastic Granules"
                                        loading="lazy"
                                    />

                                </div>

                                {/* Small Product Image */}

                                <div className="dp-quality-small-image">

                                    <img
                                        src="/img/prod/1.png"
                                        alt="Plastic Granules by Devansh Polymers"
                                        loading="lazy"
                                    />

                                </div>

                                {/* Floating Recycle Icon */}

                                <div className="dp-quality-badge">
                                    <i className="fa-solid fa-recycle"></i>
                                </div>

                                {/* Decorative Dots */}

                                <span className="dp-quality-dot dp-dot-1"></span>

                                <span className="dp-quality-dot dp-dot-2"></span>

                                <span className="dp-quality-dot dp-dot-3"></span>

                            </div>

                        </div>

                        {/* Right Content */}

                        <div className="col-lg-4 col-md-12">

                            <div className="dp-quality-content dp-quality-right">

                                <div className="dp-quality-icon">
                                    <i className="fa-solid fa-truck-fast"></i>
                                </div>

                                <h3>Reliable & Timely Supply</h3>

                                <p>
                                    Backed by robust infrastructural facilities,
                                    experienced professionals and a wide business
                                    network, Devansh Polymers focuses on meeting
                                    diverse customer requirements and supporting
                                    bulk material orders with dependable service.
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </section>

            {/* =========================
    QUALITY & SUPPLY END
========================= */}


            {/* =========================
    RECYCLING PROCESS START
========================= */}

            <section className="dp-recycle-section">

                <div className="container-fluid">

                    {/* Section Heading */}

                    <div className="text-center mb-lg-5 mb-4">

                        <div className="sub-heading">
                            Our Recycling Journey
                        </div>

                        <h2 className="heading">
                            From Plastic Waste to Valuable Resources
                        </h2>

                        <p className="text-center">
                            At Devansh Polymers, we believe in creating value
                            through recycled plastic materials. Our focus on
                            responsible material utilization supports the production
                            of quality PP and ABS plastic granules for diverse
                            industrial requirements.
                        </p>

                    </div>

                    {/* Recycling Process */}

                    <div className="dp-recycle-process">

                        {[
                            {
                                number: "01",
                                title: "Collection",
                                icon: "fa-solid fa-dumpster",
                                description:
                                    "Collection of reusable plastic materials.",
                                theme: "blue",
                            },
                            {
                                number: "02",
                                title: "Transportation",
                                icon: "fa-solid fa-truck-fast",
                                description:
                                    "Movement of materials for further processing.",
                                theme: "orange",
                            },
                            {
                                number: "03",
                                title: "Sorting & Cleaning",
                                icon: "fa-solid fa-filter-circle-check",
                                description:
                                    "Sorting and preparation of plastic materials.",
                                theme: "purple",
                            },
                            {
                                number: "04",
                                title: "Recycling",
                                icon: "fa-solid fa-recycle",
                                description:
                                    "Processing plastic materials into useful granules.",
                                theme: "green",
                            },
                            {
                                number: "05",
                                title: "Finished Products",
                                icon: "fa-solid fa-boxes-stacked",
                                description:
                                    "PP and ABS granules for industrial applications.",
                                theme: "blue",
                            },
                        ].map((item, index) => (

                            <div
                                className={`dp-recycle-step dp-recycle-${item.theme}`}
                                style={{
                                    "--step-delay": `${index * 0.25}s`,
                                }}
                                key={item.number}
                            >

                                {/* Step Number */}

                                <div className="dp-recycle-number">
                                    STEP {item.number}
                                </div>

                                {/* Step Title */}

                                <div className="dp-recycle-label">
                                    {item.title}
                                </div>

                                {/* Animated Icon */}

                                <div className="dp-recycle-visual">

                                    <div className="dp-recycle-orbit"></div>

                                    <div className="dp-recycle-icon">

                                        <i
                                            className={item.icon}
                                            aria-hidden="true"
                                        ></i>

                                    </div>

                                    <span className="dp-recycle-particle dp-particle-1"></span>

                                    <span className="dp-recycle-particle dp-particle-2"></span>

                                    <span className="dp-recycle-particle dp-particle-3"></span>

                                </div>

                                {/* Description */}

                                <p>{item.description}</p>

                                {/* Connecting Arrow */}

                                {index !== 4 && (

                                    <div className="dp-recycle-arrow">

                                        <i className="fa-solid fa-angles-right"></i>

                                    </div>

                                )}

                            </div>

                        ))}

                    </div>

                </div>

                {/* Animated Road */}

                <div className="dp-recycle-road">

                    <div className="dp-road-markings"></div>

                    {/* Moving Delivery Truck */}

                    <div className="dp-moving-truck" aria-hidden="true">

                        <svg
                            viewBox="0 0 200 100"
                            xmlns="http://www.w3.org/2000/svg"
                        >

                            {/* Truck Shadow */}

                            <ellipse
                                cx="100"
                                cy="91"
                                rx="94"
                                ry="5"
                                fill="rgba(0,0,0,0.18)"
                            />

                            {/* Truck Container */}

                            <rect
                                x="5"
                                y="8"
                                width="132"
                                height="65"
                                rx="5"
                                fill="var(--primary)"
                            />

                            <rect
                                x="11"
                                y="14"
                                width="120"
                                height="53"
                                rx="3"
                                fill="var(--white)"
                            />

                            {/* Truck Branding */}

                            <text
                                x="71"
                                y="35"
                                textAnchor="middle"
                                fontSize="15"
                                fontWeight="800"
                                fill="var(--primary)"
                            >
                                DEVANSH
                            </text>

                            <text
                                x="71"
                                y="50"
                                textAnchor="middle"
                                fontSize="12"
                                fontWeight="700"
                                fill="var(--dark)"
                            >
                                POLYMERS
                            </text>

                            <rect
                                x="24"
                                y="56"
                                width="94"
                                height="3"
                                rx="1"
                                fill="var(--secondary)"
                            />

                            {/* Truck Cabin */}

                            <path
                                d="M140 31 H170 L192 57 V77 H140 Z"
                                fill="var(--secondary)"
                            />

                            {/* Window */}

                            <path
                                d="M147 37 H166 L181 55 H147 Z"
                                fill="#D7EAF8"
                            />

                            {/* Truck Bumper */}

                            <rect
                                x="5"
                                y="73"
                                width="190"
                                height="8"
                                rx="2"
                                fill="var(--dark)"
                            />

                            {/* Headlight */}

                            <rect
                                x="184"
                                y="64"
                                width="8"
                                height="6"
                                rx="2"
                                fill="var(--accent-yellow)"
                            />

                            {/* Front Wheel */}

                            <g className="dp-truck-wheel dp-front-wheel">

                                <circle
                                    cx="166"
                                    cy="82"
                                    r="13"
                                    fill="#20252B"
                                />

                                <circle
                                    cx="166"
                                    cy="82"
                                    r="6"
                                    fill="#BFC8D0"
                                />

                                <path
                                    d="M160 82H172 M166 76V88"
                                    stroke="#59636E"
                                    strokeWidth="2"
                                />

                            </g>

                            {/* Back Wheel */}

                            <g className="dp-truck-wheel dp-back-wheel">

                                <circle
                                    cx="35"
                                    cy="82"
                                    r="13"
                                    fill="#20252B"
                                />

                                <circle
                                    cx="35"
                                    cy="82"
                                    r="6"
                                    fill="#BFC8D0"
                                />

                                <path
                                    d="M29 82H41 M35 76V88"
                                    stroke="#59636E"
                                    strokeWidth="2"
                                />

                            </g>

                        </svg>

                    </div>

                </div>

                {/* Bottom Sustainability Strip */}

                <div className="dp-recycle-bottom">

                    <div className="container">

                        <div className="d-flex align-items-center justify-content-center gap-2">

                            <i className="fa-solid fa-leaf"></i>

                            <span>
                                Turning Waste into Opportunity.
                                Building a Responsible Future.
                            </span>

                        </div>

                    </div>

                </div>

            </section>

            {/* =========================
    RECYCLING PROCESS END
========================= */}





        </>
    )
}

export default Home


// https://www.markandeypolymers.com/
// https://vanshikaplastic.com/
// https://www.nitpol.net/