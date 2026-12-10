import "./css/Resume.css";

function ResumeLink({ title, ...linkProps }) {
    return (
        <a className="button" {...linkProps}>
            <div className="circle" />
            <p className="skills-title">{title}</p>
        </a>
    )
}

function Resume() {
    return (
        <>
            <h2 className="section-title">Resume</h2>
            <div className="resume-buttons-div">
                <ResumeLink title="Preview" href="/Resume.pdf" target="_blank" rel="noopener noreferrer" />
                <ResumeLink title="Download" href="/Resume.pdf" download="Haris_Ali_Resume.pdf" />
            </div>
        </>
    )
}

export default Resume;
