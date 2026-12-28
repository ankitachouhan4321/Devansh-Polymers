import React from 'react'
import { Link } from 'react-router-dom'
import Map from '../components/Map';
import ProductApplications from '../components/ProductApplications';

import Aboutcon from '../components/Aboutcon'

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
        title: "Coloured ABS",
        images: [
            "/img/prod/1.png",
            "/img/prod/1.1.png",
        ],
        description:
            "High-quality coloured ABS granules for durable plastic products, injection moulding and various industrial applications.",
        link: "/coloured-abs-granules",
        linkEn: "https://wa.me/918700289631?",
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
        link: "/black-abs-granules",
        linkEn: "https://wa.me/918700289631?",
    },

    {
        id: 3,
        title: "PP Granules",
        images: [
            "/img/prod/3.png",
            "/img/prod/3.1.png",
        ],
        description:
            "Natural ABS plastic granules for versatile manufacturing and plastic production.",
        link: "/natural-pp-granules",
        linkEn: "https://wa.me/918700289631?",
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
                        <h1 className="dp-hero-title gradient-text">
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
            <Aboutcon />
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

                                <h2 className="heading" data-aos="fade-right">
                                    Transforming <span>Plastic Resources</span> into a
                                    <span> Sustainable Tomorrow.</span>
                                </h2>

                                <p className="dp-sustainability-description" data-aos="fade-right">
                                    At Devansh Polymers, sustainability is an integral part
                                    of our manufacturing approach. We specialize in
                                    manufacturing and supplying PP, ABS and HIPS plastic
                                    granules, including Black PP Granules, Black CP Granules,
                                    Black ABS Granules and a diverse range of coloured
                                    plastic granules. Through responsible material utilization,
                                    efficient processing and consistent quality standards,
                                    we aim to reduce plastic waste, conserve valuable
                                    resources and deliver reliable polymer solutions for
                                    diverse industrial applications.
                                </p>

                                <div className="dp-sustainability-tagline" data-aos="fade-right">
                                    Responsible Manufacturing. Smarter Recycling.
                                    <span> A Greener Future.</span>
                                </div>

                                <Link
                                    to="/about"
                                    className="dp-sustainability-btn"
                                >
                                    Discover Our Sustainability Commitment
                                    <i className="fa-solid fa-arrow-right"></i>
                                </Link>

                            </div>

                        </div>

                        {/* Middle Recycling Process */}
                        <div className="col-lg-1 d-none d-lg-block">

                        </div>

                        <div className="col-lg-5 col-12">


                            <div className="dp-recycling-process" >

                                {/* 01 - Recycled Materials */}

                                <div className="dp-process-item dp-process-blue" data-aos="fade-up">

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

                                <div className="dp-process-item dp-process-orange" data-aos="fade-up">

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

                                <div className="dp-process-item dp-process-purple" data-aos="fade-up">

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

                                <div className="dp-process-item dp-process-orange" data-aos="fade-up">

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

                                <div className="dp-process-item dp-process-blue" data-aos="fade-up">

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
            <section className="dp-products-section" id="products-sec">
                <div className="container">

                    {/* Section Heading */}

                    <div className="dp-products-heading text-center">
                        <span className="sub-heading text-center" data-aos="fade-up">

                            Our Products
                        </span>
                        <h2 className="heading" data-aos="fade-up">
                            Quality Plastic Granules for Every Industrial Need
                        </h2>

                        <p data-aos="fade-up">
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
                                                to={product.linkEn}
                                                className="sec-btn"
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


            <ProductApplications/>

            {/* Why Choose Us Start */}

            <section className="dp-why-section">
                <div className="container">

                    {/* Section Heading */}

                    <div className="text-center mb-5">

                        <div className="sub-heading" data-aos="fade-up">
                            Why Choose Devansh Polymers
                        </div>

                        <h2 className="heading" data-aos="fade-up">
                            Your Trusted Partner for Quality Polymer Solutions
                        </h2>

                        <p className="dp-why-intro text-center" data-aos="fade-up">
                            Established in 2010, Devansh Polymers is a trusted manufacturer
                            and supplier of PP, ABS and HIPS plastic granules in Bawana, Delhi.
                            Specializing in Black PP, Black CP, Black ABS and coloured plastic
                            granules, we combine manufacturing expertise, consistent quality
                            and responsible material utilization to meet diverse industrial needs.
                        </p>

                    </div>

                    {/* Why Choose Us Features */}

                    <div className="row g-3">

                        {[
                            {
                                icon: "fa-solid fa-calendar-check",
                                color: "blue",
                                title: "Experience Since 2010",
                                description:
                                    "Over a decade of experience in plastic granule manufacturing and supply.",
                            },
                            {
                                icon: "fa-solid fa-gears",
                                color: "orange",
                                title: "Manufacturing Expertise",
                                description:
                                    "Specialized expertise in processing PP, ABS and HIPS plastic materials.",
                            },
                            {
                                icon: "fa-solid fa-cubes",
                                color: "purple",
                                title: "Diverse Product Portfolio",
                                description:
                                    "Wide range of Black PP, Black CP, Black ABS, HIPS and coloured granules.",
                            },
                            {
                                icon: "fa-solid fa-shield-halved",
                                color: "yellow",
                                title: "Consistent Product Quality",
                                description:
                                    "Dependable polymer materials with consistent quality and uniformity.",
                            },
                            {
                                icon: "fa-solid fa-recycle",
                                color: "green",
                                title: "Responsible Manufacturing",
                                description:
                                    "Focused on waste reduction, resource conservation and responsible processing.",
                            },
                            {
                                icon: "fa-solid fa-industry",
                                color: "blue",
                                title: "Robust Infrastructure",
                                description:
                                    "Well-equipped manufacturing facilities supporting efficient and consistent production.",
                            },
                            {
                                icon: "fa-solid fa-truck-fast",
                                color: "orange",
                                title: "Dependable Bulk Supply",
                                description:
                                    "Reliable supply of plastic granules for regular and bulk industrial requirements.",
                            },
                            {
                                icon: "fa-solid fa-users-gear",
                                color: "purple",
                                title: "Experienced Professionals",
                                description:
                                    "Skilled professionals committed to quality manufacturing and operational efficiency.",
                            },
                            {
                                icon: "fa-solid fa-headset",
                                color: "yellow",
                                title: "Customer-Centric Approach",
                                description:
                                    "Responsive customer support, tailored polymer solutions and lasting business relationships.",
                            },
                        ].map((item) => (

                            <div
                                className="col-lg-4 col-md-6 col-12"
                                data-aos="fade-up"
                                key={item.title}
                            >

                                <div
                                    className={`dp-why-card dp-why-${item.color}`}
                                >

                                    <div className="dp-why-icon">
                                        <i
                                            className={item.icon}
                                            aria-hidden="true"
                                        ></i>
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

                        <div className="sub-heading" data-aos="fade-up">
                            Our Strengths
                        </div>

                        <h2 className="heading" data-aos="fade-up">
                            Quality Plastic Granules for Every Industrial Need.
                        </h2>

                        <p className="text-center" data-aos="fade-up">
                            Since 2010, Devansh Polymers has combined manufacturing expertise,
                            robust infrastructure and skilled professionals to deliver quality
                            PP, ABS and HIPS plastic granules. Our specialization in Black PP,
                            Black CP, Black ABS and coloured granules enables us to meet
                            diverse industrial requirements with consistency and reliability.
                        </p>

                    </div>

                    {/* Strength Cards */}

                    <div className="row g-4">

                        {[
                            {
                                icon: "fa-solid fa-industry",
                                title: "Robust Infrastructure",
                                description:
                                    "Well-equipped manufacturing facilities supporting efficient processing and consistent production of quality plastic granules.",
                            },
                            {
                                icon: "fa-solid fa-users",
                                title: "Experienced Team",
                                description:
                                    "Skilled professionals with industry expertise focused on manufacturing efficiency, product quality and customer satisfaction.",
                            },
                            {
                                icon: "fa-solid fa-shield-halved",
                                title: "Quality Commitment",
                                description:
                                    "Committed to delivering consistent, dependable and quality polymer materials for diverse industrial applications.",
                            },
                            {
                                icon: "fa-solid fa-handshake",
                                title: "Customer Commitment",
                                description:
                                    "Building lasting business relationships through reliable supply, responsive service and customer-focused polymer solutions.",
                            },

                        ].map((item, index) => (

                            <div
                                className="col-lg-3 col-md-6 col-12" data-aos="fade-up"
                                key={item.title}
                            >

                                <div className="dp-strength-card">

                                    {/* Decorative Card Number */}

                                    <span
                                        className="dp-strength-number"
                                        aria-hidden="true"
                                    >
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

                                <h3>Quality That Meets Your Expectations</h3>

                                <p>
                                    At Devansh Polymers, we offer quality PP, ABS and HIPS
                                    plastic granules, including Black PP, Black CP, Black ABS
                                    and coloured granules. Our focus on material consistency
                                    and dependable quality supports diverse industrial
                                    manufacturing requirements.
                                </p>

                            </div>

                        </div>

                        {/* Center Circular Product Images */}

                        <div className="col-lg-4 col-md-12">

                            <div className="dp-quality-visual">

                                {/* Decorative Outer Circle */}

                                <div className="dp-quality-ring"></div>

                                <div className="dp-quality-main-image">

                                    <video
                                        autoPlay
                                        loop
                                        muted
                                        playsInline
                                        preload="metadata"
                                        poster="/img/prod/1.jpg"
                                        aria-label="Devansh Polymers Plastic Granules"
                                    >
                                        <source
                                            src="/img/strength.mp4"
                                            type="video/mp4"
                                        />
                                        Your browser does not support the video tag.
                                    </video>

                                </div>

                                {/* Small Product Image */}

                                <div className="dp-quality-small-image">

                                    <img
                                        src="/img/strength.jpg"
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

                                <h3>Dependable Supply. Lasting Partnerships.</h3>

                                <p>
                                    Backed by robust manufacturing infrastructure and
                                    experienced professionals, Devansh Polymers focuses
                                    on fulfilling regular and bulk plastic granule
                                    requirements through efficient production, dependable
                                    supply and responsive customer service.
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

                        {/* <p className="text-center">
                            At Devansh Polymers, we believe in creating value
                            through recycled plastic materials. Our focus on
                            responsible material utilization supports the production
                            of quality PP and ABS plastic granules for diverse
                            industrial requirements.
                        </p> */}

                    </div>

                    {/* Recycling Process */}

                    <div className="dp-recycle-process">

                        {[
                            {
                                number: "01",
                                title: "Collection",
                                icon: "/img/fac.png",
                                description:
                                    "Collection of reusable plastic materials.",
                                theme: "blue",
                            },
                            {
                                number: "02",
                                title: "Transportation",
                                icon: "/img/truck.png",
                                description:
                                    "Movement of materials for further processing.",
                                theme: "orange",
                            },
                            {
                                number: "03",
                                title: "Sorting & Cleaning",
                                icon: "/img/sort.png",
                                description:
                                    "Sorting and preparation of plastic materials.",
                                theme: "purple",
                            },
                            {
                                number: "04",
                                title: "Recycling",
                                icon: "/img/rec.png",
                                description:
                                    "Processing plastic materials into useful granules.",
                                theme: "green",
                            },
                            {
                                number: "05",
                                title: "Finished Products",
                                icon: "/img/plastic.png",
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

                                        <img src={item.icon}
                                            className='img-fluid'

                                        />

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



            </section>

            {/* =========================
    RECYCLING PROCESS END
========================= */}

            <section className="dp-sustainability-faq-section">

                <div className="container">

                    <div className="row g-4 g-lg-5">

                        {/* LEFT SIDE - SUSTAINABILITY */}

                        <div className="col-lg-6 col-md-12">

                            <div className="dp-sf-content">

                                <div className="sub-heading" data-aos="fade-up">
                                    Our Sustainable Approach
                                </div>

                                <h2 className="heading" data-aos="fade-up">
                                    Better Materials for a Sustainable Tomorrow
                                </h2>

                                <p data-aos="fade-right">
                                    At Devansh Polymers, we focus on responsible manufacturing
                                    and efficient material utilization. Our product range
                                    includes PP, ABS and HIPS plastic granules, specializing
                                    in Black PP, Black CP, Black ABS and coloured granules
                                    for diverse industrial applications.
                                </p>

                                <p data-aos="fade-left">
                                    Through responsible plastic processing and material reuse,
                                    we aim to reduce waste, conserve valuable resources and
                                    support a circular economy while maintaining consistent
                                    product quality and manufacturing efficiency.
                                </p>

                                {/* EPR Information */}

                                <div className="dp-sf-epr-card">

                                    <div className="dp-sf-epr-image" data-aos="zoom-in">

                                        <img
                                            src="/img/sus.png"
                                            alt="Extended Producer Responsibility and Circular Economy"
                                            loading="lazy"
                                            className="img-fluid"
                                        />

                                    </div>

                                    <div className="dp-sf-epr-content" data-aos="fade-right">

                                        <h3>
                                            Extended Producer Responsibility (EPR)
                                        </h3>

                                        <p>
                                            EPR promotes responsible plastic waste management,
                                            recycling and resource conservation by assigning
                                            producers responsibility for applicable products
                                            and packaging throughout their lifecycle.
                                        </p>

                                    </div>

                                </div>



                            </div>

                        </div>

                        {/* RIGHT SIDE - FAQ */}

                        <div className="col-lg-6 col-md-12">

                            <div className="dp-sf-faq">

                                <div className="sub-heading" data-aos="fade-up">
                                    Have Questions?
                                </div>

                                <h2 className="heading" data-aos="fade-up">
                                    Frequently Asked Questions
                                </h2>

                                <p className="dp-sf-faq-intro" data-aos="fade-up">
                                    Find answers to common questions about our polymer
                                    products, manufacturing capabilities, bulk supply
                                    and sustainable approach.
                                </p>

                                <div className="dp-sf-accordion">

                                    {[
                                        {
                                            question:
                                                "What products does Devansh Polymers manufacture?",

                                            answer:
                                                "We manufacture and supply PP, ABS and HIPS plastic granules, specializing in Black PP Granules, Black CP Granules, Black ABS Granules and coloured plastic granules.",
                                        },
                                        {
                                            question:
                                                "Do you offer black and coloured plastic granules?",

                                            answer:
                                                "Yes, we offer a diverse range of black and coloured plastic granules to meet different industrial and manufacturing requirements.",
                                        },
                                        {
                                            question:
                                                "What is Extended Producer Responsibility (EPR)?",

                                            answer:
                                                "EPR is an environmental policy approach that assigns producers responsibility for managing applicable products and packaging at the end of their life, promoting recycling and responsible waste management.",
                                        },
                                        {
                                            question:
                                                "How does plastic recycling support sustainability?",

                                            answer:
                                                "Plastic recycling reduces waste, conserves resources and encourages material reuse, contributing to responsible manufacturing and a circular economy.",
                                        },
                                        {
                                            question:
                                                "Do you supply plastic granules in bulk?",

                                            answer:
                                                "Yes, we cater to regular and bulk industrial requirements based on the required material, grade, colour, quantity and availability.",
                                        },
                                        {
                                            question:
                                                "Which industries use your plastic granules?",

                                            answer:
                                                "Depending on the material grade, our plastic granules are suitable for automotive components, electrical accessories, household products, packaging and various industrial applications.",
                                        },
                                        {
                                            question:
                                                "Where is Devansh Polymers located?",

                                            answer:
                                                "Established in 2010, Devansh Polymers is located at F-203, Sector 5, DSIIDC Industrial Area, Bawana, Delhi – 110039, India.",
                                        },
                                        {
                                            question:
                                                "How can I request a product quotation?",

                                            answer:
                                                "Contact our team with your required material, grade, colour and quantity to receive product information, availability and pricing details.",
                                        },
                                    ].map((item, index) => (

                                        <details
                                            className="dp-sf-faq-item"
                                            key={item.question}
                                            name="dp-sustainability-faq"
                                            open={index === 0}
                                        >

                                            <summary className="dp-sf-question">

                                                <span>{item.question}</span>

                                                <div className="dp-sf-faq-icon">

                                                    <i
                                                        className="fa-solid fa-plus"
                                                        aria-hidden="true"
                                                    ></i>

                                                </div>

                                            </summary>

                                            <div className="dp-sf-answer">

                                                <p>{item.answer}</p>

                                            </div>

                                        </details>

                                    ))}

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </section>

            {/* map start */}
            <Map />
            {/* map end */}





        </>
    )
}

export default Home


// https://www.markandeypolymers.com/
// https://vanshikaplastic.com/
// https://www.nitpol.net/