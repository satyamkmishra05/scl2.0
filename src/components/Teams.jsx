import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebookF, faTwitter, faInstagram, faLinkedin } from "@fortawesome/free-brands-svg-icons";

const teamMembers = [
  {
    name: "Schott Watkins",
    role: "Web Developer",
    image: "https://cdn.eassiy.com/assets/img/selfie/selfie-8.png",
    social: { facebook: "#", twitter: "#", instagram: "#", linkedin: "#" },
  },
  {
    name: "Nicole Bell",
    role: "Mobile Developer",
    image: "https://i.pinimg.com/280x280_RS/98/29/fd/9829fdbd7d5d7086863c2b570c683ca8.jpg",
    social: { facebook: "#", twitter: "#", instagram: "#", linkedin: "#" },
  },
  {
    name: "John Doe",
    role: "Graphic Designer",
    image: "https://cybercrimehelp.com/images/pexels-hussein-altameemi-2776353.jpg",
    social: { facebook: "#", twitter: "#", instagram: "#", linkedin: "#" },
  },
];

const Teams = () => {
  return (
    <section className="team" id="team">
      <h1 className="heading">Our Team</h1>
      <div className="row">
        {teamMembers.map((member, index) => (
          <div className="card" key={index}>
            <div className="image">
              <img src={member.image} alt={member.name} />
            </div>
            <div className="info">
              <h3>{member.name}</h3>
              <span>{member.role}</span>
              <div className="icons">
                <a href={member.social.facebook}>
                  <FontAwesomeIcon icon={faFacebookF} />
                </a>
                <a href={member.social.twitter}>
                  <FontAwesomeIcon icon={faTwitter} />
                </a>
                <a href={member.social.instagram}>
                  <FontAwesomeIcon icon={faInstagram} />
                </a>
                <a href={member.social.linkedin}>
                  <FontAwesomeIcon icon={faLinkedin} />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Teams;
