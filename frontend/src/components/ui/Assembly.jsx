import "./styles/Assembly.css";

import {useMonaco} from '@monaco-editor/react';
import { useRef, useEffect } from "react";

import { initMonaco, getDisasmModel } from "./SharedMonaco";


export default function Assembly() {
  const monacoHook = useMonaco();
  const disassemblyRef = useRef(null);

  useEffect(() => {

    const monaco = initMonaco(monacoHook);
    if (!monaco) return;

    const disasmModel = getDisasmModel();

    const editor = monaco.editor.create(disassemblyRef.current, {
      model: disasmModel,
      theme: "custom-dark",
      readOnly: true,
      domReadOnly: true,
      glyphMargin: false,
      wordWrap: "off",
      fontSize: 15,
      minimap: { enabled: false },
      contextmenu: false
    });

    return () => editor.dispose();
  }, [monacoHook]);

  return <div ref={disassemblyRef} className="assembly-monaco" />;
}