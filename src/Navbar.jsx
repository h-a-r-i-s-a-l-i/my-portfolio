import React from 'react';

function Navbar({ refs }) {
    const scrollToSection = (ref) => {
        const element = ref.current;
        const offset = 70; // Adjust this value to set the desired offset from the top
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    };

    return (
        <nav className="navbar">
            <ul>
                <li><button onClick={() => scrollToSection(refs.home)} className="navbar-button">Home</button></li>
                <li><button onClick={() => scrollToSection(refs.experiences)} className="navbar-button">Experiences</button></li>
                <li><button onClick={() => scrollToSection(refs.project)} className="navbar-button">Projects</button></li>
                <li><button onClick={() => scrollToSection(refs.skills)} className="navbar-button">Skills</button></li>
                <li><button onClick={() => window.open('/Resume.pdf', '_blank')} className="navbar-button">Resume</button></li>
                <li><button onClick={() => scrollToSection(refs.contact)} className="navbar-button">Contact</button></li>
            </ul>
        </nav>
    );
}


export default Navbar;