import React from "react";

const ReadMoreSection = ({ onClose }) => {
  return (
    <div className="more-content">
      <h2>Company Overview</h2>
      <p>
        Transform your Banking & Insurance operations with{" "}
        <b>SCL Infotech's</b> cutting-edge AI solutions, designed to
        optimize decision-making, streamline processes, and deliver a
        competitive edge.
      </p>

      <div className="overview-cards">
        <div className="card">
          <h3>Founded in 2005</h3>
          <p>BRE Experts: Precision Decision Management for Optimal Results</p>
        </div>
        <div className="card">
          <h3>Vast Experience in Building ML/AI Products</h3>
          <p>Analytics & AI: Driving Data-Powered Transformation.</p>
        </div>
        <div className="card">
          <h3>Domain Expertise in Banking & Insurance</h3>
          <p>Debt Collection Value: Maximizing Recovery, Minimizing Loss</p>
        </div>
        <div className="card">
          <h3>Focus on Gen AI and ML System</h3>
          <p>Agentic AI: Building Intelligent Solutions for BFSI Innovation.</p>
        </div>
      </div>

      <button className="btn" onClick={onClose}>
        Show Less
      </button>

      <style>{`
        .overview-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 20px;
          margin-top: 20px;
        }
        .overview-cards .card {
          background: linear-gradient(135deg, #e0f7fa, lightblue);
          color: #000; /* Black content */
          padding: 20px;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
          text-align: center;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .overview-cards .card:hover {
          transform: translateY(-5px);
          box-shadow: 0 6px 16px rgba(0,0,0,0.25);
        }
        .overview-cards h3 {
          margin-bottom: 10px;
          font-size: 1.1rem;
          color: #0f4c75; /* Dark blue heading */
        }
        .overview-cards p {
          font-size: 0.9rem;
          line-height: 1.4;
          color: #333; /* Dark gray for paragraph */
        }
      `}</style>
    </div>
  );
};

export default ReadMoreSection;
