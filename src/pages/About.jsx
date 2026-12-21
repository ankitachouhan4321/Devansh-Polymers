import Breadcrumb from '../components/Breadcrumb';
import CounterStrip from '../components/CounterStrip';

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";



const granules = [
  { name: "Natural Granules", color: "#dfbd85", image: "/img/about1.png" },
  { name: "Blue Granules", color: "#2455a4", image: "/img/about2.png" },
  { name: "Red Granules", color: "#ed3535", image: "/img/about3.png" },
  { name: "Black Granules", color: "#252525", image: "/img/about4.png" },
  { name: "Grey Granules", color: "#9ca3af", image: "/img/about5.png" },
  { name: "Pink Granules", color: "#dc2878", image: "/img/about6.png" },
  { name: "Orange Granules", color: "#ff842f", image: "/img/about7.png" },
  { name: "Yellow Granules", color: "#edc73e", image: "/img/about8.png" },
  { name: "Green Granules", color: "#38a653", image: "/img/about9.png" },
];



const About = () => {

  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % granules.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [active]);

  const visionMissionData = [
    {
      icon: "fa-solid fa-eye",
      title: "Our Vision",
      description:
        "To become a trusted manufacturer in the plastic granules industry by delivering consistent quality, encouraging innovation and promoting sustainable manufacturing practices."
    },
    {
      icon: "fa-solid fa-bullseye",
      title: "Our Mission",
      description:
        "To manufacture high-quality PP, ABS and HIPS plastic granules that meet diverse industrial requirements while ensuring customer satisfaction and responsible resource utilisation."
    }
  ];

  const manufacturingData = [
    "Advanced Manufacturing Infrastructure",
    "Efficient Production Processes",
    "Consistent Quality Control",
    "Skilled & Experienced Workforce",
    "Responsible Resource Utilisation",
    "Reliable Production & Supply"
  ];

  return (
    <>
    
      <Breadcrumb title="About Us"/>

      <section className="dp-about">
        <div className="container">
          <div className="row align-items-center">

            <span className="sub-heading text-center " data-aos="fade-up" >

              About Devansh Polymers
            </span>

            <h2 className="heading text-center" data-aos="fade-up" >
              Shaping the Future of Polymers
            </h2>

            <p className="text-center" data-aos="fade-up" >
              Delhi, India – Manufacturer and supplier
            </p>

            <br />
            {/* Left Side */}
            <div className="col-lg-6">
              <div className="dp-granule-visual">

                <div className="dp-granule-orbit">

                  {granules.map((item, index) => (
                    <button
                      key={index}
                      type="button"
                      aria-label={`Show ${item.name}`}
                      aria-pressed={active === index}
                      className={`dp-colour-dot ${active === index ? "active" : ""
                        }`}
                      style={{
                        "--angle": `${(360 / granules.length) * index}deg`,
                        "--dot-color": item.color,
                      }}
                      onClick={() => setActive(index)}
                    />
                  ))}

                  {/* Falling Granules */}
                  <div
                    className="dp-falling-granules"
                    aria-hidden="true"
                    style={{
                      "--granule-color": granules[active].color,
                    }}
                  >
                    {Array.from({ length: 16 }, (_, index) => (
                      <span
                        key={index}
                        style={{
                          "--delay": `${index * 0.15}s`,
                          "--position": `${(index * 17) % 65 - 32}px`,
                          "--rotation": `${index * 35}deg`,
                        }}
                      />
                    ))}
                  </div>

                  {/* Product Image */}
                  <div className="dp-granule-product">
                    <img
                      key={active}
                      src={granules[active].image}
                      alt={granules[active].name}
                    />
                  </div>

                </div>

                {/* Product Navigation */}
                <div className="dp-granule-info">
                  <div>
                    <span className="dp-now-showing">
                      EXPLORE OUR MATERIALS
                    </span>

                    <h4 aria-live="polite">
                      {granules[active].name}
                    </h4>
                  </div>

                  <div className="dp-granule-controls">
                    <button
                      type="button"
                      aria-label="Previous granules"
                      onClick={() =>
                        setActive(
                          (active - 1 + granules.length) %
                          granules.length
                        )
                      }
                    >
                      ←
                    </button>

                    <button
                      type="button"
                      aria-label="Next granules"
                      onClick={() =>
                        setActive(
                          (active + 1) % granules.length
                        )
                      }
                    >
                      →
                    </button>
                  </div>
                </div>

              </div>
            </div>

            {/* Right Side */}
            <div className="col-lg-6">

              <div className="dp-about-content">

                <p data-aos="fade-left" data-aos-delay="100">
                  Established in 2010, <strong>Devansh Polymers</strong> is a
                  trusted manufacturer and supplier of <strong>PP, ABS and HIPS
                    plastic granules</strong> based in Bawana, Delhi, India.
                  We specialize in manufacturing Black PP Granules, Black CP
                  Granules and Black ABS Granules, along with a wide range of
                  black and coloured plastic granules to meet diverse
                  industrial and manufacturing requirements.
                </p>

                <p data-aos="fade-left" data-aos-delay="300">
                  Equipped with robust manufacturing infrastructure, skilled
                  professionals and an extensive supply network, we are
                  committed to delivering high-quality plastic granules with
                  consistent quality and reliable performance. Our expertise
                  in PP, ABS and HIPS granules enables us to cater to the
                  specific requirements of plastic product manufacturers
                  across various industries.
                </p>

                <p data-aos="fade-left" data-aos-delay="500">
                  With over 15 years of industry experience, Devansh Polymers
                  has built a strong reputation for quality, reliability and
                  customer satisfaction. Our customer-centric policies,
                  competitive pricing and commitment to manufacturing
                  excellence make us a trusted business partner for black
                  and coloured plastic granules across India.
                </p>

                <div className="dp-about-buttons">

                  <Link to="/contact" className="main-btn">
                    Contact Us <i className="fa-solid fa-arrow-right"></i>
                  </Link>

                  <Link to="/#products-sec" className="sec-btn">
                    Explore Products <i className="fa-solid fa-arrow-right"></i>
                  </Link>

                </div>

              </div>

            </div>

          </div>
        </div>

        {/* certified start */}

        {/* Certification Section Start */}

        <div className="container dp-certified-section pt-lg-5 pt-3 mt-lg-5 mt-3">

          <div className="inner-heading text-center" data-aos="fade-up">
            Our Commitment to Quality & Sustainability
          </div>

          <p className="text-center dp-certified-description" data-aos="fade-up">
            At Devansh Polymers, we are committed to manufacturing and
            supplying high-quality PP, ABS and HIPS plastic granules in
            black and a variety of colours. With a strong focus on consistent
            quality, responsible material utilization and efficient manufacturing
            practices, we deliver reliable polymer solutions that meet diverse
            industrial requirements. Our commitment to customer satisfaction
            and responsible manufacturing drives us towards a more
            sustainable future.
          </p>

          <div className="row d-flex justify-content-center g-2">

            {[
              "/img/cert-1.jpg",
              "/img/cert-2.jpg",
              "/img/cert-3.jpg",
            ].map((image, index) => (

              <div className="col-lg-3 col-4" key={index}>

                <div className="dp-certified-card">

                  <div className="dp-certified-image" data-aos="fade-up" >

                    <img
                      src={image}
                      alt={`Devansh Polymers Certificate ${index + 1}`}
                      className="img-fluid"
                      loading="lazy"
                    />

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

        {/* Certification Section End */}

        {/* Certified End */}

      </section>

      {/* CounterStrip start */}

      <CounterStrip/>

      {/* CounterStrip end */}

   
      {/* Vision Mission Start */}
      <section className="vision-mission-section">
        <div className="container">

          <div className="vision-mission-heading">
            <h2 className="heading">Our Vision & Mission</h2>
            <p>
              Committed to quality, responsible manufacturing
              and a sustainable future for the plastic industry.
            </p>
          </div>

          <div className="row g-4">
            {visionMissionData.map((item, index) => (
              <div className="col-lg-6 col-md-6" key={index}>

                <div className="vision-mission-card">

                  <div className="vision-mission-icon">
                    <i
                      className={item.icon}
                      aria-hidden="true"
                    ></i>
                  </div>

                  <h3 className='inner-heading'>{item.title}</h3>

                  <p>{item.description}</p>

                </div>

              </div>
            ))}
          </div>

        </div>

        <div class="container pt-5">
          <div className="manufacturing-content">

            <h2 className="inner-heading">
              Our Manufacturing & Infrastructure
            </h2>

            <p>
              At Devansh Polymers, our manufacturing infrastructure
              is designed to deliver high-quality plastic granules
              with consistency and efficiency. Equipped with suitable
              machinery and supported by an experienced team, we
              manufacture PP, ABS and HIPS plastic granules in black
              and various colours to meet diverse industrial
              requirements.
            </p>

            <p>
              Our streamlined manufacturing process focuses on
              careful raw material selection, efficient processing
              and quality control at every stage. We continuously
              work towards improving production efficiency,
              maintaining consistent product quality and ensuring
              reliable supply to our customers.
            </p>

            <p>
              With a strong focus on responsible manufacturing
              and efficient resource utilisation, we aim to
              contribute to a more sustainable plastic industry
              while building long-term relationships with our
              customers.
            </p>

            <ul className="manufacturing-list">
              {manufacturingData.map((item, index) => (
                <li key={index}>
                  <i
                    className="fa-solid fa-circle-check"
                    aria-hidden="true"
                  ></i>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

          </div>

        </div>
      </section>
      {/* Vision Mission End */}
    



    </>
  )
}

export default About
