import './css/Experiences.css';
import { useState, useEffect, useRef } from 'react';

function ExpButton({ title, date, onClick, selected }) {
    return (
        <div className={`exp-button ${selected ? "active" : ""}`} onClick={onClick}>
            <div className="exp-button-content">
                <p className="exp-title">{title}</p>
                <p className="exp-date">{date}</p>
            </div>
        </div>
    );
}

function Experience({ selected, title, company, date, location, description, responsibilities }) {
    return (
        <div className={`exp-content ${selected ? "expand" : ""}`}>
            <div className="exp-header">
                <h3 className="exp-company">{company}</h3>
                <p className="exp-location">{location}</p>
            </div>
            <div className="exp-details">
                <div className="exp-description">
                    <h4><u>Description</u></h4>
                    <p>{description}</p>
                </div>
                <div className="exp-responsibilities">
                    <h4><u>Key Responsibilities</u></h4>
                    <ul>
                        {responsibilities.map((responsibility, index) => (
                            <li key={index}>{responsibility}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}

function Experiences() {
    // Sample experiences data - you can replace with your actual experiences
    const experiences = [
        {
            id: "exp1",
            title: "Software Engineer",
            company: "Tech Company Inc.",
            date: "2023 - Present",
            location: "Remote",
            description: "Developed and maintained web applications using modern technologies. Collaborated with cross-functional teams to deliver high-quality software solutions.",
            responsibilities: [
                "Developed responsive web applications using React and Node.js",
                "Implemented RESTful APIs and database solutions",
                "Collaborated with designers and product managers",
                "Mentored junior developers and conducted code reviews"
            ]
        },
        {
            id: "exp2",
            title: "Mechatronics Engineer",
            company: "Robotics Solutions",
            date: "2021 - 2023",
            location: "Toronto, Canada",
            description: "Designed and implemented embedded systems for robotic applications. Worked on hardware-software integration and control systems.",
            responsibilities: [
                "Designed embedded systems using ARM microcontrollers",
                "Developed control algorithms in MATLAB/Simulink",
                "Integrated sensors and actuators for robotic systems",
                "Performed system testing and validation"
            ]
        },
        {
            id: "exp3",
            title: "Research Assistant",
            company: "University Research Lab",
            date: "2020 - 2021",
            location: "University Campus",
            description: "Conducted research on machine learning applications in robotics. Published findings in academic journals.",
            responsibilities: [
                "Researched deep learning algorithms for robot perception",
                "Collected and analyzed experimental data",
                "Co-authored research papers",
                "Presented findings at academic conferences"
            ]
        }
    ];

    const [selected, setSelected] = useState(experiences[0].id);
    const [isAutoRotating, setIsAutoRotating] = useState(true);
    const [currentIndex, setCurrentIndex] = useState(0);
    const timeoutRef = useRef(null);
    const intervalRef = useRef(null);

    // Handle manual selection
    const handleManualSelect = (expId) => {
        setIsAutoRotating(false);
        setSelected(expId);
        
        const index = experiences.findIndex(exp => exp.id === expId);
        if (index !== -1) {
            setCurrentIndex(index);
        }
        
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }
        
        timeoutRef.current = setTimeout(() => {
            setIsAutoRotating(true);
        }, 5000);
    };

    // Auto-rotation effect
    useEffect(() => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
        }

        if (!isAutoRotating) {
            return;
        }

        intervalRef.current = setInterval(() => {
            setCurrentIndex((prevIndex) => {
                const nextIndex = (prevIndex + 1) % experiences.length;
                setSelected(experiences[nextIndex].id);
                return nextIndex;
            });
        }, 5000);

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [isAutoRotating, experiences]);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, []);

    const selectedExperience = experiences.find(exp => exp.id === selected);

    return (
        <>
            <h2 className="exp-section-title">Experiences</h2>
            <div className="experiences-container">
                <div className="exp-buttons-container">
                    {experiences.map((exp) => (
                        <ExpButton
                            key={exp.id}
                            title={exp.title}
                            date={exp.date}
                            onClick={() => handleManualSelect(exp.id)}
                            selected={selected === exp.id}
                        />
                    ))}
                </div>
                <div className="exp-info">
                    {selectedExperience && (
                        <>
                            <h3 className="experience-title">{selectedExperience.title}</h3>
                            <div className="selected-exp-info" key={selected}>
                                <Experience
                                    selected={selected === selectedExperience.id}
                                    title={selectedExperience.title}
                                    company={selectedExperience.company}
                                    date={selectedExperience.date}
                                    location={selectedExperience.location}
                                    description={selectedExperience.description}
                                    responsibilities={selectedExperience.responsibilities}
                                />
                            </div>
                        </>
                    )}
                </div>
            </div>
        </>
    );
}

export default Experiences;



