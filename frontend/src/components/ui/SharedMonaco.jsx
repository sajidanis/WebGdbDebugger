export let monacoInstance = null;
export let modelsInitialized = false;
export let codeModel = null;
export let disasmModel = null;


export function initMonaco(monaco){

    if (!monaco) return;
    if(monacoInstance) return monacoInstance;  

    if (!modelsInitialized){

        codeModel = monaco.editor.createModel(
            "// Write your C/C++ code here",
            "cpp",
        );

        disasmModel = monaco.editor.createModel(
            "; Disassembly will appear here",
            "asm",
        );
        modelsInitialized = true;
    }

    monaco.editor.defineTheme("custom-dark", {
        base: "vs-dark",
        inherit: true,
        rules: [
            { token: "", background: "1e1e1e", foreground: "d4d4d4" },
            { token: "comment", foreground: "6A9955" },
            { token: "keyword", foreground: "569CD6" },
            { token: "string", foreground: "CE9178" }
        ],
        colors: {
            "editor.background": "#1e1e1e",
            "editorGutter.background": "#1e1e1e",
            "editorLineNumber.foreground": "#858585"
        },
    });
    
    monaco.editor.setTheme("custom-dark");

    monacoInstance = monaco;
    return monacoInstance;
}

export function getMonaco() {
    if(!monacoInstance) {
        console.warn("Monaco instance not initialized yet!");
        return null;
    }
    return monacoInstance;
}

export function getCodeModel() {
    return codeModel;
}

export function getDisasmModel() {
    return disasmModel;
}