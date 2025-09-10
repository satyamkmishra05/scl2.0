import React, { useRef } from "react";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_46op07m",   
        "template_da68xfg",  
        form.current,
        "628K2MKLVZnQ7rsrd"  
      )
      .then(
        (result) => {
          alert("Message sent successfully!");
          e.target.reset(); 
        },
        (error) => {
          alert("Error sending message: " + error.text);
        }
      );
  };

  return (
    <section id="contact" className="contact">
      <h1 className="heading">Get In Touch</h1>

      <div className="contact-in">
        {/* Map Section */}
        <div className="contact-map">
          <iframe
            title="H-109, Sector-63, Noida"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14010.730099950505!2d77.37426355!3d28.62739285!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce56d7e2a57fd%3A0x1d3e76bb2bb9e12b!2sH-109%2C%20Sector%2063%2C%20Noida%2C%20Uttar%20Pradesh%20201307!5e0!3m2!1sen!2sin!4v1693734091234!5m2!1sen!2sin"
            allowFullScreen=""
            loading="lazy"
            style={{
              border: 0,
              width: "100%",
              height: "100%",
              minHeight: "350px",
            }}
          ></iframe>
        </div>

        {/* Contact Form */}
        <div className="contact-form">
          <form ref={form} onSubmit={sendEmail}>
            <input
              type="text"
              name="user_name"   
              placeholder="Your Name"
              className="contact-form-txt"
              required
            />
            <input
              type="email"
              name="user_email"  
              placeholder="Your Email"
              className="contact-form-email"
              required
            />
            <input
              type="text"
              name="user_phone" 
              placeholder="Your Phone"
              className="contact-form-phone"
              required
            />
            <textarea
            type="msg"
              name="message"     
              placeholder="Your Message"
              className="contact-form-txtarea"
              required
            ></textarea>
            <button type="submit" className="contact-form-btn">
              Send
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
