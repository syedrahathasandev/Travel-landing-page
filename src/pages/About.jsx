import { Link } from "react-router-dom";

function About() {
  return (
    <>
      <section className="page_banner">
        <div className="container">
          <h1>About Us</h1>
          <p className="peragraph">
            Helping travelers discover memorable destinations, comfortable stays,
            and stress-free holiday packages since 2023.
          </p>
        </div>
      </section>

      <section className="page_section">
        <div className="container">
          <div className="destination_wrapper">
            <div className="destination_content">
              <h4 className="sec_subtitle">OUR STORY</h4>
              <h2 className="sec_title">
                MAKING EVERY <br />
                JOURNEY SIMPLE &amp; JOYFUL.
              </h2>
              <p className="peragraph">
                We started with a simple goal: make international and weekend
                travel easy to plan for everyone. Whether you are booking a
                starter trip or a full guided luxury tour, our team takes care
                of flights, hotels, and local guides.
              </p>
              <div style={{ marginTop: "32px" }}>
                <Link to="/travel" className="book_now_btn">
                  View Packages
                </Link>
              </div>
            </div>
            <div className="destination_video">
              <img src="/CSS/SVG/destinstion2.svg" alt="about travel" />
            </div>
          </div>

          <div className="values_grid">
            <div className="value_card">
              <i className="fa-solid fa-compass"></i>
              <h3>Curated Routes</h3>
              <p>
                Every destination is tested by our guides so you get safe,
                authentic local experiences.
              </p>
            </div>
            <div className="value_card">
              <i className="fa-solid fa-hand-holding-dollar"></i>
              <h3>Clear Pricing</h3>
              <p>
                Transparent starter, standard, and premium plans with 4 days
                trial availability and zero hidden fees.
              </p>
            </div>
            <div className="value_card">
              <i className="fa-solid fa-headset"></i>
              <h3>24/7 Support</h3>
              <p>
                Our friendly support team is ready every day to help before,
                during, and after your trip.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="counter">
        <div className="container">
          <div className="counter_wrapper">
            <div className="counter_item">
              <h3>800K</h3>
              <span>SUBSCRIBERS</span>
            </div>
            <div className="counter_item">
              <h3>2.3 M</h3>
              <span>FOLLOWERS</span>
            </div>
            <div className="counter_item">
              <h3>1.7B</h3>
              <span>LIKES</span>
            </div>
            <div className="counter_item">
              <h3>4.5*</h3>
              <span>RATING</span>
            </div>
          </div>
        </div>
      </section>

      <section id="brand" style={{ paddingTop: "90px" }}>
        <div className="container">
          <div className="brand_wrapper">
            <div className="brand_item">
              <img src="/CSS/SVG/brand/row.svg" alt="brand 1" />
            </div>
            <div className="brand_item">
              <img src="/CSS/SVG/brand/zone.svg" alt="brand 2" />
            </div>
            <div className="brand_item">
              <img src="/CSS/SVG/brand/hanger.svg" alt="brand 3" />
            </div>
            <div className="brand_item">
              <img src="/CSS/SVG/brand/creative.svg" alt="brand 4" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
