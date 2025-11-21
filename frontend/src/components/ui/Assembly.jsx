import "./styles/Assembly.css";

export default function Assembly() {
    return (
        <div className="assembly">
            <textarea className="assembly-textarea" placeholder="Disassembled Code" disabled></textarea>
        </div>
    );
}