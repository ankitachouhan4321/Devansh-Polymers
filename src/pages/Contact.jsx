import { React, useState } from 'react'
import Map from '../components/Map';
import Breadcrumb from '../components/Breadcrumb';


const CONTACT_EMAIL =
  import.meta.env.VITE_CONTACT_EMAIL ||
  "devanshpolymers@gmail.com";

const CONTACT_PHONE =
  import.meta.env.VITE_CONTACT_PHONE ||
  "+91 87002 89631";

const CONTACT_PHONE2 =
  import.meta.env.VITE_CONTACT_PHONE2 ||
  "+91 98180 84447";

const CONTACT_PHONE3 =
  import.meta.env.VITE_CONTACT_PHONE3 ||
  "+91 70657 78117";


const CONTACT_PHONE4 =
  import.meta.env.VITE_CONTACT_PHONE4 ||
  "+91 77019 30926";


const CONTACT_ADDRESS =
  import.meta.env.VITE_CONTACT_ADDRESS ||
  "F-203, Sector 5, DSIIDC Industrial Area, Bawana, Delhi – 110039, India.";

const initialForm = {
  name: "",
  location: "",
  email: "",
  phone: "",
  message: "",
  website: "",
};


const Contact = () => {

  const [formData, setFormData] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting || formData.website.trim()) return;

    if (!CONTACT_EMAIL) {
      setStatus({
        type: "danger",
        message: "Contact form is not configured yet.",
      });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    const data = new FormData();

    data.append(
      "_subject",
      "Sunpack Industries - New Website Enquiry"
    );

    data.append("_template", "table");
    data.append("_captcha", "false");
    data.append("_honey", formData.website);

    data.append("Name", formData.name.trim());

    data.append("Location", formData.location.trim());

    data.append("email", formData.email.trim());
    data.append("Phone", formData.phone.trim());
    data.append("Message", formData.message.trim());

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${CONTACT_EMAIL}`,
        {
          method: "POST",
          body: data,
          headers: {
            Accept: "application/json",
          },
        }
      );

      const result = await response.json();

      if (
        !response.ok ||
        (result.success !== "true" &&
          result.success !== true)
      ) {
        throw new Error(
          result.message || "Form submission failed."
        );
      }

      setStatus({
        type: "success",
        message:
          "Thank you for contacting Sunpack Industries. Our team will review your enquiry and get in touch with you shortly.",
      });

      setFormData(initialForm);
    } catch (error) {
      console.error("Contact form error:", error);

      setStatus({
        type: "danger",
        message:
          "Unable to submit your enquiry. Please try again or contact us directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };


  return (
    <>

      <Breadcrumb title="Contact Us" />

      {/* Contact Section */}
      <section className="sp-contact-section">

        <div className="container">

          <div className="row g-4 g-lg-5">

            {/* LEFT SIDE - CONTACT INFORMATION */}

            <div className="col-lg-4">

              <div className="sp-contact-info">

                <h2 className="inner-heading">
                  Contact Information
                </h2>

                <p className="sp-contact-description">
                  Connect with Devansh Polymers for quality
                  plastic granules, bulk orders and product
                  enquiries.
                </p>

                {/* Phone */}

                <div className="sp-contact-detail">

                  <div className="sp-contact-icon">

                    <i
                      className="fa-solid fa-phone"
                      aria-hidden="true"
                    ></i>

                  </div>

                  <div>

                    <h5>Call Us</h5>

                    <p>
                      {CONTACT_PHONE && (
                        <a href={`tel:${CONTACT_PHONE}`}>
                          {CONTACT_PHONE}
                        </a>
                      )}

                      {CONTACT_PHONE && CONTACT_PHONE2 && <br />}

                      {CONTACT_PHONE2 && (
                        <a href={`tel:${CONTACT_PHONE2}`}>
                          {CONTACT_PHONE2}
                        </a>
                      )}

                      {CONTACT_PHONE && CONTACT_PHONE3 && <br />}

                      {CONTACT_PHONE3 && (
                        <a href={`tel:${CONTACT_PHONE3}`}>
                          {CONTACT_PHONE3}
                        </a>
                      )}

                      {CONTACT_PHONE && CONTACT_PHONE4 && <br />}

                      {CONTACT_PHONE4 && (
                        <a href={`tel:${CONTACT_PHONE4}`}>
                          {CONTACT_PHONE4}
                        </a>
                      )}
                    </p>

                  </div>

                </div>

                {/* Email */}

                <div className="sp-contact-detail">

                  <div className="sp-contact-icon">

                    <i
                      className="fa-solid fa-envelope"
                      aria-hidden="true"
                    ></i>

                  </div>

                  <div>

                    <h5>Email Address</h5>

                    <p>
                      {CONTACT_EMAIL && (
                        <a href={`mailto:${CONTACT_EMAIL}`}>
                          {CONTACT_EMAIL}
                        </a>
                      )}
                    </p>

                  </div>

                </div>

                {/* Office Address */}

                <div className="sp-contact-detail">

                  <div className="sp-contact-icon">

                    <i
                      className="fa-solid fa-location-dot"
                      aria-hidden="true"
                    ></i>

                  </div>

                  <div>

                    <h5>Our Office</h5>

                    <p>{CONTACT_ADDRESS}</p>

                  </div>

                </div>

                {/* Google Maps Direction Button */}

                <div className="sp-contact-info-bottom">

                  <a
                    href="https://maps.app.goo.gl/KiRsbECdTQLrXc3BA"
                    target="_blank"
                    rel="noopener noreferrer"
                  >

                    <i
                      className="fa-solid fa-location-arrow"
                      aria-hidden="true"
                    ></i>

                    Get Directions

                  </a>

                </div>

              </div>

            </div>

            {/* RIGHT SIDE - CONTACT FORM */}

            <div className="col-lg-8">

              <div className="sp-contact-form-wrapper">

                <div className="section-heading">

                  <div className="sub-heading">
                    Let's Work Together
                  </div>

                  <h2 className="inner-heading">
                    Send Us Your Enquiry
                  </h2>

                </div>

                <p className="sp-contact-description">
                  Looking for quality PP, ABS or HIPS plastic
                  granules? Share your material requirements with
                  us, and our team will assist you with suitable
                  polymer solutions and quotations.
                </p>

                <form onSubmit={handleSubmit}>

                  {/* Honeypot Spam Protection */}

                  <input
                    type="text"
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                    style={{ display: "none" }}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />

                  <div className="row g-4">

                    {/* Name */}

                    <div className="col-md-6">

                      <input
                        type="text"
                        name="name"
                        className="sp-contact-input"
                        placeholder="Your Name *"
                        aria-label="Your Name"
                        value={formData.name}
                        onChange={handleChange}
                        maxLength={100}
                        autoComplete="name"
                        required
                      />

                    </div>

                    {/* City / Location */}

                    <div className="col-md-6">

                      <input
                        type="text"
                        name="location"
                        className="sp-contact-input"
                        placeholder="City / Location *"
                        aria-label="City or Location"
                        value={formData.location}
                        onChange={handleChange}
                        maxLength={150}
                        autoComplete="address-level2"
                        required
                      />

                    </div>

                    {/* Email Address */}

                    <div className="col-md-6">

                      <input
                        type="email"
                        name="email"
                        className="sp-contact-input"
                        placeholder="Email Address *"
                        aria-label="Email Address"
                        value={formData.email}
                        onChange={handleChange}
                        autoComplete="email"
                        required
                      />

                    </div>

                    {/* Phone Number */}

                    <div className="col-md-6">

                      <input
                        type="tel"
                        name="phone"
                        className="sp-contact-input"
                        placeholder="Phone Number *"
                        aria-label="Phone Number"
                        value={formData.phone}
                        onChange={handleChange}
                        minLength={7}
                        maxLength={20}
                        autoComplete="tel"
                        required
                      />

                    </div>

                    {/* Product Requirements */}

                    <div className="col-12">

                      <textarea
                        name="message"
                        className="sp-contact-textarea"
                        placeholder="Tell us about your required plastic granules, grade, colour and quantity *"
                        aria-label="Your Plastic Granule Requirements"
                        value={formData.message}
                        onChange={handleChange}
                        rows={6}
                        maxLength={3000}
                        required
                      ></textarea>

                    </div>

                    {/* Form Status Message */}

                    {status.message && (

                      <div className="col-12">

                        <div
                          className={`alert alert-${status.type} mb-0`}
                          role="alert"
                        >
                          {status.message}
                        </div>

                      </div>

                    )}

                    {/* Submit Button */}

                    <div className="col-12">

                      <button
                        type="submit"
                        className="main-btn dark"
                        disabled={isSubmitting}
                      >

                        {isSubmitting ? (
                          <>
                            <i
                              className="fa-solid fa-spinner fa-spin me-2"
                              aria-hidden="true"
                            ></i>

                            Sending...
                          </>
                        ) : (
                          <>
                            Submit Enquiry

                            <i
                              className="fa-solid fa-arrow-right ms-2"
                              aria-hidden="true"
                            ></i>
                          </>
                        )}

                      </button>

                    </div>

                  </div>

                </form>

              </div>

            </div>

          </div>

        </div>

      </section>

      <Map />



    </>
  )
}

export default Contact
