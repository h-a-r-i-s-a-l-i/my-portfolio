import React from 'react';
import './App.css';
import HeroStatement from './HeroStatement.jsx';
import Title from './Title.jsx';
import DashBoard from './dashboard.jsx';
import Introduction from './Introduction.jsx';
import MyPicture from './MyPicture.jsx';
import Skills from './Skills.jsx';
import Experiences, { designTeams } from './Experiences.jsx';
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
    <main className="site">
      <Navbar refs={{ home: heroRef, project: dashboardRef, experiences: experiencesRef, skills: skillsRef, resume: resumeRef, contact: contactRef }} />
      <div ref={heroRef}>
        <Title title="Welcome Agent" />
        <div >
          <HeroStatement />
        </div>
      </div>
      <div className="App">
        <div className="introduction" ref={introRef}>
          <Introduction />
          <MyPicture />
        </div>
      </div>
      <div className="filing" ref={experiencesRef}>
        <Experiences />
      </div>
      <div className="filing">
        <Experiences heading="Design Teams" items={designTeams} />
      </div>
      <div className="filing" ref={dashboardRef}>
        <DashBoard />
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
    </main>
  );
}

export default App;

