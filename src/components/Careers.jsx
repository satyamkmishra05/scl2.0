// import React from 'react';
// import Navbar from '../components/Header';
// import About from '../components/About';
// import Services from '../components/Services';
// import Teams from '../components/Teams';
// import Contact from '../components/Contact';
// import Faq from '../components/FAQ';
// import '../css/careers.css';

// import bannerImg from "../images/img3.jpg";

// const Careers = () => {
//   return (
//     <>
//       <Navbar />

//       {/* Banner Section with background image */}
//       <section
//         id="career-banner"
//         style={{
//           backgroundImage: `url(${bannerImg})`,
//           backgroundSize: 'cover',
//           backgroundPosition: 'center',
//           height: '700px',
//           display: 'flex',
//           justifyContent: 'center',
//           alignItems: 'center',
//           color: 'white',
//           textShadow: '0 0 10px rgba(0,0,0,0.7)',
//         }}
//       >
//         <h1 style={{ fontSize: '6rem' }}>Home / Careers</h1>
//       </section>

//       {/* Career Heading */}
//       <section id="career-heading" className="career-heading">
//         <h1 className="heading">Career</h1>
//         <p>Job Opening in IT Company. Apply Now!</p>
//       </section>

//       {/* Career Form */}
//       <div className="career">
//         <div className="career-form">
//           <form>
//             <input
//               className="career-form-txt"
//               type="text"
//               name="name"
//               placeholder="Name"
//               required
//             />
//             <input
//               className="career-form-phone"
//               type="tel"
//               name="phone"
//               pattern="[0-9]{10}"
//               maxLength="10"
//               placeholder="Contact number"
//               required
//             />
//             <input
//               className="career-form-email"
//               type="email"
//               name="email"
//               placeholder="Email"
//               required
//             />

//             {/* Replaced radio buttons with dropdown */}
//             <div className="form-group">
//               <label htmlFor="position">Apply For Which Post?</label>
//               <select name="position" id="position" required>
//                 <option value="">-- Select a Position --</option>
//                 <option value="Web Designer">Web Designer</option>
//                 <option value="Web Developer">Web Developer</option>
//                 <option value="Mobile App Designer">Mobile App Designer</option>
//                 <option value="Mobile App Developer">Mobile App Developer</option>
//                 <option value="UI/UX Designer">UI/UX Designer</option>
//                 <option value="Graphic Designer">Graphic Designer</option>
//                 <option value="Frontend Developer">Frontend Developer</option>
//                 <option value="Backend Developer">Backend Developer</option>
//                 <option value="Full Stack Developer">Full Stack Developer</option>
//                 <option value="React Developer">React Developer</option>
//                 <option value="Node.js Developer">Node.js Developer</option>
//                 <option value="Python Developer">Python Developer</option>
//                 <option value="DevOps Engineer">DevOps Engineer</option>
//                 <option value="Project Manager">Project Manager</option>
//                 <option value="Product Manager">Product Manager</option>
//                 <option value="QA Engineer">QA Engineer</option>
//                 <option value="Automation Tester">Automation Tester</option>
//                 <option value="Technical Support Engineer">Technical Support Engineer</option>
//                 <option value="Digital Marketer">Digital Marketer</option>
//                 <option value="SEO Analyst">SEO Analyst</option>
//                 <option value="Content Writer">Content Writer</option>
//                 <option value="Business Analyst">Business Analyst</option>
//                 <option value="Sales Executive">Sales Executive</option>
//                 <option value="HR Executive">HR Executive</option>
//               </select>
//             </div>

//             {/* Years of Experience Dropdown with Fresher */}
//             <div className="form-group">
//               <label htmlFor="experience">Years of Experience</label>
//               <select name="experience" id="experience" required>
//                 <option value="">-- Select Experience --</option>
//                 <option value="Fresher">Fresher</option>
//                 {Array.from({ length: 4 }, (_, i) => i + 1).map((year) => (
//                   <option key={year} value={year}>
//                     {year} {year === 1 ? 'year' : 'years'}
//                   </option>
//                 ))}
//                 <option value="5+">5+ years</option>
//               </select>
//             </div>

