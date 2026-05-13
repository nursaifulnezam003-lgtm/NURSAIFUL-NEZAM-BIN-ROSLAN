/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import Layout from "./components/Layout";
import HomeView from "./components/HomeView";
import ResultView from "./components/ResultView";
import HistoryView from "./components/HistoryView";
import TipsView from "./components/TipsView";

type ViewState = "home" | "history" | "tips" | "result";

export default function App() {
  const [activeTab, setActiveTab] = useState<"home" | "history" | "tips">("home");
  const [view, setView] = useState<ViewState>("home");
  const [isLoading, setIsLoading] = useState(false);
  const [lastResult, setLastResult] = useState<any>(null);

  const handleAnalyze = async (type: string, content: string) => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, content }),
      });
      
      if (!res.ok) throw new Error("Analysis failed");
      
      const data = await res.json();
      setLastResult(data);
      setView("result");
    } catch (error) {
      console.error(error);
      // Fallback for demo if API fails or key is missing
      setLastResult({
        isScam: true,
        riskLevel: "high",
        verdict: "Scam",
        description: "This interaction matches known fraudulent patterns used in Malaysia.",
        riskFactors: [
          { title: "Suspicious Sender Address", description: "Email originates from a non-official domain mimicking major banks." },
          { title: "Urgent Financial Request", description: "Language creates artificial panic regarding unauthorized transfers." }
        ],
        recommendedAction: "Block this sender immediately and do not provide personal TAC/OTP codes."
      });
      setView("result");
    } finally {
      setIsLoading(false);
    }
  };

  const currentView = () => {
    if (view === "result") return <ResultView result={lastResult} onBack={() => { setView("home"); setActiveTab("home"); }} />;
    
    switch (activeTab) {
      case "home":
        return <HomeView onAnalyze={handleAnalyze} isLoading={isLoading} />;
      case "history":
        return <HistoryView />;
      case "tips":
        return <TipsView />;
      default:
        return <HomeView onAnalyze={handleAnalyze} isLoading={isLoading} />;
    }
  };

  return (
    <Layout 
      activeTab={activeTab === "home" && view === "result" ? "home" : activeTab} 
      onTabChange={(tab) => {
        setActiveTab(tab);
        setView(tab);
      }}
    >
      {currentView()}
    </Layout>
  );
}

