import React from 'react';
import './App.css';
import HeroStatement from './HeroStatement.jsx';
import Project from './Project.jsx';
import Title from './Title.jsx';
import DashBoard from './dashboard.jsx';
import Introduction from './Introduction.jsx';
import MyPicture from './MyPicture.jsx';
import Skills from './Skills.jsx';
import Experiences from './Experiences.jsx';
import Resume from './Resume.jsx';
import Contact from './Contact.jsx';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';

import { useRef } from 'react';



function App() {
  const titleRef = useRef();
  const heroRef = useRef();
  const introRef = useRef();
  const dashboardRef = useRef();
  const experiencesRef = useRef();
  const skillsRef = useRef();
  const resumeRef = useRef();
  const contactRef = useRef();

  return (
    <body>
      <Navbar refs={{ home: heroRef, project: dashboardRef, experiences: experiencesRef, skills: skillsRef, resume: resumeRef, contact: contactRef }} />
      <div ref={titleRef}>
        <Title title="Welcome Agent" />
        <div ref={heroRef}>
          <HeroStatement />
        </div>
      </div>
      <div className="App">
        <div className="introduction" ref={introRef}>
          <Introduction />
          <MyPicture />
        </div>
      </div>
      <div className="filing" ref={dashboardRef}>
        <DashBoard />
      </div>
      <div className="filing" ref={experiencesRef}>
        <Experiences />
      </div>
      <div ref={skillsRef}>
        <Skills />
      </div>
      <div ref={resumeRef}>
        <Resume />
      </div>
      <div ref={contactRef}>
        <Contact />
      </div>
      <div>
        <Footer />
      </div>
    </body>
  );
}

export default App;

