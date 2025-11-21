import { Bug } from "lucide-react";
import "./styles/Header.css";

export default function Header() {

    const status = "Ready"; // Possible values: "ready", "running", "finished"

    return (
        <header className="header">
            <div className="title-container">
                <div className="logo">
                    <Bug size={40} color="#eceff1ff" />
                </div>

                <div className="title">
                    <h1>GDB Debugger</h1>
                    <p>Visual Step-by-Step debugging</p>
                </div>
            </div>
            

            <div className={`status-color-${status.toLowerCase()} status-indicator`}>
                <span className="status-label"></span>
                <span className="status-value">{status}</span>
            </div>
        </header>
    );
}