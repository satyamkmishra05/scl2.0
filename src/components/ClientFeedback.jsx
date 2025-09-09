
import React, { useRef } from "react";

const feedbacks = [
  {
    id: 1,
    name: "John Doe",
    company: "TechCorp",
    photo: "https://randomuser.me/api/portraits/men/32.jpg",
    message: "Great experience working with the team, very professional and timely delivery.",
  },
  {
    id: 2,
    name: "Emily Smith",
    company: "Designify",
    photo: "https://randomuser.me/api/portraits/women/45.jpg",
    message: "Amazing service! They understood our requirements and delivered beyond expectations.",
  },
  {
    id: 3,
    name: "Michael Johnson",
    company: "BuildWorks",
    photo: "https://randomuser.me/api/portraits/men/76.jpg",
    message: "Very satisfied with the collaboration. Will definitely recommend them.",
  },
  {
    id: 4,
    name: "Sophia Williams",
    company: "MarketGuru",
    photo: "https://randomuser.me/api/portraits/women/22.jpg",
    message: "Professional and creative team. Helped us grow our business significantly.",
  },
  {
    id: 5,
    name: "Rajesh Kumar",
    company: "Nexa Solutions",
    photo: "https://randomuser.me/api/portraits/men/88.jpg",
    message: "Delivered high quality results and excellent communication throughout the project.",
  },
];

export default function ClientFeedbacks() {
  const rowRef = useRef(null);

  const scroll = (direction) => {
    if (rowRef.current) {
      const scrollAmount = direction === "left" ? -350 : 350;
      rowRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <div className="cf-wrapper">
      <h1 className="cf-title">Client Feedbacks</h1>
      <div className="cf-controls">
        <button className="cf-btn" onClick={() => scroll("left")}>◀</button>
        <button className="cf-btn" onClick={() => scroll("right")}>▶</button>
      </div>
      <div className="cf-row" ref={rowRef}>
        {feedbacks.map((fb) => (
          <div key={fb.id} className="cf-card">
            <div className="cf-card-header">
              <img src={fb.photo} alt={fb.name} className="cf-photo" />
              <div className="cf-person">
                <div className="cf-name">{fb.name}</div>
                <div className="cf-company">{fb.company}</div>
              </div>
            </div>
            <div className="cf-message">"{fb.message}"</div>
          </div>
        ))}
      </div>
    </div>
  );
}
