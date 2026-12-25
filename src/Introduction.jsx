import "./css/Introduction.css";
import Haris from "./assets/Haris.png";


function Introduction() {
    return (
        <>
            <div className="intro">
                <div className="intro-text">
                    <p className="me">Greetings!</p>
                    <p className="me">My name is Haris Ali.</p>
                    <p className="me">Mechatronics Engineering student at McMaster University (B.Eng. Co-op, expected April 2028) and embedded firmware engineer.</p>
                    <p className="me">I build firmware, robots, and circuits, from STM32 and PX4 flight stacks to underwater vehicles.</p>
                </div>
            </div>
        </>
    )
}

export default Introduction;