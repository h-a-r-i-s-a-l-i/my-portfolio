import "./css/Contact.css";
import { FaLinkedin, FaGithub, FaEnvelope, FaYoutube } from 'react-icons/fa';

function Contact() {
    return (
        <div>
            <h2>Contact</h2>
            <div className="social-icons">
                <a href="https://www.linkedin.com/in/haris-ali-4aa252295/" target="_blank" rel="noopener noreferrer">
                    <FaLinkedin />
                </a>
                <a href="https://github.com/h-a-r-i-s-a-l-i" target="_blank" rel="noopener noreferrer">
                    <FaGithub />
                </a>
                <a href="mailto:harisali2533@gmail.com">
                    <FaEnvelope />
                </a>
                <a href="https://www.youtube.com/@thecoolcadguy" target="_blank" rel="noopener noreferrer">
                    <FaYoutube />
                </a>
            </div>
        </div>

    )
}

export default Contact;