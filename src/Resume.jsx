import "./css/Resume.css";

function Button({ title, onClick }) {
    return (
        <div className="button" onClick={onClick}>
            <div className="circle" />
            <p className="skills-title">{title}</p>
        </div>
    )
}

function Resume() {
    const openResume = () => {
        window.open('/Resume.pdf', '_blank');
    };

    return (
        <>
            <h2>Resume</h2>
            <div className="resume-buttons-div">
                <Button title="Preview" onClick={openResume} />
                <Button title="Download" onClick={openResume} />
            </div>
        </>
    )
}

export default Resume;