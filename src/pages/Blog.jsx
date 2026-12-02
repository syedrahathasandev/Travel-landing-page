import { useState } from "react";

function Blog() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [openPostId, setOpenPostId] = useState(null);

  const posts = [
    {
      id: 1,
      title: "10 Essential Packing Tips for Long Flights",
      category: "Tips",
      date: "May 12, 2026",
      author: "Victoria Wotton",
      image: "/images/one.jpg",
      summary:
        "Learn how to pack light, stay organized, and travel comfortably without paying extra baggage fees.",
      fullText:
        "Start by rolling your clothes instead of folding them to save space. Keep chargers, passport, and a light jacket inside a small carry-on pouch. Always bring an empty reusable water bottle to refill after airport security.",
    },
    {
      id: 2,
      title: "Hidden Coastal Towns You Need to Visit",
      category: "Destinations",
      date: "April 28, 2026",
      author: "Catherine Brooks",
      image: "/images/two.jpg",
      summary:
        "Skip the crowded tourist beaches and discover peaceful seaside villages with fresh local food.",
      fullText:
        "Small coastal towns offer quiet sunrises, family-owned seafood spots, and friendly local guides. Visiting during shoulder seasons like May or September gives you pleasant weather and lower hotel prices.",
    },
    {
      id: 3,
      title: "Beginner Guide to Solo Mountain Hiking",
      category: "Guides",
      date: "April 10, 2026",
      author: "Hindley Carter",
      image: "/images/three.jpg",
      summary:
        "Everything first-time hikers should check before heading up alpine trails safely.",
      fullText:
        "Always check the trail weather forecast the morning of your hike and share your route with a friend. Wear broken-in hiking boots, pack extra snacks, and start early so you return well before sunset.",
    },
    {
      id: 4,
      title: "How to Plan a Budget Weekend City Break",
      category: "Tips",
      date: "March 22, 2026",
      author: "Sonia Mareladova",
      image: "/images/four.jpg",
      summary:
        "Make the most of 48 hours in a new city while keeping hotel and dining costs affordable.",
      fullText:
        "Book accommodations slightly outside the main square near a metro or tram station. Look for free walking tours on your first morning to get oriented and ask guides where locals eat lunch.",
    },
    {
      id: 5,
      title: "Best Sunset Beaches Around the Islands",
      category: "Destinations",
      date: "March 05, 2026",
      author: "Isabella Rossi",
      image: "/images/five.jpg",
      summary:
        "Our favorite golden-hour beaches with calm waves, clear water, and scenic cliff viewpoints.",
      fullText:
        "Arrive at the shore at least 45 minutes before sunset to find a quiet spot. Many island coves also offer evening boat tours where you can watch the sky turn orange right from the water.",
    },
    {
      id: 6,
      title: "Eco-Friendly Travel: Leave Only Footprints",
      category: "Guides",
      date: "February 18, 2026",
      author: "Jennifer Adams",
      image: "/images/six.jpg",
      summary:
        "Simple habits that protect nature and support local communities wherever your trip takes you.",
      fullText:
        "Choose local guesthouses, use public trains when available, and avoid single-use plastics. Supporting local artisans and guides keeps tourism sustainable for future travelers.",
    },
  ];

  const categories = ["All", "Tips", "Destinations", "Guides"];

  const filteredPosts = posts.filter(
    (post) => selectedCategory === "All" || post.category === selectedCategory
  );

  function togglePost(id) {
    if (openPostId === id) {
      setOpenPostId(null);
    } else {
      setOpenPostId(id);
    }
  }

  return (
    <>
      <section className="page_banner">
        <div className="container">
          <h1>Travel Blog</h1>
          <p className="peragraph">
            Stories, destination guides, and practical travel tips written by
            our community of explorers.
          </p>
        </div>
      </section>

      <section className="page_section">
        <div className="container">
          <div className="filter_bar">
            <div className="filter_buttons">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`filter_btn ${
                    selectedCategory === cat ? "active" : ""
                  }`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="card_grid">
            {filteredPosts.map((post) => (
              <div className="travel_card" key={post.id}>
                <div className="travel_card_img">
                  <img src={post.image} alt={post.title} />
                  <span className="travel_badge">{post.category}</span>
                </div>
                <div className="travel_card_body">
                  <div className="blog_meta">
                    <span>
                      <i className="fa-regular fa-calendar"></i> {post.date}
                    </span>
                    <span>
                      <i className="fa-regular fa-user"></i> {post.author}
                    </span>
                  </div>
                  <h3>{post.title}</h3>
                  <p>{post.summary}</p>

                  {openPostId === post.id && (
                    <div className="blog_full_text">{post.fullText}</div>
                  )}

                  <div className="travel_card_footer">
                    <button
                      className="small_btn"
                      onClick={() => togglePost(post.id)}
                    >
                      {openPostId === post.id ? "Show Less" : "Read More"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Blog;
