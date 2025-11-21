import {useState} from "react";

import "./styles/TabPanels.css";

export default function TabPanels() {
    const [activeTab, setActiveTab] = useState(0);

    const tabs = [
        { id: 0, title: "Functions"},
        { id: 1, title: "Variables"},
        { id: 2, title: "Registers"},
        { id: 3, title: "Stack Frames"},
        { id: 4, title: "Call Stack"},
        { id: 5, title: "Memory"},
        { id: 6, title: "Breakpoints"},
    ];

    const activeTabContent = [
        <FunctionsView />,
        <VariablesView />,
        <RegistersView />,
        <StackFramesView />,
        <CallStackView />,
        <MemoryView />,
        <BreakpointsView />
    ]

    return (
        <div className="tab-panels">
            <div className="tab-headers">
                {tabs.map( (tab) => 
                     <button key={tab.id} className={`tab-header-button ${activeTab === tab.id ? "active" : ""}`} onClick={() => setActiveTab(tab.id)}>
                        {tab.title}
                    </button>
                )}
            </div>

            <div className="tab-content">
                {activeTabContent[activeTab]}
            </div>

        </div>
    );
}

function FunctionsView() {
    return <pre>"Function viewer</pre>
}

function VariablesView() {
    return <pre>"Variable viewer</pre>
}

function RegistersView() {
    return <pre>"Registers viewer</pre>
}

function StackFramesView() {
    return <pre>"Stack Frames viewer</pre>
}

function CallStackView() {
    return <pre>"Call Stack viewer</pre>
}

function MemoryView() {
    return <pre>"Memory viewer</pre>
}

function BreakpointsView() {
    return <pre>"Breakpoints viewer</pre>
}