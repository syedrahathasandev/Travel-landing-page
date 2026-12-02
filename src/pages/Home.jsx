import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Home() {
  const [searchText, setSearchText] = useState("");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const navigate = useNavigate();

  function handleSearch(e) {
    e.preventDefault();
    if (searchText.trim() !== "") {
      navigate("/travel?search=" + encodeURIComponent(searchText.trim()));
    } else {
      navigate("/travel");
    }
  }

  function handleSubscribe(e) {
    e.preventDefault();
    if (email.trim() !== "") {
      setSubscribed(true);
      setEmail("");
    }
  }

  const packages = [
    {
      name: "STARTER",
      price: "$9",
      features: [
        { text: "International Air Ticket.", enabled: true },
        { text: "Daily Continental Breakfast.", enabled: true },
        { text: "Lunch And Dinner", enabled: true },
        { text: "City Tour with Guide", enabled: true },
        { text: "09 Nights Hotel", enabled: false },
        { text: "Desert Safari & BBQ Dinner", enabled: false },
      ],
    },
    {
      name: "STANDARD",
      price: "$199",
      features: [
        { text: "International Air Ticket.", enabled: true },
        { text: "Daily Continental Breakfast.", enabled: true },
        { text: "Lunch And Dinner", enabled: true },
        { text: "City Tour with Guide", enabled: true },
        { text: "09 Nights Hotel", enabled: true },
        { text: "Desert Safari & BBQ Dinner", enabled: false },
      ],
    },
    {
      name: "PREMIUM",
      price: "$499",
      features: [
        { text: "International Air Ticket.", enabled: true },
        { text: "Daily Continental Breakfast.", enabled: true },
        { text: "Lunch And Dinner", enabled: true },
        { text: "City Tour with Guide", enabled: true },
        { text: "09 Nights Hotel", enabled: true },
        { text: "Desert Safari & BBQ Dinner", enabled: true },
      ],
    },
  ];

  const reviews = [
    {
      name: "Victoria Wotton",
      role: "Traveler, Guide",
      image: "/CSS/SVG/Review pic/victoria.svg",
      text: "The trip planning was effortless and every hotel matched what was promised. I would gladly book again.",
    },
    {
      name: "Sonia Mareladova",
      role: "Solo Explorer",
      image: "/CSS/SVG/Review pic/sonia mareladova.svg",
      text: "Amazing support from start to finish. Our city tour guide knew every hidden spot in town.",
    },
    {
      name: "Hindley Carter",
      role: "Photographer",
      image: "/CSS/SVG/Review pic/Hindley.svg",
      text: "Great packages for the price! Everything from airport pickup to breakfast was smooth and punctual.",
    },
    {
      name: "Catherine Brooks",
      role: "Adventure Blogger",
      image: "/CSS/SVG/Review pic/catherine.svg",
      text: "We loved the coastal routes and local recommendations. Truly memorable family vacation.",
    },
    {
      name: "Isabella Rossi",
      role: "Traveler, Guide",
      image: "/CSS/SVG/Review pic/lsabella.svg",
      text: "Super friendly team and crystal clear itinerary. Made my first international trip stress-free.",
    },
    {
      name: "Jennifer Adams",
      role: "Weekend Traveler",
      image: "/CSS/SVG/Review pic/jennifer.svg",
      text: "Quick booking, friendly customer service, and unforgettable sunset views at every stop.",
    },
  ];

  return (
    <>
      {/* ====================== Banner Start Here ====================== */}
      <section id="banner">
        <div className="container">
          <div className="banner_wrapper">
            <h1>
              CHOOSE <br />
              THE PERFECT DESTINATIONS.
            </h1>
            <p className="peragraph">
              Discover breathtaking places, curated tour packages, and
              comfortable accommodations designed for unforgettable journeys
              around the world.
            </p>
            <form onSubmit={handleSearch}>
              <div className="form_inner">
                <div className="banner_search">
                  <input
                    type="text"
                    placeholder="Enter Your Location"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                  />
                  <i className="fa-solid fa-magnifying-glass"></i>
                </div>
                <button type="submit" className="map_circle" title="Search">
                  <img src="/CSS/SVG/map.svg" alt="map" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
      {/* ====================== Banner End Here ====================== */}

      {/* ====================== Destination Start Here ====================== */}
      <section id="Destination">
        <div className="container">
          <div className="destination_wrapper">
            <div className="destination_content">
              <h4 className="sec_subtitle">FEATURED DESTINATION</h4>
              <h2 className="sec_title">
                CHOOSE <br />
                THE PERFECT ACCOMMODATION.
              </h2>
              <p className="peragraph">
                Handpicked stays near iconic landmarks, scenic beaches, and
                vibrant city centers so you always feel right at home wherever
                you travel.
              </p>
            </div>
            <div className="destination_video">
              <img src="/CSS/SVG/destination.svg" alt="destination" />
              <Link to="/travel" className="destination_video_icon">
                <i className="fa-solid fa-play"></i>
              </Link>
            </div>
          </div>

          <div className="book_now">
            <div className="location_price">
              <div className="location">
                <h4>TRAVEL LOCATION</h4>
                <div className="star_wrapper">
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star"></i>
                </div>
              </div>
              <div className="price">
                <p className="peragraph">Tour Price</p>
                <span>$125.99</span>
              </div>
            </div>
            <Link className="book_now_btn" to="/travel">
              BOOK NOW
            </Link>
          </div>
        </div>
      </section>
      {/* ====================== Destination End Here ====================== */}

      {/* ====================== Package Start Here ====================== */}
      <section id="package">
        <div className="container">
          <div className="package_title">
            <h2 className="sec_title">Special Package</h2>
            <p className="peragraph">
              Pick a plan that fits your travel style—from quick weekend
              getaways to full guided luxury experiences.
            </p>
            <div className="all-package">
              {packages.map((pkg) => (
                <div className="package_wrapper" key={pkg.name}>
                  <div className="package_item">
                    <div className="package_item_inner">
                      <h3 className="sec_title">{pkg.name}</h3>
                      <h3 className="sec_title price">{pkg.price}</h3>
                      <h5>Per Month</h5>
                      <ul>
                        {pkg.features.map((item, idx) => (
                          <li key={idx}>
                            <i
                              className={`fa-solid fa-circle-check icon ${
                                item.enabled ? "" : "disable"
                              }`}
                            ></i>
                            <span>{item.text}</span>
                          </li>
                        ))}
                      </ul>
                      <Link to="/travel" className="package_btn">
                        get started
                      </Link>
                    </div>
                    <p className="trial">4 Days Trial Available</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* ====================== Package End Here ====================== */}

      {/* ====================== Destination2 Start Here ====================== */}
      <section id="destination2">
        <div className="container">
          <div className="destination2_wrapper">
            <div className="destination2_img">
              <img src="/CSS/SVG/destinstion2.svg" alt="featured" />
            </div>
            <div className="destination2_detalis">
              <h4 className="sec_subtitle">FEATURED DESTINATION</h4>
              <h2 className="sec_title">
                TAKE ONLY <br /> MEMORIES, LEAVE <br />
                ONLY FOOTPRINTS.
              </h2>
              <p className="peragraph">
                Explore nature responsibly with eco-friendly tours, local
                guides, and authentic cultural experiences in every corner of
                the globe.
              </p>
            </div>
          </div>
        </div>
        <div className="destination2shape">
          <img src="/CSS/SVG/shape.svg" alt="shape" />
        </div>
      </section>
      {/* ====================== Destination2 End Here ====================== */}

      {/* ====================== Gallery Start Here ====================== */}
      <section id="gallary">
        <div className="container">
          <div className="gal_title">
            <h2 className="sec_title">Most Destinations</h2>
            <p className="peragraph">
              Browse our travelers&apos; favorite spots across mountains,
              coasts, and vibrant cities.
            </p>
          </div>

          <div className="gallary-wrapper">
            <div className="gallary-item">
              <div className="big">
                <img src="/images/one.jpg" alt="North America" />
                <div className="text-wrapper">
                  <h2>North America</h2>
                  <h4>Nice Place.</h4>
                </div>
              </div>
              <div className="small">
                <img src="/images/two.jpg" alt="Coastal View" />
                <div className="text-wrapper">
                  <h2>Coastal Bay</h2>
                  <h4>Scenic Tour.</h4>
                </div>
              </div>
            </div>

            <div className="gallary-item">
              <div className="small">
                <img src="/images/three.jpg" alt="Mountain Peak" />
                <div className="text-wrapper">
                  <h2>Alpine Ridge</h2>
                  <h4>Adventure Spot.</h4>
                </div>
              </div>
              <div className="big">
                <img src="/images/four.jpg" alt="Historic City" />
                <div className="text-wrapper">
                  <h2>Old Town</h2>
                  <h4>Cultural Walk.</h4>
                </div>
              </div>
            </div>

            <div className="gallary-item">
              <div className="big">
                <img src="/images/five.jpg" alt="Sunset Beach" />
                <div className="text-wrapper">
                  <h2>Sunset Cove</h2>
                  <h4>Beach Escape.</h4>
                </div>
              </div>
              <div className="small">
                <img src="/images/six.jpg" alt="Green Valley" />
                <div className="text-wrapper">
                  <h2>Green Valley</h2>
                  <h4>Nature Trail.</h4>
                </div>
              </div>
            </div>

            <div className="gallary-item">
              <div className="small">
                <img src="/images/seven.jpg" alt="Island Retreat" />
                <div className="text-wrapper">
                  <h2>Blue Lagoon</h2>
                  <h4>Island Hop.</h4>
                </div>
              </div>
              <div className="big">
                <img src="/images/eight.jpg" alt="Skyline View" />
                <div className="text-wrapper">
                  <h2>Metro Lights</h2>
                  <h4>City Break.</h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* ====================== Gallery End Here ====================== */}

      {/* ====================== Counter Start Here ====================== */}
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
      {/* ====================== Counter End Here ====================== */}

      {/* ====================== Newsletter Start Here ====================== */}
      <section id="newletter">
        <div className="container">
          <div className="newsletter_gal">
            <div className="newsletter_gal_item">
              <img src="/CSS/SVG/newsletter1.svg" alt="newsletter 1" />
            </div>
            <div className="newsletter_gal_item">
              <img src="/CSS/SVG/newsletter2.svg" alt="newsletter 2" />
            </div>
          </div>
          <div className="newsletter_box">
            <div className="newsletter_box_img">
              <img src="/CSS/SVG/trainnews.svg" alt="train travel" />
            </div>
            <div className="newsletter_box_form">
              <h4 className="sec_subtitle">SUBSCRIBE FOR OFFERS</h4>
              <h2 className="sec_title">
                TO GET ALL NEWS <br />
                SUBSCRIBE OUR
                <br />
                NEWSLETTER
              </h2>
              <form className="newsletter_form" onSubmit={handleSubscribe}>
                <div className="form_group">
                  <input
                    type="email"
                    placeholder="Enter Your Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <i className="fa-regular fa-envelope"></i>
                </div>
                <button type="submit">Let&apos;s Go</button>
              </form>
              {subscribed && (
                <p className="newsletter_success">
                  Thanks for subscribing! We will send travel deals to your inbox.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
      {/* ====================== Newsletter End Here ====================== */}

      {/* ====================== Brand Start Here ====================== */}
      <section id="brand">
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
      {/* ====================== Brand End Here ====================== */}

      {/* ====================== Review Start Here ====================== */}
      <section id="review">
        <div className="review_shape">
          <img src="/CSS/SVG/Review pic/packageshape.svg" alt="shape" />
        </div>
        <div className="container review_container">
          <div className="review_heading">
            <h2 className="sec_title">CUSTOMER WORDS</h2>
            <p className="peragraph">
              Hear directly from travelers who explored new horizons with our
              guided packages and custom trips.
            </p>
          </div>
          <div className="review_wrapper">
            {reviews.map((review, index) => (
              <div className="review_item" key={index}>
                <div className="review_img">
                  <img src={review.image} alt={review.name} />
                </div>
                <div className="review_details">
                  <h4>{review.name}</h4>
                  <h5>{review.role}</h5>
                  <div className="review_rating">
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                  </div>
                  <p className="peragraph">{review.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* ====================== Review End Here ====================== */}

      {/* ====================== Message Us Start Here ====================== */}
      <section id="msg">
        <div className="container">
          <div className="msg_mainbox">
            <div className="msg_wrapper">
              <h2>How can we help?</h2>
              <p className="peragraph">
                Our service team is available every day 24/7 Free diagnostics
                for all types of work.
              </p>
              <div className="msg_btn">
                <Link to="/contact">Message Us!</Link>
              </div>
            </div>
            <img className="msg_image" src="/images/shape.png" alt="shape" />
          </div>
        </div>
      </section>
      {/* ====================== Message Us End Here ====================== */}
    </>
  );
}

export default Home;
