"use client";

import { useState } from "react";
import WorkflowBuilder from "@/components/WorkflowBuilder";
import ConfigForm from "@/components/ConfigForm";

export default function Home() {
  const [workflowConfig, setWorkflowConfig] = useState<any>(null);
  const [isExecuting, setIsExecuting] = useState(false);
  const [executionResults, setExecutionResults] = useState<any[]>([]);

  const handleConfigSubmit = (config: any) => {
    setWorkflowConfig(config);
  };

  const handleExecuteWorkflow = async () => {
    if (!workflowConfig) return;

    setIsExecuting(true);
    setExecutionResults([]);

    // Simulate workflow execution
    const steps = [
      { step: "AI Content Generation", status: "running" },
      { step: "Image Generation (if enabled)", status: "pending" },
      { step: "Post Tweet", status: "pending" },
      { step: "Engagement Actions", status: "pending" },
      { step: "Direct Messages", status: "pending" },
    ];

    for (let i = 0; i < steps.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const updatedSteps = steps.map((s, idx) => {
        if (idx < i) return { ...s, status: "completed" };
        if (idx === i) return { ...s, status: "running" };
        return s;
      });

      setExecutionResults([...updatedSteps]);
    }

    // Final update
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setExecutionResults(steps.map(s => ({ ...s, status: "completed" })));
    setIsExecuting(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Twitter AI Automation Workflow
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            n8n-style workflow builder for automated Twitter engagement with AI
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <ConfigForm
              onSubmit={handleConfigSubmit}
              isExecuting={isExecuting}
            />
          </div>

          <div>
            <WorkflowBuilder
              config={workflowConfig}
              onExecute={handleExecuteWorkflow}
              isExecuting={isExecuting}
              executionResults={executionResults}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
