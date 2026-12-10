import './css/Experiences.css';
import { useState, useEffect, useRef } from 'react';

function ExpButton({ title, company, date, onClick, selected }) {
    return (
        <button type="button" className={`exp-button ${selected ? "active" : ""}`} onClick={onClick} aria-pressed={selected}>
            <div className="exp-button-content">
                <p className="exp-title">{title}</p>
                <p className="exp-company">{company}</p>
                <p className="exp-date">{date}</p>
            </div>
        </button>
    );
}

function Experience({ title, company, date, location, description, responsibilities }) {
    return (
        <div className="exp-content">
            <h3 className="experience-title">{title}</h3>
            <div className="exp-header">
                <h3 className="exp-info-company">{company}</h3>
                <p className="exp-location">{location ? `${date}  ·  ${location}` : date}</p>
            </div>
            <div className="exp-details">
                <div className="exp-description">
                    <h4>Description</h4>
                    <p>{description}</p>
                </div>
                <div className="exp-responsibilities">
                    <h4>Key Responsibilities</h4>
                    <ul>
                        {responsibilities.map((responsibility, index) => (
                            <li key={index} style={{ transitionDelay: `${120 + index * 50}ms` }}>
                                {responsibility}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}

const experiences = [
    {
        id: "geotab",
        title: "Embedded Engineering Intern",
        company: "Geotab",
        date: "May 2026 - April 2027",
        location: "",
        description: "IMU & GNSS/Kinematics Team. Developing firmware for in-vehicle telematics devices.",
        responsibilities: [
            "Develop IMU and GNSS/kinematics firmware features shipped in production to millions of in-vehicle telematics devices.",
            "Built a Raspberry Pi-based data acquisition test box that increased sensor data collection 6x, feeding the team's software-in-the-loop (SIL) and hardware-in-the-loop (HIL) test pipelines.",
            "Led on-road field testing in Los Angeles that expanded validation of the dead-reckoning algorithm 10x under real driving conditions."
        ]
    },
    {
        id: "warewolf",
        title: "Systems Engineering Intern",
        company: "WareWolf AI",
        date: "November 2025 - March 2026",
        location: "Remote",
        description: "Developed real-time firmware for autonomous drone navigation.",
        responsibilities: [
            "Developed real-time STM32 firmware for autonomous drone navigation, integrating with PX4 and ROS 2.",
            "Implemented flight state machines, input validation, IMU processing, and motor control logic.",
            "Debugged UART, I2C, and SPI links, motor drivers, and BMS current balancing at the hardware-software boundary.",
            "Designed fault-injection tests for IMU failures, low-voltage conditions, and unexpected controller states."
        ]
    },
    {
        id: "materov",
        title: "Firmware Director",
        company: "McMaster Underwater Robotics (MATE ROV)",
        date: "October 2025 - Present",
        location: "Hamilton, Canada",
        description: "Building a remotely operated underwater vehicle for the MATE ROV Competition.",
        responsibilities: [
            "Own all electrical subsystems of a remotely operated vehicle, including 48 V power distribution, circuit protection, and BMS design.",
            "Design custom PCBs in Altium and develop STM32 firmware and C# control software."
        ]
    },
    {
        id: "livsens",
        title: "Computer Vision Intern",
        company: "LIVSENS",
        date: "March 2025 - May 2025",
        location: "Hamilton, Canada",
        description: "Built real-time people counting from vehicle-mounted cameras.",
        responsibilities: [
            "Built a real-time people counter from three vehicle-mounted cameras using YOLO (ONNX and PyTorch) and OpenCV.",
            "Integrated ByteTrack and DeepSORT multi-object tracking to keep counts consistent across frames."
        ]
    },
    {
        id: "mentor",
        title: "Engineering Mentor",
        company: "McMaster Engineering Society",
        date: "March 2025 - May 2025",
        location: "Hamilton, Canada",
        description: "Designed and implemented computer vision for real-time people counting. Worked on hardware-software integration and implemented control logic.",
        responsibilities: [
            "Mentoring first-year engineering students to navigate their academic and social transition smoothly.",
            "Guiding students to leverage available resources, including academic tools, campus services, and extracurricular opportunities whilst providing support with studies."
        ]
    },
    {
        id: "robosub",
        title: "Propulsion & Electrical Lead",
        company: "McMaster RoboSub",
        date: "January 2024 - Present",
        location: "Hamilton, Canada",
        description: "Building an autonomous submarine that navigates a course and fires torpedoes. Responsible for the propulsion system.",
        responsibilities: [
            "Lead the submarine's propulsion system: thruster control logic, thruster safety, and sensor integration in ROS (Python).",
            "Delegate and track work across 70+ undergraduate members."
        ]
    },
    {
        id: "realhuman",
        title: "Software Engineering Intern",
        company: "The RealHuman Project",
        date: "2020 - 2021",
        location: "New York based",
        description: "Worked as a full-stack developer",
        responsibilities: [
            "Worked on full stack development of the AI Podcast Tool",
            "Used Elixir and Pheonix LiveView",
            "Implemented automated testing and created object models",
            "API calls, authentication and emailing"
        ]
    }
];

function Experiences() {
    const [selected, setSelected] = useState(experiences[0].id);
    const [isAutoRotating, setIsAutoRotating] = useState(true);
    const timeoutRef = useRef(null);
    const intervalRef = useRef(null);

    // Handle manual selection
    const handleManualSelect = (expId) => {
        setIsAutoRotating(false);
        setSelected(expId);

        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }

        timeoutRef.current = setTimeout(() => {
            setIsAutoRotating(true);
        }, 5000);
    };

    // Auto-rotation effect
    useEffect(() => {
        if (!isAutoRotating) {
            return;
        }

        intervalRef.current = setInterval(() => {
            setSelected((prevId) => {
                const index = experiences.findIndex(exp => exp.id === prevId);
                return experiences[(index + 1) % experiences.length].id;
            });
        }, 5000);

        return () => clearInterval(intervalRef.current);
    }, [isAutoRotating]);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    return (
        <>
            <h2 className="section-title">Experiences</h2>
            <div className="experiences-container">
                <div className="exp-buttons-wrapper">
                    <div className="exp-buttons-container">
                        {experiences.map((exp) => (
                            <ExpButton
                                key={exp.id}
                                title={exp.title}
                                company={exp.company}
                                date={exp.date}
                                onClick={() => handleManualSelect(exp.id)}
                                selected={selected === exp.id}
                            />
                        ))}
                    </div>
                </div>
                <div className="exp-info">
                    {/* Every experience is stacked in the same grid cell, so the panel always
                        takes the height of the longest one and never resizes when switching */}
                    <div className="exp-panel">
                        {experiences.map((exp) => (
                            <div
                                key={exp.id}
                                className={`exp-slide ${selected === exp.id ? "active" : ""}`}
                                aria-hidden={selected !== exp.id}
                            >
                                <Experience
                                    title={exp.title}
                                    company={exp.company}
                                    date={exp.date}
                                    location={exp.location}
                                    description={exp.description}
                                    responsibilities={exp.responsibilities}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}

export default Experiences;
