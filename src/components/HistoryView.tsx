import React from "react";
import { Search, ChevronRight, Phone, MessageSquare, Mail, Link2, ShieldAlert, ShieldCheck, AlertCircle, FolderSync } from "lucide-react";
import { cn } from "@/src/lib/utils";

interface ScanEntry {
  type: string;
  source: string;
  verdict: string;
  timestamp: string;
  isScam: boolean;
  contentHead: string;
}

const MOCK_HISTORY: ScanEntry[] = [
  {
    type: "call",
    source: "+60 1x-xxx xxxx",
    verdict: "SCAM",
    timestamp: "Just now",
    isScam: true,
    contentHead: "Incoming call from a number reported multiple times for impersonating bank officials."
  },
  {
    type: "sms",
    source: "RM0.00",
    verdict: "SUSPICIOUS",
    timestamp: "5 mins ago",
    isScam: true,
    contentHead: "Congratulations! You have won a $500 gift card. Click here to claim your prize."
  },
  {
    type: "link",
    source: "bit.ly/secure-bank",
    verdict: "SCAM",
    timestamp: "Today, 2:45 PM",
    isScam: true,
    contentHead: "Your account has been suspended. Please log in at bit.ly/secure-bank-update to verify your identity."
  },
  {
    type: "link",
    source: "official-site.com",
    verdict: "SAFE",
    timestamp: "Today, 10:15 AM",
    isScam: false,
    contentHead: "https://www.official-retailer-site.com/orders/tracking/12948102"
  }
];

export default function HistoryView() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-10">
      <div className="flex items-center justify-between">
        <h2 className="text-display-lg font-bold text-on-surface">Recently Scanned</h2>
        <button className="p-2 rounded-full hover:bg-surface-variant transition-colors">
          <Search className="w-6 h-6 text-on-surface-variant" />
        </button>
      </div>

      <div className="flex gap-6 border-b border-outline-variant">
        <button className="pb-3 border-b-2 border-primary text-primary font-bold text-label-lg">Recent</button>
        <button className="pb-3 text-on-surface-variant font-bold text-label-lg hover:text-on-surface transition-colors">All</button>
      </div>

      <section className="space-y-4">
         <div className="flex items-center justify-between">
            <h3 className="text-headline-sm font-bold">Last 24 hours</h3>
            <span className="text-label-sm text-on-surface-variant">4 scans</span>
         </div>
         
         <div className="space-y-4">
           {MOCK_HISTORY.map((scan, i) => (
             <ScanCard key={i} scan={scan} />
           ))}
         </div>
      </section>

      <section className="pt-8 space-y-4">
          <h3 className="text-headline-sm font-bold">Past Week</h3>
          <div className="grid grid-cols-1 gap-4 opacity-70 grayscale-[0.2]">
            <ScanCard 
              scan={{
                type: "email",
                source: "PayPal Service",
                verdict: "SUSPICIOUS",
                timestamp: "Yesterday",
                isScam: true,
                contentHead: "Dear Customer, we've noticed unusual activity on your PayPal account. Please review the attached document..."
              }} 
            />
          </div>
      </section>

      <div className="flex flex-col items-center text-center gap-4 py-8">
        <div className="w-20 h-20 rounded-full bg-primary-container/10 flex items-center justify-center">
          <FolderSync className="text-primary w-10 h-10" />
        </div>
        <div className="max-w-xs space-y-1">
          <h3 className="text-label-lg font-bold text-on-surface">Archive Secure</h3>
          <p className="text-label-sm text-on-surface-variant leading-relaxed">
            All your previous scans are encrypted and stored locally on this device for your privacy.
          </p>
        </div>
      </div>
    </div>
  );
}

interface ScanCardProps {
  scan: ScanEntry;
  key?: React.Key;
}

function ScanCard({ scan }: ScanCardProps) {
  const Icon = {
    call: Phone,
    sms: MessageSquare,
    email: Mail,
    link: Link2
  }[scan.type] || Link2;

  return (
    <div className="bg-white border border-outline-variant rounded-2xl p-5 space-y-4 hover:bg-surface-container-low transition-colors cursor-pointer group shadow-sm">
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-surface-container rounded-xl">
             <Icon className={cn("w-5 h-5", scan.isScam ? "text-error" : "text-safe")} />
          </div>
          <span className="text-label-lg font-bold text-on-surface">{scan.source}</span>
        </div>
        <span className={cn(
          "text-label-sm font-bold px-3 py-1 rounded-full uppercase tracking-wider",
          scan.verdict === "SAFE" ? "bg-safe text-white" : scan.verdict === "SCAM" ? "bg-error text-white" : "bg-suspicious text-white"
        )}>
          {scan.verdict}
        </span>
      </div>

      <p className="text-body-md text-on-surface-variant line-clamp-2 leading-relaxed">
        {scan.contentHead}
      </p>

      <div className="flex items-center justify-between pt-3 border-t border-outline-variant/30">
        <span className="text-label-sm text-on-surface-variant">{scan.timestamp}</span>
        <div className="flex items-center gap-1 text-primary font-bold text-label-sm group-hover:underline transition-all">
          <span>View details</span>
          <ChevronRight className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
}
