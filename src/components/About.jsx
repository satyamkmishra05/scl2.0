import React, { useState } from "react";
import ReadMoreSection from "./ReadMore";

const About = () => {
  const [showMore, setShowMore] = useState(false);

  return (
    <section id="about" className="about">
      <h1 className="heading">about us</h1>
      <div className="row">
        <div className="content">
          <h3>We make creativity work for your brand!</h3>
          <p>
            Ours is a team of creatives that is brainstorming on great ideas,
            <b> all. the. time.</b>
            <br />
            With our skills put together, you get an ensemble capable of doing
            anything and everything your brand needs.
          </p>

          {!showMore && (
            <button className="btn" onClick={() => setShowMore(true)}>
              Read More
            </button>
          )}

          {showMore && (
            <ReadMoreSection onClose={() => setShowMore(false)} />
          )}
        </div>
      </div>
    </section>
  );
};

export default About;
