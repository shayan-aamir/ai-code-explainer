import { useState, useCallback } from "react";
import { Code2, FileCode, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CodeEditor } from "@/components/CodeEditor";
import { LanguageSelector } from "@/components/LanguageSelector";
import { ExplanationPanel } from "@/components/ExplanationPanel";
import { UsageCounter } from "@/components/UsageCounter";
import { toast } from "sonner";

const SAMPLE_CODE: Record<string, string> = {
  cpp: `#include <iostream>
using namespace std;

int main() {
    int arr[5] = {1, 2, 3, 4, 5};
    int sum = 0;
    
    for(int i = 0; i <= 5; i++) {  // Bug: should be i < 5
        sum += arr[i];
    }
    
    cout << "Sum: " << sum << endl;
    return 0;
}`,
  python: `def find_average(numbers):
    total = 0
    for num in numbers:
        total += num
    return total / len(numbers)  # Bug: no check for empty list

result = find_average([])
print(f"Average: {result}")`,
  javascript: `function fetchUserData(userId) {
  fetch('/api/users/' + userId)
    .then(response => response.json())
    .then(data => {
      console.log(data.name)  // No error handling
    })
}

fetchUserData(null)  // Passing null`,
  typescript: `interface User {
  id: number;
  name: string;
  email?: string;
}

function greetUser(user: User): string {
  return \`Hello, \${user.email.toUpperCase()}!\`;  // Bug: email might be undefined
}

const user: User = { id: 1, name: "John" };
console.log(greetUser(user));`,
};

const DAILY_LIMIT = 5;

export default function Index() {
  const [language, setLanguage] = useState("javascript");
  const [code, setCode] = useState("");
  const [explanation, setExplanation] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [remaining, setRemaining] = useState<number | null>(null);

  const handleExplain = useCallback(async () => {
    if (!code.trim()) {
      toast.error("Code input required", {
        description: "Please enter or paste code to analyze.",
      });
      return;
    }

    setIsLoading(true);
    setExplanation("");

    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/explain-code`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
          },
          body: JSON.stringify({ code, language }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 429) {
          if (data.type === "app_rate_limit") {
            setRemaining(0);
            toast.error("Daily limit reached", {
              description: "You have used all 5 daily requests. Please try again tomorrow.",
            });
          } else {
            toast.error("Service temporarily unavailable", {
              description: "The AI service is currently busy. Please try again in a moment.",
            });
          }
        } else if (response.status === 402) {
          toast.error("Service unavailable", {
            description: "AI service credits have been exhausted. Please try again later.",
          });
        } else {
          toast.error("Analysis failed", {
            description: data.error || "Unable to analyze the code. Please try again.",
          });
        }
        // Update remaining count from error response if available
        if (typeof data.remaining === "number") {
          setRemaining(data.remaining);
        }
        return;
      }

      setExplanation(data.explanation);
      // Always update remaining count if provided, or set to initial value
      if (typeof data.remaining === "number") {
        setRemaining(data.remaining);
      } else if (remaining === null) {
        // Set initial remaining count if not already set
        setRemaining(DAILY_LIMIT - 1);
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("Network error", {
        description: "Unable to connect to the service. Please check your internet connection.",
      });
    } finally {
      setIsLoading(false);
    }
  }, [code, language]);

  const loadSample = () => {
    const sampleCode = SAMPLE_CODE[language];
    if (!sampleCode) {
      toast.error("Example not available", {
        description: `No example code available for ${language.toUpperCase()}.`,
      });
      return;
    }
    setCode(sampleCode);
    setExplanation("");
    toast.success("Example code loaded", {
      description: `A ${language.toUpperCase()} code sample has been loaded into the editor.`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                <Code2 className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h1 className="font-semibold text-lg text-foreground">
                  Code Explainer
                </h1>
                <p className="text-xs text-muted-foreground">AI-Powered Code Analysis</p>
              </div>
            </div>
            <UsageCounter remaining={remaining} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Panel - Code Input */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <LanguageSelector
                  value={language}
                  onChange={(val) => {
                    setLanguage(val);
                    setCode("");
                    setExplanation("");
                  }}
                  disabled={isLoading}
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={loadSample}
                  disabled={isLoading}
                  className="text-muted-foreground"
                >
                  Load Example
                </Button>
              </div>
            </div>

            <CodeEditor
              code={code}
              onChange={setCode}
              language={language}
              disabled={isLoading}
            />

            <Button
              onClick={handleExplain}
              disabled={isLoading || !code.trim()}
              className="w-full h-11 text-base font-medium"
              size="lg"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Analyzing Code
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <FileCode className="w-4 h-4" />
                  Analyze Code
                </span>
              )}
            </Button>

            {/* Info Notice */}
            <div className="flex items-start gap-3 p-4 rounded-lg bg-card border border-border">
              <AlertCircle className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-medium text-foreground mb-1.5">How It Works</p>
                <p className="text-muted-foreground leading-relaxed">
                  Paste your code snippet, select the programming language, and receive a detailed explanation with potential issues and improvement recommendations.
                </p>
              </div>
            </div>
          </div>

          {/* Right Panel - Explanation */}
          <div>
            <ExplanationPanel explanation={explanation} isLoading={isLoading} />
          </div>
        </div>
      </main>

    </div>
  );
}
