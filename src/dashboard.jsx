import './css/DashBoard.css';
import { useState, useEffect, useRef } from 'react';
import sprayinatorImg from './assets/Sprayinator.jpg';
import avoider3000Img from './assets/Avoider3000.jpg';
import supplierImg from './assets/Supplier.jpeg';
import nutriScanImg from './assets/NutriScan.jpg';
import linearRegulatorImg from './assets/LinearRegulator.jpg';
import soapTrayImg from './assets/SoapTray.jpg';
import masuImg from './assets/MASU.webp';
import oogaBoogaImg from './assets/OogaBooga.jpg';

// All projects in order for circular rotation. Leave `image` out to show a text placeholder.
const projects = [
    {
        name: "The Supplier",
        image: supplierImg,
        components: [
            "ESP32",
            "4x High-Torque DC Motors",
            "L298N Motor Driver",
            "WASD Keyboard Control"
        ],
        details: [
            "RC bot built to deliver batteries to a designated zone across uneven terrain.",
            "Driven from a keyboard with WASD controls, The Supplier uses four high-torque DC motors for precise movement and balance, powered through an L298N motor driver and controlled by an ESP32. You need it? The Supplier will supply it."
        ]
    },
    {
        name: "The Avoider 3000",
        image: avoider3000Img,
        components: [
            "Arduino MEGA2560 Board",
            "Hand-Crafted Chassis",
            "Ultrasonic Sensor",
            "DC Motor",
            "Micro-Servo",
            "Transistors",
            "Jumper Wires",
            "9V Battery"
        ],
        details: [
            "Built an H-bridge motor driver from scratch using transistors in first year. Our team won 1st place, Senior Design (Robotics), at the McMaster Engineering Competition, as the youngest team there.",
            "The Avoider 3000 was designed to avoid any obstacles or projectiles thrown towards it. Its sleek design uses one ultrasonic sensor as its 'eyes', attached to a micro-servo as its 'neck', with an Arduino MEGA2560 as its 'brain'. It can go anywhere without colliding with anything!"
        ]
    },
    {
        name: "RC Debris Collecting Bot",
        components: [
            "ESP32",
            "Raspberry Pi",
            "Ultrasonic Sensors",
            "Linear Actuators",
            "Servos",
            "Electromagnets",
            "CAD-Designed Chassis"
        ],
        details: [
            "Remote-controlled robot that locates and retrieves metallic debris.",
            "The bot finds metallic debris using ultrasonic sensing and picks it up with linear actuators, servos, and electromagnets. Control is split between an ESP32, which handles real-time control and the wireless link, and a Raspberry Pi, which handles sensor processing and motor coordination. The firmware is written in C++, and the chassis and actuator mounts were designed in CAD."
        ]
    },
    {
        name: "Operation: Sprayinator",
        image: sprayinatorImg,
        components: [
            "STM32-F429ZI Board",
            "3D-Printed Chassis",
            "Sound Sensor",
            "DC Motor",
            "100Ω Resistor"
        ],
        details: [
            "The Spray-i-Nator is an ingenious system to spray water using sound. Applications include perfume diffusion, hand sanitization or a clever prank for friends. It utilizes a 3D printed Chassis, holding a high-torque DC motor, a pressable spray-bottle, and a motor driver connected to a sound detector circuit utilizing a STM32F board for implementing the control algorithm."
        ]
    },
    {
        name: "NutriScan AI",
        image: nutriScanImg,
        components: [
            "Google Vision (Backend)",
            "Gemini API (Backend)",
            "Streamlit (Frontend)"
        ],
        details: [
            "App that tells you whether a food product fits your dietary needs or fitness goals.",
            "Take a picture of a nutrition label and NutriScan AI scans it, then lets you ask follow-up questions. It checks whether the product is healthy, halal, kosher, or diet-friendly."
        ]
    },
    {
        name: "5V to 3.3V Linear Regulator",
        image: linearRegulatorImg,
        components: [
            "Linear Regulator",
            "Resistors",
            "Capacitors",
            "Custom PCB"
        ],
        details: [
            "Compact PCB that steps 5V down to 3.3V, a building block for countless projects.",
            "Built around a linear regulator with supporting resistors and capacitors. 5V to 3.3V has never been easier."
        ]
    },
    {
        name: "The Ooga Booga Bot",
        image: oogaBoogaImg,
        components: [
            "Torsion Spring",
            "DC Motor"
        ],
        details: [
            "Tiny but mighty combat robot that flips objects about four times its size.",
            "A DC motor winds a torsion spring that launches anything coming toward it. When it detects an opponent bot, the flipper fires and sends whatever is in front of it flying."
        ]
    },
    {
        name: "M.A.S.U",
        image: masuImg,
        components: [
            "Modular Design",
            "Universal Wheelchair Mount"
        ],
        details: [
            "Modular Accessible Storage Unit: storage that attaches to any wheelchair and stows away when not needed.",
            "Built to improve daily life for differently abled people, M.A.S.U keeps personal items organized and secure, is easy to stow, and mounts on any wheelchair."
        ]
    },
    {
        name: "The SoapTray",
        image: soapTrayImg,
        components: [
            "3D Modelling",
            "3D Printing"
        ],
        details: [
            "3D-modelled and 3D-printed soap tray that is both useful and a piece of art.",
            "3D printing shows that engineering has endless possibilities, so I designed and printed a soap tray for my own use."
        ],
        link: { label: "Watch how I did it!", url: "https://www.youtube.com/watch?v=U9XLyqbqmQ4" }
    }
];

