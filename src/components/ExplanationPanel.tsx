import { Copy, Check, FileText, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import ReactMarkdown from "react-markdown";

interface ExplanationPanelProps {
  explanation: string;
  isLoading: boolean;
}

export function ExplanationPanel({ explanation, isLoading }: ExplanationPanelProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(explanation);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (isLoading) {
    return (
      <div className="bg-card border border-border rounded-lg p-8 min-h-[300px] flex flex-col items-center justify-center">
        <div className="flex items-center gap-3 mb-4">
          <FileText className="w-5 h-5 text-primary" />
          <span className="text-base font-medium text-foreground">Analyzing Code</span>
        </div>
        <div className="typing-indicator flex gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
          <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
          <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
        </div>
      </div>
    );
  }

  if (!explanation) {
    return (
      <div className="bg-card border border-border rounded-lg p-8 min-h-[300px] flex flex-col items-center justify-center">
        <BookOpen className="w-10 h-10 mb-4 text-muted-foreground opacity-60" />
        <p className="text-center text-muted-foreground text-sm max-w-sm">
          Paste your code and click <strong className="text-foreground font-medium">"Analyze Code"</strong> to receive a detailed explanation
        </p>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-border bg-secondary/30">
        <div className="flex items-center gap-2.5">
          <FileText className="w-4 h-4 text-primary" />
          <h3 className="font-medium text-foreground">Analysis Result</h3>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleCopy}
          className="text-muted-foreground hover:text-foreground"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 mr-2 text-primary" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 mr-2" />
              Copy
            </>
          )}
        </Button>
      </div>
      <div className="p-5 prose prose-invert max-w-none">
        <ReactMarkdown
          components={{
            h1: ({ children }) => <h1 className="text-xl font-bold text-foreground mb-4">{children}</h1>,
            h2: ({ children }) => <h2 className="text-lg font-semibold text-foreground mt-6 mb-3">{children}</h2>,
            h3: ({ children }) => <h3 className="text-base font-medium text-foreground mt-4 mb-2">{children}</h3>,
            p: ({ children }) => <p className="text-muted-foreground leading-relaxed mb-4">{children}</p>,
            ul: ({ children }) => <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-4">{children}</ul>,
            ol: ({ children }) => <ol className="list-decimal list-inside space-y-2 text-muted-foreground mb-4">{children}</ol>,
            li: ({ children }) => <li className="text-muted-foreground">{children}</li>,
            code: ({ children, className }) => {
              const isInline = !className;
              if (isInline) {
                return <code className="px-1.5 py-0.5 rounded bg-code-bg text-primary font-mono text-sm">{children}</code>;
              }
              return <code className="block p-4 rounded-lg bg-code-bg font-mono text-sm overflow-x-auto">{children}</code>;
            },
            pre: ({ children }) => <pre className="bg-code-bg rounded-lg overflow-x-auto mb-4">{children}</pre>,
            strong: ({ children }) => <strong className="text-foreground font-semibold">{children}</strong>,
          }}
        >
          {explanation}
        </ReactMarkdown>
      </div>
    </div>
  );
}
