import { useCallback } from "react";
import Editor from "react-simple-code-editor";
import Prism from "prismjs";
import "prismjs/components/prism-python";
import "prismjs/components/prism-javascript";
import "prismjs/components/prism-typescript";
import "prismjs/components/prism-c";
import "prismjs/components/prism-cpp";

interface CodeEditorProps {
  code: string;
  onChange: (code: string) => void;
  language: string;
  disabled?: boolean;
}

const languageMap: Record<string, Prism.Grammar> = {
  cpp: Prism.languages.cpp,
  python: Prism.languages.python,
  javascript: Prism.languages.javascript,
  typescript: Prism.languages.typescript,
};

export function CodeEditor({ code, onChange, language, disabled }: CodeEditorProps) {
  const highlight = useCallback(
    (code: string) => {
      const grammar = languageMap[language] || Prism.languages.javascript;
      return Prism.highlight(code, grammar, language);
    },
    [language]
  );

  return (
    <div className="code-container rounded-lg overflow-hidden">
      <Editor
        value={code}
        onValueChange={onChange}
        highlight={highlight}
        padding={20}
        disabled={disabled}
        className="code-editor font-mono text-sm leading-relaxed min-h-[300px]"
        style={{
          fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
          fontSize: 14,
          lineHeight: 1.6,
          backgroundColor: "transparent",
        }}
        textareaClassName="outline-none"
        placeholder="// Paste your code here..."
      />
    </div>
  );
}