function ProjHero({ title = "Hello World", onClick, selected }) {
    return (
        <button type="button" className={`proj-select ${selected ? "current" : ""}`} onClick={onClick} aria-pressed={selected}>
            <div className='spacer'>
                <div className={`circle-1 ${selected ? "glow" : ""}`} />
                <div className="circle-2" />
                <div className="circle-3" />
            </div>
            <p className="proj-title">{title}</p>
        </button>
    );
}

function ProjectDetails({ project }) {
    return (
        <div className="proj-2 expand">
            <div className="spryinatorimg">
                {project.image ? (
                    <img src={project.image} alt={project.name} />
                ) : (
                    <div className="proj-placeholder">{project.name}</div>
                )}
            </div>
            <div className="components">
                <h4>Components</h4>
                <ul>
                    {project.components.map((component) => (
                        <li key={component}>{component}</li>
                    ))}
                </ul>
            </div>
            <div className="p2-info">
                <h4>Details</h4>
                <div>
                    {project.details.map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                    ))}
                    {project.link && (
                        <p>
                            <a className="proj-link" href={project.link.url} target="_blank" rel="noopener noreferrer">
                                {project.link.label}
                            </a>
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}

function DashBoard() {
    const [selected, setSelected] = useState(projects[0].name);
    const [isAutoRotating, setIsAutoRotating] = useState(true);
    const timeoutRef = useRef(null);
    const intervalRef = useRef(null);

    // Handle manual selection
    const handleManualSelect = (projectName) => {
        // Stop auto-rotation immediately
        setIsAutoRotating(false);
        setSelected(projectName);

        // Clear any existing timeout
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }

        // Resume auto-rotation after 5 seconds of no interaction
        timeoutRef.current = setTimeout(() => {
            setIsAutoRotating(true);
        }, 5000);
    };

    // Auto-rotation effect
    useEffect(() => {
        if (!isAutoRotating) {
            return;
        }

        // Rotate every 5 seconds
        intervalRef.current = setInterval(() => {
            setSelected((prevName) => {
                const index = projects.findIndex(project => project.name === prevName);
                return projects[(index + 1) % projects.length].name;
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

    const selectedProject = projects.find(project => project.name === selected);

    return (
        <>
            <h2 className="section-title">Projects</h2>
            <div className="Total-dashboard">
                <div className="project-buttons">
                    {projects.map((project) => (
                        <ProjHero
                            key={project.name}
                            title={project.name}
                            onClick={() => handleManualSelect(project.name)}
                            selected={selected === project.name}
                        />
                    ))}
                </div>
                <div className="proj-info">
                    <h3 className="project-title">{selected}</h3>
                    <div className="selected-info" key={selected}>
                        <ProjectDetails project={selectedProject} />
                    </div>
                </div>
            </div>
        </>
    );
}

export default DashBoard;
