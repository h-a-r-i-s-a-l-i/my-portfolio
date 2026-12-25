import './css/Skills.css';

function Skill({ title }) {
    return (
        <div className="skill">
            <div className="spacer-skills">
                <div className="circle" />
            </div>
            <p className="skills-title">{title}</p>
        </div>
    )
}

const skillGroups = [
    {
        category: "Languages",
        skills: ["C", "C++", "C#", "Python", "Java", "Elixir", "Assembly", "Bash", "SQL", "HTML/CSS", "LaTeX"]
    },
    {
        category: "Embedded Systems",
        skills: ["STM32 / ARM Cortex-M", "ESP32", "Arduino / ATmega", "Raspberry Pi", "RTOS", "PX4", "ROS 2", "Quanser"]
    },
    {
        category: "Communication Protocols",
        skills: ["UART", "I2C", "SPI", "ModBus", "CAN"]
    },
    {
        category: "Hardware & Electrical",
        skills: ["Altium", "OrCAD", "Multisim", "BMS Design", "Power Electronics", "Oscilloscopes", "Soldering", "Sensors", "Ansys Granta"]
    },
    {
        category: "Tools & Software",
        skills: ["Git", "Linux", "Docker", "MATLAB", "Simulink", "SolidWorks", "Autodesk Inventor", "LabVIEW", "PyTorch", "OpenCV", "Streamlit", "cMock", "pytest"]
    }
];

function Skills() {
    return (
        <>
            <h2 className="section-title">Skills</h2>
            <div className="skills-container">
                {skillGroups.map((group) => (
                    <div className="skills-section" key={group.category}>
                        <h3 className="skills-category">{group.category}</h3>
                        <div className="all-skills">
                            {group.skills.map((skill) => (
                                <Skill key={skill} title={skill} />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </>
    )
}

export default Skills;
