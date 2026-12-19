import React from 'react'
import Aboutcon from '../components/Aboutcon';
import Breadcrumb from '../components/Breadcrumb';
import CounterStrip from '../components/CounterStrip';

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


const About = () => {
  return (
    <>
    
      <Breadcrumb title="About Us"/>
      <Aboutcon />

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
