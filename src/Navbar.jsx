import React from 'react';

function Navbar({ refs }) {
    const scrollToSection = (ref) => {
        ref.current.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <nav style={{
            position: 'fixed',
            top: 0,
            width: '100%',
            background: 'black',
            zIndex: 1000,
            borderBottom: '1px solid rgb(0, 255, 13)'
        }}>
            <ul style={{
                display: 'flex',
                listStyle: 'none',
                justifyContent: 'center',
                gap: '20px',
                margin: 0,
                padding: '10px'
            }}>
                <li><button onClick={() => scrollToSection(refs.home)} className="navbar-button">Home</button></li>
                <li><button onClick={() => scrollToSection(refs.project)} className="navbar-button">Projects</button></li>
                <li><button onClick={() => scrollToSection(refs.experiences)} className="navbar-button">Experiences</button></li>
                <li><button onClick={() => scrollToSection(refs.skills)} className="navbar-button">Skills</button></li>
                <li><button onClick={() => scrollToSection(refs.resume)} className="navbar-button">Resume</button></li>
                <li><button onClick={() => scrollToSection(refs.contact)} className="navbar-button">Contact</button></li>
            </ul>
        </nav>
    );
}


export default Navbar;