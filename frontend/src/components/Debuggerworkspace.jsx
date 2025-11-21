import Assembly from "./ui/Assembly";
import Editor from "./ui/Editor";
import Console from "./ui/Console";
import TabPanels from "./ui/TabPanels";

import "./styles/Debuggerworkspace.css";


export default function DebuggerWorkspace() {
    return (
        <div className="debugger-workspace">
            <div className="editor-container">
                <Editor />
            </div>

            <div className="assembly-container">
                <Assembly />
            </div>

            <div className="tab-panels-container">
                <TabPanels />
            </div>

            <div className="console-container">
                <Console />
            </div>
        </div>
    );
}