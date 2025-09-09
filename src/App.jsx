import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Component imports
import Header from "./components/Header";
import Home from "./components/Home";
import About from "./components/About";
import Services from "./components/Services";
import Counters from "./components/Counters";
import Communicate from "./components/Communicate";
import Clients from "./components/Clients";
import Teams from "./components/Teams";
import Contact from "./components/Contact";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import Careers from "./components/Careers";
import ClientForm from "./components/ClientFeedback";

import "./css/app.css";
import "./lib/bootstrap/css/bootstrap.min.css"; 
import "./ionicons/css/ionicons.min.css";
// import "./lib/bootstrap/js/bootstrap.bundle.min.js";


function App() {
  return (
    <Router>
      <Header />
      <Routes>
        {/* Home Route */}
        <Route
          path="/"
          element={
            <>
              <Home />
              <About />
              <Services />
              <Counters />
              <Communicate />
              <Clients />
              <Teams />
              <Contact />
              <FAQ />
              <section id="client-feedback">
                <ClientForm />
              </section>

            </>
          }
        />

        {/* Careers Route */}
        <Route path="/careers" element={<Careers />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
