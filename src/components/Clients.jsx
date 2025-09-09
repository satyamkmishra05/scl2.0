import React from "react";

// images import
import tataCapital from "../images/TataCapital.jpg";
import godrejCapital from "../images/GodrejCapital.jpg";
import hdfcErgo from "../images/hdfcErgo.jpg";
import kloudRack from "../images/kloudRack.jpg";
import kollect from "../images/kollect.jpg"

const Clients = () => {
  const clientImages = [
    tataCapital,
    godrejCapital,
    hdfcErgo,
    kloudRack,
    kollect,
  ];

  return (
    <section className="clients">
      <div className="section-header">
        {/* <h2>Our Clients & Partners</h2> */}
        <h2>Our Valued Customer & Partner</h2>
        <p>We don't just build softwares, we build your business.</p>
      </div>

      {/* Slider wrapper */}
      <div className="client-slider">
        <div className="client-track">
        
          {clientImages.concat(clientImages).map((img, index) => (
            <div className="client-logo" key={index}>
              <img src={img} alt={`Client ${index + 1}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Clients;
