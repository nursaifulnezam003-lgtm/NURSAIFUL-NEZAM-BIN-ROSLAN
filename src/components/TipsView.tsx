import React from "react";
import { Lightbulb, ShieldCheck, AlertOctagon, HelpCircle, AlertTriangle, ShieldCheck as ShieldIcon, Fingerprint, EyeOff, Globe } from "lucide-react";

const TIPS = [
  {
    icon: <ShieldCheck className="text-safe" />,
    title: "Enable 2FA Everywhere",
    description: "Two-factor authentication adds a critical layer of defense, especially for bank and email accounts."
  },
  {
    icon: <AlertTriangle className="text-suspicious" />,
    title: "Urgency is a Red Flag",
    description: "Scammers use artificial panic (e.g., 'Account frozen!') to make you act without thinking. Real banks never do this via SMS."
  },
  {
    icon: <EyeOff className="text-primary" />,
    title: "Never Share OTP",
    description: "One-Time Passwords are keys to your account. No official bank officer will ever ask for your OTP or TAC code."
  },
  {
    icon: <Globe className="text-secondary" />,
    title: "Verify Website URLs",
    description: "Always double check for slight misspellings in domain names like 'maybank2u-secure.com' instead of the real site."
  }
];

export default function TipsView() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="space-y-2">
        <h2 className="text-display-lg font-bold text-on-surface">Prevention Tips</h2>
        <p className="text-body-lg text-on-surface-variant">Stay one step ahead with these proven security practices.</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {TIPS.map((tip, i) => (
          <div key={i} className="bg-white border border-outline-variant p-6 rounded-2xl flex items-start gap-5 shadow-sm">
            <div className="p-3 bg-surface-container rounded-2xl shrink-0">
               {tip.icon}
            </div>
            <div className="space-y-1">
              <h3 className="text-headline-sm font-bold text-on-surface">{tip.title}</h3>
              <p className="text-body-md text-on-surface-variant leading-relaxed">{tip.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-primary text-white p-8 rounded-3xl space-y-6 relative overflow-hidden">
        <div className="space-y-2 relative z-10">
          <h3 className="text-headline-md font-bold">Suspect a scam?</h3>
          <p className="opacity-90">Call the National Scam Response Centre (NSRC) immediately at <span className="font-bold underline">997</span>.</p>
        </div>
        <button className="bg-white text-primary font-bold px-6 py-3 rounded-xl relative z-10 hover:bg-opacity-90 transition-all">
          Report now
        </button>
        <Fingerprint className="absolute -right-10 -bottom-10 w-48 h-48 opacity-10" />
      </div>
    </div>
  );
}
