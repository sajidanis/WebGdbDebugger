import "./styles/Editor.css";
import {useMonaco} from '@monaco-editor/react';

import { initMonaco, getCodeModel} from "./SharedMonaco";

import { useRef, useEffect } from "react";


let breakpoints = new Set();
let decorations = [];

function toggleBreakpointDecoration(monaco, editor, line) {
    if(breakpoints.has(line)) {
        breakpoints.delete(line);
    } else {
        breakpoints.add(line);
    }

    decorations = editor.deltaDecorations(decorations,
        Array.from(breakpoints).map(line => ({
            range: new monaco.Range(line, 1, line, 1),
            options: {
                isWholeLine: false,
                // linesDecorationsClassName: 'myBreakpoint',
                glyphMarginClassName: 'breakpoint-glyph'
            }
        }))
    );
}

export default function CodeEditor() {
    
    const monacoHook = useMonaco();
    const editorRef = useRef(null);
    useEffect(() => {
        const monaco = initMonaco(monacoHook);

        if (!monaco) return;

        // make sure models exist
        const codeModel = getCodeModel();

        const editor = monaco.editor.create(editorRef.current, {
            model: codeModel,
            theme: "custom-dark",
            glyphMargin: true,
            fontSize: 16,
            minimap: { enabled: false },
            lineNumbers: 'on',
            renderLineHighlight: 'all',
            lineNumbersMinChars: 2,
            lineDecorationsWidth: 0,
        });

        editor.onMouseDown((e) => {
        const type = e.target.type;

        if (
            type === monaco.editor.MouseTargetType.GUTTER_GLYPH_MARGIN ||
            type === monaco.editor.MouseTargetType.GUTTER_LINE_NUMBERS ||
            type === monaco.editor.MouseTargetType.GUTTER_LINE_DECORATIONS
        ) {
            const line = e.target.position.lineNumber;
            toggleBreakpointDecoration(monaco, editor, line);
        }
        });

        return () => editor.dispose();
    }, [monacoHook]);

    return <div ref={editorRef} className="code-editor-monaco" />;
}