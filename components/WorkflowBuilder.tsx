"use client";

import { Play, CheckCircle, Circle, Loader2 } from "lucide-react";

interface WorkflowBuilderProps {
  config: any;
  onExecute: () => void;
  isExecuting: boolean;
  executionResults: any[];
}

export default function WorkflowBuilder({
  config,
  onExecute,
  isExecuting,
  executionResults,
}: WorkflowBuilderProps) {
  if (!config) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 h-full flex items-center justify-center">
        <div className="text-center text-gray-500 dark:text-gray-400">
          <Circle className="w-16 h-16 mx-auto mb-4 opacity-20" />
          <p className="text-lg">Configure your workflow to see the preview</p>
        </div>
      </div>
    );
  }

  const workflowSteps = [
    {
      id: 1,
      title: "Input Configuration",
      description: `Topic: ${config.topic} | Niche: ${config.niche} | Tone: ${config.tone}`,
      color: "bg-blue-500",
    },
    {
      id: 2,
      title: "AI Content Generation",
      description: "Generate tweet content using AI based on your inputs",
      color: "bg-purple-500",
    },
    ...(config.includeImage
      ? [
          {
            id: 3,
            title: "AI Image Generation",
            description: "Create AI-generated image to accompany the tweet",
            color: "bg-pink-500",
          },
        ]
      : []),
    {
      id: 4,
      title: "Post Tweet",
      description: "Publish the generated content to Twitter",
      color: "bg-green-500",
    },
    {
      id: 5,
      title: "Engagement Actions",
      description: `${[
        config.engagement.like && "Like",
        config.engagement.retweet && "Retweet",
        config.engagement.comment && "Comment",
      ]
        .filter(Boolean)
        .join(", ")} on relevant tweets`,
      color: "bg-orange-500",
    },
    ...(config.dmEnabled
      ? [
          {
            id: 6,
            title: "Direct Messages",
            description: `Send DMs to ${config.dmTargets.length} target account(s)`,
            color: "bg-indigo-500",
          },
        ]
      : []),
  ];

  const getStepStatus = (stepIndex: number) => {
    if (!executionResults.length) return "pending";
    if (executionResults[stepIndex]) {
      return executionResults[stepIndex].status;
    }
    return "pending";
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
          Workflow Preview
        </h2>
        <button
          onClick={onExecute}
          disabled={isExecuting}
          className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg"
        >
          {isExecuting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Running...
            </>
          ) : (
            <>
              <Play className="w-5 h-5" />
              Execute Workflow
            </>
          )}
        </button>
      </div>

      <div className="space-y-4">
        {workflowSteps.map((step, index) => {
          const status = getStepStatus(index);
          return (
            <div
              key={step.id}
              className={`relative p-6 rounded-xl border-2 transition-all ${
                status === "completed"
                  ? "border-green-500 bg-green-50 dark:bg-green-900/20"
                  : status === "running"
                  ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20 animate-pulse"
                  : "border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700/50"
              }`}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`${step.color} text-white rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0`}
                >
                  {status === "completed" ? (
                    <CheckCircle className="w-6 h-6" />
                  ) : status === "running" ? (
                    <Loader2 className="w-6 h-6 animate-spin" />
                  ) : (
                    step.id
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                    {step.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {step.description}
                  </p>
                  {status === "running" && (
                    <div className="mt-3">
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full animate-pulse w-3/4"></div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              {index < workflowSteps.length - 1 && (
                <div className="absolute left-9 top-full w-0.5 h-4 bg-gray-300 dark:bg-gray-600 -translate-y-0"></div>
              )}
            </div>
          );
        })}
      </div>

      {executionResults.length > 0 &&
        executionResults.every((r) => r.status === "completed") && (
          <div className="mt-6 p-6 bg-green-100 dark:bg-green-900/30 border-2 border-green-500 rounded-xl">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
              <div>
                <h3 className="text-xl font-bold text-green-900 dark:text-green-100">
                  Workflow Completed Successfully!
                </h3>
                <p className="text-sm text-green-700 dark:text-green-300 mt-1">
                  All automation tasks have been executed.
                </p>
              </div>
            </div>
          </div>
        )}
    </div>
  );
}
