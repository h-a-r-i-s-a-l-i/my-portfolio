import "./css/Contact.css";
import { FaLinkedin, FaGithub, FaEnvelope, FaYoutube } from 'react-icons/fa';

function Contact() {
    return (
        <div>
            <h2 className="section-title">Contact</h2>
            <div className="social-icons">
                <a aria-label="LinkedIn" title="LinkedIn" href="https://www.linkedin.com/in/haris-ali-4aa252295/" target="_blank" rel="noopener noreferrer">
                    <FaLinkedin />
                </a>
                <a aria-label="GitHub" title="GitHub" href="https://github.com/h-a-r-i-s-a-l-i" target="_blank" rel="noopener noreferrer">
                    <FaGithub />
                </a>
                <a aria-label="Email" title="Email" href="mailto:harisali2533@gmail.com">
                    <FaEnvelope />
                </a>
                <a aria-label="YouTube" title="YouTube" href="https://www.youtube.com/@thecoolcadguy" target="_blank" rel="noopener noreferrer">
                    <FaYoutube />
                </a>
            </div>
        </div>

    )
}

export default Contact;