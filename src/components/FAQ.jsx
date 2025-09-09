import React, { useState, useRef } from "react";
import FAQS from "../images/faqs.jpg"

const FAQ = () => {
  const [active, setActive] = useState(null);
  const refs = useRef([]);

  const toggleFAQ = (index) => {
    setActive(active === index ? null : index);
  };

  const faqs = [
    {
      question: "How much will it cost?",
      answer:
        "To get a better idea of the cost of what you want to build, give us a quick phone call. We’ll ask you a few questions about the nature of the site, what sort of interactivity the site will have, your graphic design needs, etc.",
    },
    {
      question: "How long does it take to design?",
      answer:
        "The timeline depends on your needs and the availability of content. If you’re prepared, we can move quickly. The most common delay is waiting on client-provided content.",
    },
    {
      question: "How do I associate with your IT company?",
      answer:
        "Reach out with your requirements. After analyzing them, we’ll propose an engagement model that suits your goals. Once agreed, development begins immediately.",
    },
    {
      question: "Can you improve my current website design?",
      answer:
        "Absolutely! Share your current site and goals, and we’ll redesign it to look modern, professional, and effective.",
    },
    {
      question: "When do I pay?",
      answer:
        "Typically, we split payments into milestones (start, midway, and delivery). We offer flexibility to suit your needs and accept all major payment methods.",
    },
  ];

  return (
    <section
      id="faq"
      style={{
        background: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)),
          url(${FAQS}) no-repeat center center`,
        backgroundSize: "cover",
        margin: "0",
        padding: "0",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <h1
        style={{
          fontSize: "3.2rem",
          color: "#fff",
          textAlign: "center",
          marginBottom: "40px",
          marginTop: "60px",
          letterSpacing: "1px",
          fontWeight: "bold",
        }}
      >
        Frequently Asked Questions
      </h1>

      <div
        style={{
          maxWidth: "850px",
          margin: "0 auto",
          padding: "0 20px 60px 20px",
        }}
      >
        {faqs.map((item, index) => (
          <div
            key={index}
            style={{
              background: "rgba(166, 174, 198, 0.4)", // More transparent
              border: "1px solid rgba(255, 255, 255, 0.74)",
              borderRadius: "15px",
              marginBottom: "15px",
              overflow: "hidden",
              backdropFilter: "blur(6px)", // Softer blur
              WebkitBackdropFilter: "blur(6px)",
              boxShadow: active === index
                ? "0 0 20px rgba(238, 243, 247, 0.6)"
                : "0 0 12px rgba(249, 243, 243, 0.12)",
              transition: "all 0.4s ease-in-out",
            }}
          >
            <div
              onClick={() => toggleFAQ(index)}
              style={{
                padding: "11px",
                cursor: "pointer",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                backgroundColor: active === index ? "#1e90ff50" : "transparent",
                transition: "0.3s",
              }}
            >
              <h3
                style={{
                  color: "#fff",
                  fontSize: "1.3rem",
                  margin: 0,
                  flex: 1,
                }}
              >
                {item.question}
              </h3>
              <span
                style={{
                  fontSize: "2rem",
                  fontWeight: "bold",
                  color: "#1e90ff",
                  transform: active === index ? "rotate(45deg)" : "rotate(0deg)",
                  transition: "transform 0.3s ease",
                }}
              >
                +
              </span>
            </div>
            <div
              ref={(el) => (refs.current[index] = el)}
              style={{
                maxHeight:
                  active === index ? refs.current[index]?.scrollHeight + "px" : "0px",
                overflow: "hidden",
                transition: "max-height 0.4s ease",
                padding: active === index ? "20px" : "0 20px",
                color: "#eee",
                fontSize: "1.5rem",
                lineHeight: "1.6",
              }}
            >
              {item.answer}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQ;
