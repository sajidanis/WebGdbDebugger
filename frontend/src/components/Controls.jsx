import React, { useState } from "react";
import { Play, Pause, Square, RotateCcw, StepForward, ArrowDownToLine } from 'lucide-react';

import "./styles/Controls.css";

export default function Controls() {

    const [status, setStatus] = useState("Ready");

    function updateStatus() {
        setStatus("Paused");
        if (status === "Paused") {
            setStatus("Running");
        }
    }

    

    // Placeholders for control buttons 
    // Start Debugging, Step, Next, Step Ins, Next Ins, Continue, Stop, Restart
    return (
        <div className="controls-container">
            <div className="debug-controls">
                <button onClick={updateStatus}>
                    <Play size={16} fill="beige" className="icon"/>
                    {status !== "Paused" ? "Start Debugging" : "Continue"}
                </button>

                <div className="vertical-spacer" />

                {/* <button>
                    <StepForward size={18} className="icon" />
                    Step
                </button>

                <button>
                    <ArrowDownToLine size={18} className="icon" />
                    Next
                </button> */}

                <button><StepForward size={18} className="icon" /> Step Over</button>
                <button><ArrowDownToLine size={18} className="icon" />Step Into</button>
                <div className="vertical-spacer" />
                <button><Square size={18} className="icon" /> Stop</button>
                <button><RotateCcw size={18} className="icon" /> Restart</button>
            </div>
            <div className="ip-status">
                <span className="ip-label">IP :</span>
                <span className="ip-value">0x0040156c</span>
            </div>
        </div>
    );
}