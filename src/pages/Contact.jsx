import { useState } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [packageType, setPackageType] = useState("Starter ($9)");
  const [message, setMessage] = useState("");
  const [submittedName, setSubmittedName] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (name.trim() === "" || email.trim() === "" || message.trim() === "") {
      return;
    }
    setSubmittedName(name);
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <>
      <section className="page_banner">
        <div className="container">
          <h1>Contact Us</h1>
          <p className="peragraph">
            Have a question about a destination or package? Send us a message
            and our 24/7 travel team will reply soon.
          </p>
        </div>
      </section>

      <section className="page_section">
        <div className="container">
          {submittedName !== "" && (
            <div className="notice_banner">
              <span>
                Thank you, {submittedName}! Your message has been sent to our
                travel team.
              </span>
              <button
                className="small_btn"
                onClick={() => setSubmittedName("")}
              >
                OK
              </button>
            </div>
          )}

          <div className="contact_wrapper">
            <div className="contact_info">
              <div className="contact_info_card">
                <div className="contact_info_icon">
                  <i className="fa-solid fa-phone"></i>
                </div>
                <div>
                  <h4>Phone Support</h4>
                  <p>+1 (800) 555-0199</p>
                </div>
              </div>

              <div className="contact_info_card">
                <div className="contact_info_icon">
                  <i className="fa-solid fa-envelope"></i>
                </div>
                <div>
                  <h4>Email Address</h4>
                  <p>support@travel-example.com</p>
                </div>
              </div>

              <div className="contact_info_card">
                <div className="contact_info_icon">
                  <i className="fa-solid fa-location-dot"></i>
                </div>
                <div>
                  <h4>Our Office</h4>
                  <p>120 Ocean Drive, Miami, FL</p>
                </div>
              </div>

              <div className="contact_info_card">
                <div className="contact_info_icon">
                  <i className="fa-solid fa-clock"></i>
                </div>
                <div>
                  <h4>Working Hours</h4>
                  <p>Available Every Day 24/7</p>
                </div>
              </div>
            </div>

            <div className="contact_form_box">
              <h2>Send a Message</h2>
              <form onSubmit={handleSubmit}>
                <div className="contact_field">
                  <label>Your Name</label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="contact_field">
                  <label>Email Address</label>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="contact_field">
                  <label>Interested Package</label>
                  <select
                    value={packageType}
                    onChange={(e) => setPackageType(e.target.value)}
                  >
                    <option value="Starter ($9)">Starter ($9)</option>
                    <option value="Standard ($199)">Standard ($199)</option>
                    <option value="Premium ($499)">Premium ($499)</option>
                    <option value="Custom Trip">Custom Trip</option>
                  </select>
                </div>

                <div className="contact_field">
                  <label>Your Message</label>
                  <textarea
                    placeholder="Tell us about your travel plans..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  ></textarea>
                </div>

                <button type="submit" className="contact_submit_btn">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
