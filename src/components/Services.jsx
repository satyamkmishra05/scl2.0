import React from "react";
import service1 from "../images/service1.png";
import service2 from "../images/service2.png";
import service3 from "../images/service3.png";
import service4 from "../images/service4.png";

const Services = () => {
  return (
    <div
      className="pt-5 pb-5"
      style={{
        background: "linear-gradient(135deg, #6fb1fc 0%, #a4508b 100%)",
      }}
      id="service"
    >
      <div className="container">
        <div className="row text-center mb-5">
          <div className="col-sm-12 text-white">
            <h1 className="fw-bold">Our Product and Services</h1>
            <p className="mt-3">
              We help you build high-quality digital solutions and products as
              well as deliver a wide range of related professional services.  
              We are providing world-class service to our clients.
            </p>
          </div>
        </div>

        <div className="row justify-content-center g-4">
          {/* Card 1 */}
          <div className="col-lg-3 col-md-6 col-12">
            <div className="service-card">
              <div className="service-card-inner">
                <div className="service-card-front">
                  <img
                    className="img-fluid"
                    src={service1}
                    alt="AI Legal Solution"
                  />
                </div>
                <div className="service-card-back">
                  <h2>AI-Based Legal Solution</h2>
                  <p>For BFSI Domain</p>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="col-lg-3 col-md-6 col-12">
            <div className="service-card">
              <div className="service-card-inner">
                <div className="service-card-front">
                  <img
                    className="img-fluid"
                    src={service2}
                    alt="Credit Risk 1"
                  />
                </div>
                <div className="service-card-back">
                  <h2>Credit Risk Management</h2>
                  <p>Using AI and ML Solutions</p>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="col-lg-3 col-md-6 col-12">
            <div className="service-card">
              <div className="service-card-inner">
                <div className="service-card-front">
                  <img
                    className="img-fluid"
                    src={service3}
                    alt="Credit Risk 2"
                  />
                </div>
                <div className="service-card-back">
                  <h2>Generative AI</h2>
                  <p>Banking & Insurance Innovation</p>
                </div>
              </div>
            </div>
          </div>

          {/* Card 4 */}
          <div className="col-lg-3 col-md-6 col-12">
            <div className="service-card">
              <div className="service-card-inner">
                <div className="service-card-front">
                  <img
                    className="img-fluid"
                    src={service4}
                    alt="Credit Risk 3"
                  />
                </div>
                <div className="service-card-back">
                  <h2>Agentic AI Solution</h2>
                  <p>Loan Origination & Collection</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
