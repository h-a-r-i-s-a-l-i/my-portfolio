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

function Skills() {
    const technicalSkills = [
        "AI", "Altium", "Ansys Granta", "Arduino", "Assembly", "Autodesk Inventor", 
        "ARM", "Bash", "C", "C++", "C#", "CSS", "Deep Learning", "Docker",
        "Dynamic Modelling", "Elixir", "Flex Pde", "Git", "HTML", "HVAC", 
        "Java", "LaTeX", "Linux", "Machine Learning", "Maple", "MATLAB",
        "Microsoft Office", "Microsoft Visual Studio", "ModBus", "Multisim", 
        "Oscilliscopes", "Object-Oriented Programming", "Orcad", "Pheonix LiveView",
        "PrusaSlicer", "Python", "PyTorch", "Quanser", "Raspberry PI", "ROS", 
        "RTOS", "Sensors", "SIMULINK", "SOLIDWORKS", "SQL", "Streamlit.py", "Unity"
    ];

    const specializations = [
        "Cybernetics", "Embedded Systems Design", 
        "Data Structures and Algorithms", "Hardware Integration"
    ];

    return (
        <>
            <h2>Skills</h2>
            <div className="skills-section">
                <h3 className="skills-category">Technical Skills</h3>
                <div className="all-skills">
                    {technicalSkills.map((skill, index) => (
                        <Skill key={index} title={skill} />
                    ))}
                </div>
            </div>
            <div className="skills-section">
                <h3 className="skills-category">Specializations</h3>
                <div className="all-skills">
                    {specializations.map((skill, index) => (
                        <Skill key={index} title={skill} />
                    ))}
                </div>
            </div>
        </>
    )
}

export default Skills;