//             <textarea
//               className="career-form-txtarea"
//               name="details"
//               placeholder="Other Details"
//               required
//             ></textarea>

//             <div className="file">
//               <h2 className="upload">Upload Your Resume</h2>
//               <input type="file" accept=".doc,.docx,.pdf" />
//             </div>

//             <input
//               className="career-form-btn"
//               type="submit"
//               value="Submit"
//             />
//           </form>
//         </div>
//       </div>

//       {/* Portfolio Section (commented out) */}
//       {/* ...no changes here... */}

//       {/* Other Sections */}
//       <About />
//       <Services />
//       <Teams />
//       <Contact />
//       <Faq />
//     </>
//   );
// };

// export default Careers;



// import React from 'react';
// import Navbar from '../components/Header';
// import About from '../components/About';
// import Services from '../components/Services';
// import Teams from '../components/Teams';
// import Contact from '../components/Contact';
// import Faq from '../components/FAQ';
// import '../css/careers.css';

// import bannerImg from "../images/img3.jpg";

// const Careers = () => {
//   return (
//     <>
//       <Navbar />

//       {/* Banner Section with background image */}
//       <section
//         id="career-banner"
//         style={{
//           backgroundImage: `url(${bannerImg})`,
//           backgroundSize: 'cover',
//           backgroundPosition: 'center',
//           height: '700px',
//           display: 'flex',
//           justifyContent: 'center',
//           alignItems: 'center',
//           color: 'white',
//           textShadow: '0 0 10px rgba(0,0,0,0.7)',
//         }}
//       >
//         <h1 style={{ fontSize: '6rem' }}>Home / Careers</h1>
//       </section>

//       {/* Career Heading */}
//       <section id="career-heading" className="career-heading">
//         <h1 className="heading">Career</h1>
//         <p>Job Opening in IT Company. Apply Now!</p>
//       </section>

//       {/* Embedded Google Form */}
//       <div className="career">
//         <div className="career-form">
//           <iframe
//             src="https://forms.gle/GLZ5X9WU9Yw1CcRUA"
//             width="100%"
//             height="1200"
//             frameBorder="0"
//             marginHeight="0"
//             marginWidth="0"
//             title="Career Application Form"
//             style={{ border: 'none' }}
//           >
//             Loading…
//           </iframe>
//         </div>
//       </div>

//       {/* Other Sections */}
//       <About />
//       <Services />
//       <Teams />
//       <Contact />
//       <Faq />
//     </>
//   );
// };

// export default Careers;


import React from 'react';
import Navbar from '../components/Header';
import About from '../components/About';
import Services from '../components/Services';
import Teams from '../components/Teams';
import Contact from '../components/Contact';
import Faq from '../components/FAQ';
// import '../css/careers.css';

import bannerImg from "../images/img3.jpg";

const Careers = () => {
  return (
    <>
      <Navbar />

      {/* Banner Section with background image */}
      
      <section
        id="career-banner"
        style={{
          backgroundImage: `url(${bannerImg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '700px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          color: 'white',
          textShadow: '0 0 10px rgba(0,0,0,0.7)',
        }}
      >
        <h1 style={{ fontSize: '6rem' }}>Home / Careers</h1>
      </section>

      {/* Career Heading */}
      <section id="about" className="career">
        <div className="row">
        <div className="content">
        <h1 className="heading">Career</h1>
        <p>Job Opening in IT Company. Apply Now!</p>
      

      {/* Google Form Button */}
      
       <div className="row">
        <div className="content">
          <a href="https://forms.gle/TJMoaPzRY9EgdxcN7"><button className="btn">Apply Here</button></a>
        </div>
      </div>
</div>
</div>
      </section>
      
      {/* Other Sections */}
      <Services />
      <Teams />
      <Contact />
      <Faq />
    </>
  );
};

export default Careers;
