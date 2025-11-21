import "./styles/Console.css";

export default function Console() {
    return (
        <div className="console">
            <textarea className="console-textarea" placeholder="Console output..." disabled></textarea>
        </div>
    );
}