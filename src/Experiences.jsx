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

export const experiences = [
    {
        id: "geotab",
        title: "Embedded Engineering Intern, IMU and GNSS/Kinematics",
        company: "Geotab",
        date: "May 2026 - April 2027",
        location: "",
        description: "Firmware for in-vehicle telematics devices, focused on inertial sensing and GNSS/kinematics.",
        responsibilities: [
            "Built a Raspberry Pi-based data acquisition test box that increased sensor data collection 6x, feeding the team's software-in-the-loop (SIL) and hardware-in-the-loop (HIL) test pipelines.",
            "Led on-road field testing in Los Angeles that expanded validation of the dead-reckoning algorithm 10x under real driving conditions."
        ]
    },
    {
        id: "warewolf",
        title: "Systems Engineering Intern",
        company: "WareWolf AI",
        date: "Nov 2025 - Mar 2026",
        location: "Remote",
        description: "STM32, PX4, and ROS 2 drone firmware, mainly physical testing and ROS simulation firmware.",
        responsibilities: [
            "Worked on STM32 firmware for autonomous drones, integrating with PX4 and ROS 2.",
            "Focused mainly on physical testing and ROS simulation firmware."
        ]
    },
    {
        id: "livsens",
        title: "Computer Vision Intern",
        company: "LIVSENS",
        date: "Mar 2025 - May 2025",
        location: "Hamilton, Canada",
        description: "Real-time people counter built with YOLO and OpenCV.",
        responsibilities: [
            "Built a real-time people counter from three vehicle-mounted cameras using YOLO (ONNX and PyTorch) and OpenCV.",
            "Integrated ByteTrack and DeepSORT multi-object tracking to keep counts consistent across frames."
        ]
    }
];

export const designTeams = [
    {
        id: "materov",
        title: "Firmware Director",
        company: "McMaster Underwater Robotics (MATE ROV)",
        date: "Oct 2025 - Present",
        location: "Hamilton, Canada",
        description: "Leading firmware for the team's remotely operated underwater vehicle.",
        responsibilities: [
            "Own all electrical subsystems of a remotely operated vehicle, including 48 V power distribution, circuit protection, and BMS design.",
            "Design custom PCBs in Altium and develop STM32 firmware and C# control software."
        ]
    },
    {
        id: "robosub",
        title: "Propulsion and Electrical Lead",
        company: "McMaster RoboSub",
        date: "Jan 2024 - Present",
        location: "Hamilton, Canada",
        description: "Leading propulsion and electrical for the team's autonomous submarine.",
        responsibilities: [
            "Lead the submarine's propulsion system: thruster control logic, thruster safety, and sensor integration in ROS (Python).",
            "Delegate and track work across 70+ undergraduate members."
        ]
    }
];

function Experiences({ heading = "Experiences", items = experiences }) {
    const [selected, setSelected] = useState(items[0].id);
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
                const index = items.findIndex(exp => exp.id === prevId);
                return items[(index + 1) % items.length].id;
            });
        }, 5000);

        return () => clearInterval(intervalRef.current);
    }, [isAutoRotating, items]);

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
            <h2 className="section-title">{heading}</h2>
            <div className="experiences-container">
                <div className="exp-buttons-wrapper">
                    <div className="exp-buttons-container">
                        {items.map((exp) => (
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
                        {items.map((exp) => (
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
