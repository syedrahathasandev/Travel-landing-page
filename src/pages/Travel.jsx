import { useState } from "react";
import { useSearchParams } from "react-router-dom";

function Travel() {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get("search") || "";

  const [selectedRegion, setSelectedRegion] = useState("All");
  const [search, setSearch] = useState(initialQuery);
  const [bookedTrip, setBookedTrip] = useState("");

  const destinations = [
    {
      id: 1,
      title: "North America Explorer",
      region: "North America",
      days: "7 Days",
      price: "$499",
      image: "/images/one.jpg",
      description:
        "Discover national parks, vibrant skylines, and scenic road trips across North America.",
    },
    {
      id: 2,
      title: "Coastal Bay Retreat",
      region: "Beach",
      days: "5 Days",
      price: "$320",
      image: "/images/two.jpg",
      description:
        "Relax beside crystal-clear waters with daily continental breakfast and sunset boat rides.",
    },
    {
      id: 3,
      title: "Alpine Ridge Adventure",
      region: "Europe",
      days: "6 Days",
      price: "$450",
      image: "/images/three.jpg",
      description:
        "Breathe in fresh mountain air with guided hiking trails and cozy cabin stays.",
    },
    {
      id: 4,
      title: "Old Town Heritage Walk",
      region: "Europe",
      days: "4 Days",
      price: "$275",
      image: "/images/four.jpg",
      description:
        "Walk through historic cobbled streets, local cafes, and iconic museums with an expert guide.",
    },
    {
      id: 5,
      title: "Sunset Cove Escape",
      region: "Beach",
      days: "5 Days",
      price: "$380",
      image: "/images/five.jpg",
      description:
        "Unwind on golden beaches with evening BBQ dinners and snorkeling excursions.",
    },
    {
      id: 6,
      title: "Green Valley Nature Tour",
      region: "Asia",
      days: "8 Days",
      price: "$540",
      image: "/images/six.jpg",
      description:
        "Immerse yourself in lush green hills, waterfalls, and peaceful countryside villages.",
    },
    {
      id: 7,
      title: "Blue Lagoon Island Hop",
      region: "Asia",
      days: "6 Days",
      price: "$410",
      image: "/images/seven.jpg",
      description:
        "Island hopping tour with beachfront hotel rooms and guided lagoon kayaking.",
    },
    {
      id: 8,
      title: "Metro Lights City Break",
      region: "North America",
      days: "3 Days",
      price: "$220",
      image: "/images/eight.jpg",
      description:
        "Fast-paced weekend city escape with skyline views, shopping districts, and food tours.",
    },
  ];

  const regions = ["All", "North America", "Europe", "Asia", "Beach"];

  // Filter destinations based on selected region and search input
  const filteredDestinations = destinations.filter((item) => {
    const matchesRegion =
      selectedRegion === "All" || item.region === selectedRegion;
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.region.toLowerCase().includes(search.toLowerCase());
    return matchesRegion && matchesSearch;
  });

  return (
    <>
      <section className="page_banner">
        <div className="container">
          <h1>Explore Destinations</h1>
          <p className="peragraph">
            Browse our top travel destinations, filter by region, and book your
            next dream vacation in minutes.
          </p>
        </div>
      </section>

      <section className="page_section">
        <div className="container">
          {bookedTrip !== "" && (
            <div className="notice_banner">
              <span>
                Booking request received for &quot;{bookedTrip}&quot;! Our team
                will contact you shortly.
              </span>
              <button
                className="small_btn"
                onClick={() => setBookedTrip("")}
              >
                Close
              </button>
            </div>
          )}

          <div className="filter_bar">
            <div className="filter_buttons">
              {regions.map((region) => (
                <button
                  key={region}
                  className={`filter_btn ${
                    selectedRegion === region ? "active" : ""
                  }`}
                  onClick={() => setSelectedRegion(region)}
                >
                  {region}
                </button>
              ))}
            </div>

            <div className="search_input_box">
              <i className="fa-solid fa-magnifying-glass"></i>
              <input
                type="text"
                placeholder="Search destination..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {filteredDestinations.length === 0 ? (
            <p style={{ textAlign: "center", fontSize: "20px", color: "#036E8A" }}>
              No destinations found matching &quot;{search}&quot;.
            </p>
          ) : (
            <div className="card_grid">
              {filteredDestinations.map((place) => (
                <div className="travel_card" key={place.id}>
                  <div className="travel_card_img">
                    <img src={place.image} alt={place.title} />
                    <span className="travel_badge">{place.region}</span>
                  </div>
                  <div className="travel_card_body">
                    <h3>{place.title}</h3>
                    <p>{place.description}</p>
                    <div className="travel_card_footer">
                      <div>
                        <span className="travel_price">{place.price}</span>
                        <span style={{ fontSize: "13px", color: "#707070", marginLeft: "6px" }}>
                          / {place.days}
                        </span>
                      </div>
                      <button
                        className="small_btn"
                        onClick={() => setBookedTrip(place.title)}
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default Travel;
