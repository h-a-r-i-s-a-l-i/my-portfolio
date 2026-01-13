import './css/DashBoard.css';
import { useState, useEffect, useRef } from 'react';
import sprayinatorImg from './assets/Sprayinator.jpg';
import avoider3000Img from './assets/Avoider3000.jpg';

function ProjHero({ title = "Hello World", date = "01/01/2025", onClick, selected }) {
    return (
        <div className={`proj-select ${selected ? "current" : ""}`} onClick={onClick}>
            <div className='spacer'>
                <div className={`circle-1 ${selected ? "glow" : ""}`} />
                <div className="circle-2" />
                <div className="circle-3" />
            </div>
            <p className="proj-title">{title}</p>
        </div>
    );
}

function Sprayinator({ selected }) {
    return (
        <div className={`proj-2 ${selected ? "expand" : ""}`}>
            <div className="spryinatorimg">
                <img src={sprayinatorImg} alt="Image of Sprayinator" />
            </div>
            <div className="components">
                <h3><u>Components</u></h3>
                <ul>
                    <li>STM32-F429ZI Board</li>
                    <li>3D-Printed Chassis</li>
                    <li>Sound Sensor</li>
                    <li>DC Motor</li>
                    <li>100Ω Resistor</li>
                </ul>
            </div>
            <div className="p2-info">
                <h3><u>Details</u></h3>
                <div>The Spray-i-Nator is an ingenious system to spray water using sound. Applications include perfume diffusion, hand sanitization or a clever prank for friends. It utilizes a 3D printed Chassis, holding a high-torque DC motor, a pressable spray-bottle, and a motor driver connected to a sound detector circuit utilizing a STM32F board for implementing the control algorithm. </div>
            </div>
        </div>
    );
}

function Avoider3000({ selected }) {
    return (
        <div className={`proj-2 ${selected ? "expand" : ""}`}>
            <div className="spryinatorimg">
                <img src={avoider3000Img} alt="Image of Avoider 3000" />
            </div>
            <div className="components">
                <h3><u>Components</u></h3>
                <ul>
                    <li>Arduino MEGA2560 Board</li>
                    <li>Hand-Crafted Chassis</li>
                    <li>Ultrasonic Sensor</li>
                    <li>DC Motor</li>
                    <li>Micro-Servo</li>
                    <li>Transistors</li>
                    <li>Jumper Wires</li>
                    <li>9V Battery</li>
                </ul>
            </div>
            <div className="p2-info">
                <h3><u>Details</u></h3>
                <div>
                    <p>Self-defending robot designed to avoid projectiles and navigate dangerous obstacles.</p>
                    <p>The Avoider 3000 was designed to avoid any obstacles or projectiles thrown towards it. Its sleek design uses one ultrasonic sensor, as its 'eyes' attached to a micro-servo as its 'neck'. It uses an Aruduino MEGA2650 as its 'brain'.It can go anywhere without colliding with anything!</p>
                </div>
            </div>
        </div>
    )
}

function NutriScanAI({ selected }) {
    return (
        <div className={`proj-2 ${selected ? "expand" : ""}`}>
            <div className="spryinatorimg">
                <div style={{
                    width: '275px',
                    height: '200px',
                    margin: '0',
                    borderRadius: '12px',
                    backgroundColor: 'rgba(0, 255, 13, 0.1)',
                    border: '2px solid rgb(0, 255, 13)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: "'Lucida Console', monospace",
                    color: 'rgb(0, 255, 13)',
                    fontSize: '1.2rem'
                }}>
                    NutriScan AI
                </div>
            </div>
            <div className="components">
                <h3><u>Components</u></h3>
                <ul>
                    <li>Python 3.9+</li>
                    <li>TensorFlow/Keras</li>
                    <li>OpenCV</li>
                    <li>Flask/FastAPI</li>
                    <li>Mobile Camera</li>
                    <li>Nutrition Database API</li>
                    <li>Machine Learning Model</li>
                </ul>
            </div>
            <div className="p2-info">
                <h3><u>Details</u></h3>
                <div>
                    <p>AI-powered mobile application that scans food items and provides instant nutritional information.</p>
                    <p>NutriScan AI uses advanced computer vision and machine learning to identify food items from images. The app analyzes the food, estimates portion sizes, and provides detailed nutritional breakdowns including calories, macronutrients, vitamins, and minerals. Built with a custom-trained CNN model for food recognition and integrated with nutrition databases for accurate information.</p>
                </div>
            </div>
        </div>
    )
}

function DashBoard() {
    // List of all projects in order for circular rotation
    const projects = ["Operation Sprayinator", "The Avoider 3000", "NutriScan AI"];
    const [selected, setSelected] = useState(projects[0]);
    const [isAutoRotating, setIsAutoRotating] = useState(true);
    const [currentIndex, setCurrentIndex] = useState(0);
    const timeoutRef = useRef(null);
    const intervalRef = useRef(null);

    // Handle manual selection
    const handleManualSelect = (projectName) => {
        // Stop auto-rotation immediately
        setIsAutoRotating(false);
        setSelected(projectName);
        
        // Find the index of the selected project
        const index = projects.indexOf(projectName);
        if (index !== -1) {
            setCurrentIndex(index);
        }
        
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
        // Clear any existing interval
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
        }

        if (!isAutoRotating) {
            return;
        }

        // Start auto-rotation
        intervalRef.current = setInterval(() => {
            setCurrentIndex((prevIndex) => {
                const nextIndex = (prevIndex + 1) % projects.length;
                setSelected(projects[nextIndex]);
                return nextIndex;
            });
        }, 5000); // Rotate every 5 seconds

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [isAutoRotating, projects]);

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

    return (
        <>
            <h2 className="title">Projects</h2>
            <div className="Total-dashboard">
                <div className="project-buttons">
                    <ProjHero 
                        title="Operation: Sprayinator" 
                        onClick={() => handleManualSelect("Operation Sprayinator")} 
                        selected={selected === "Operation Sprayinator"} 
                    />
                    <ProjHero 
                        title="The Avoider 3000" 
                        onClick={() => handleManualSelect("The Avoider 3000")} 
                        selected={selected === "The Avoider 3000"} 
                    />
                    <ProjHero 
                        title="NutriScan AI" 
                        onClick={() => handleManualSelect("NutriScan AI")} 
                        selected={selected === "NutriScan AI"} 
                    />
                </div>
                <div className="proj-info">
                    <h3 className="project-title">{selected}</h3>
                    <div className="selected-info" key={selected}>
                        {selected === "Operation Sprayinator" && (
                            <Sprayinator selected={selected === "Operation Sprayinator"} />
                        )}
                        {selected === "The Avoider 3000" && (
                            <Avoider3000 selected={selected === "The Avoider 3000"} />
                        )}
                        {selected === "NutriScan AI" && (
                            <NutriScanAI selected={selected === "NutriScan AI"} />
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}

export default DashBoard;