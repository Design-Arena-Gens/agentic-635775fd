"use client";

import { useState } from "react";
import { Sparkles, Image, MessageCircle, Heart, Repeat, Send } from "lucide-react";

interface ConfigFormProps {
  onSubmit: (config: any) => void;
  isExecuting: boolean;
}

export default function ConfigForm({ onSubmit, isExecuting }: ConfigFormProps) {
  const [topic, setTopic] = useState("");
  const [niche, setNiche] = useState("");
  const [tone, setTone] = useState("professional");
  const [includeImage, setIncludeImage] = useState(false);
  const [engagement, setEngagement] = useState({
    like: true,
    retweet: true,
    comment: true,
  });
  const [dmEnabled, setDmEnabled] = useState(false);
  const [dmTargets, setDmTargets] = useState("");
  const [dmMessage, setDmMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const config = {
      topic,
      niche,
      tone,
      includeImage,
      engagement,
      dmEnabled,
      dmTargets: dmTargets.split(",").map((t) => t.trim()).filter(Boolean),
      dmMessage,
      timestamp: new Date().toISOString(),
    };

    onSubmit(config);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8">
      <div className="flex items-center gap-3 mb-6">
        <Sparkles className="w-8 h-8 text-blue-600" />
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
          Workflow Configuration
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Topic */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Topic / Subject
          </label>
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition"
            placeholder="e.g., AI in healthcare, Tech trends, Marketing tips"
            required
          />
        </div>

        {/* Niche */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Niche / Industry
          </label>
          <input
            type="text"
            value={niche}
            onChange={(e) => setNiche(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition"
            placeholder="e.g., Technology, Finance, Health & Wellness"
            required
          />
        </div>

        {/* Tone */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Tone
          </label>
          <select
            value={tone}
            onChange={(e) => setTone(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition"
          >
            <option value="professional">Professional</option>
            <option value="casual">Casual</option>
            <option value="humorous">Humorous</option>
            <option value="inspirational">Inspirational</option>
            <option value="educational">Educational</option>
            <option value="provocative">Provocative</option>
          </select>
        </div>

        {/* Include AI Image */}
        <div className="flex items-center gap-3 p-4 bg-blue-50 dark:bg-gray-700 rounded-lg">
          <input
            type="checkbox"
            id="includeImage"
            checked={includeImage}
            onChange={(e) => setIncludeImage(e.target.checked)}
            className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
          />
          <label htmlFor="includeImage" className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 cursor-pointer">
            <Image className="w-5 h-5" />
            Include AI-Generated Image
          </label>
        </div>

        {/* Engagement Options */}
        <div className="space-y-3">
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
            Engagement Actions
          </label>
          <div className="space-y-2">
            <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <input
                type="checkbox"
                id="like"
                checked={engagement.like}
                onChange={(e) =>
                  setEngagement({ ...engagement, like: e.target.checked })
                }
                className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
              />
              <label htmlFor="like" className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 cursor-pointer">
                <Heart className="w-4 h-4" />
                Like relevant tweets
              </label>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <input
                type="checkbox"
                id="retweet"
                checked={engagement.retweet}
                onChange={(e) =>
                  setEngagement({ ...engagement, retweet: e.target.checked })
                }
                className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
              />
              <label htmlFor="retweet" className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 cursor-pointer">
                <Repeat className="w-4 h-4" />
                Retweet relevant content
              </label>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <input
                type="checkbox"
                id="comment"
                checked={engagement.comment}
                onChange={(e) =>
                  setEngagement({ ...engagement, comment: e.target.checked })
                }
                className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
              />
              <label htmlFor="comment" className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 cursor-pointer">
                <MessageCircle className="w-4 h-4" />
                Comment on tweets
              </label>
            </div>
          </div>
        </div>

        {/* Direct Messages */}
        <div className="space-y-3">
          <div className="flex items-center gap-3 p-4 bg-purple-50 dark:bg-gray-700 rounded-lg">
            <input
              type="checkbox"
              id="dmEnabled"
              checked={dmEnabled}
              onChange={(e) => setDmEnabled(e.target.checked)}
              className="w-5 h-5 text-purple-600 rounded focus:ring-2 focus:ring-purple-500"
            />
            <label htmlFor="dmEnabled" className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 cursor-pointer">
              <Send className="w-5 h-5" />
              Enable Direct Messages to Brands/Businesses
            </label>
          </div>

          {dmEnabled && (
            <div className="space-y-3 pl-4 border-l-2 border-purple-300 dark:border-purple-700">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Target Accounts (comma-separated)
                </label>
                <input
                  type="text"
                  value={dmTargets}
                  onChange={(e) => setDmTargets(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white text-sm"
                  placeholder="e.g., @brand1, @company2, @business3"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  DM Template
                </label>
                <textarea
                  value={dmMessage}
                  onChange={(e) => setDmMessage(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white text-sm"
                  placeholder="e.g., Hi! I'd love to discuss potential collaboration opportunities..."
                />
              </div>
            </div>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isExecuting}
          className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-4 px-6 rounded-lg transition transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg"
        >
          {isExecuting ? "Workflow Running..." : "Create Workflow"}
        </button>
      </form>
    </div>
  );
}
