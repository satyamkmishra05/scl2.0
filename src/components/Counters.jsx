import React, { useEffect, useRef } from "react";

const Counters = () => {
  const countersRef = useRef([]);

  useEffect(() => {
    countersRef.current.forEach((counter) => {
      const updateCount = () => {
        const target = +counter.getAttribute("data-target");
        const count = +counter.innerText;
        const increment = target / 200; 

        if (count < target) {
          counter.innerText = Math.ceil(count + increment);
          setTimeout(updateCount, 20);
        } else {
          counter.innerText = target;
        }
      };
      updateCount();
    });
  }, []);

  return (
    <section className="counters">
      <div className="container">
        <div>
          <i className="far fa-clock fa-4x"></i>
          <div
            className="counter"
            data-target="13500"
            ref={(el) => (countersRef.current[0] = el)}
          >
            0
          </div>
          <h3>Working Hours</h3>
        </div>
        <div>
          <i className="fas fa-rocket fa-4x"></i>
          <div
            className="counter"
            data-target="47"
            ref={(el) => (countersRef.current[1] = el)}
          >
            0
          </div>
          <h3>Finance Solutions Delivered</h3>
        </div>
        <div>
          <i className="fas fa-sync-alt fa-4x"></i>
          <div
            className="counter"
            data-target="97"
            ref={(el) => (countersRef.current[2] = el)}
          >
            0
          </div>
          <h3>Client Retention Rate</h3>
        </div>
        <div>
          <i className="fas fa-user-tie fa-4x"></i>   

          <div
            className="counter"
            data-target="25"
            ref={(el) => (countersRef.current[3] = el)}
          >
            0
          </div>
          <h3>Years of Industry Experience</h3>
        </div>
      </div>
    </section>
  );
};

export default Counters;
