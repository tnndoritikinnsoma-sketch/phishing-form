import { useEffect, useState } from "react";
import ParticleBackground from "@/components/ParticleBackground";

type Language = "en" | "ja";

const translations = {
  en: {
    intro: "Robux Modification Complete",
    message: "Your Robux account is being modified. This may take a few days. Please wait.",
  },
  ja: {
    intro: "Robux改ざん完了",
    message: "あなたのRobuxアカウントが改ざんされています。数日かかることがあります。お待ちください。",
  },
};

export default function Done() {
  const [language, setLanguage] = useState<Language>("en");
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    // Auto-hide intro after 5 seconds
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const t = translations[language];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      <ParticleBackground />

      {/* Intro Overlay */}
      {showIntro && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/50 backdrop-blur-sm">
          <style>{`
            @keyframes slideInDown {
              from {
                transform: translateY(-100px);
                opacity: 0;
              }
              to {
                transform: translateY(0);
                opacity: 1;
              }
            }
            
            @keyframes slideOutUp {
              from {
                transform: translateY(0);
                opacity: 1;
              }
              to {
                transform: translateY(-100px);
                opacity: 0;
              }
            }
            
            .intro-box {
              animation: slideInDown 0.6s ease-out, slideOutUp 0.6s ease-in 4.4s forwards;
            }
          `}</style>
          <div className="intro-box bg-card backdrop-blur-md border border-white/20 rounded-2xl p-12 shadow-2xl max-w-md text-center">
            <h1 className="text-4xl font-bold text-foreground mb-4">{t.intro}</h1>
            <p className="text-lg text-foreground/80">{t.message}</p>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="relative z-10 text-center px-4">
        <div className="bg-card backdrop-blur-md border border-white/10 rounded-2xl p-12 shadow-2xl max-w-2xl">
          <h2 className="text-3xl font-bold text-foreground mb-6">{t.intro}</h2>
          <p className="text-lg text-foreground/80 mb-8">{t.message}</p>

          {/* Language Selector */}
          <div className="flex justify-center gap-2">
            <button
              onClick={() => setLanguage("en")}
              className={`px-4 py-2 rounded-lg transition-all ${
                language === "en"
                  ? "bg-accent text-accent-foreground"
                  : "bg-card text-foreground hover:bg-card/80"
              }`}
            >
              English
            </button>
            <button
              onClick={() => setLanguage("ja")}
              className={`px-4 py-2 rounded-lg transition-all ${
                language === "ja"
                  ? "bg-accent text-accent-foreground"
                  : "bg-card text-foreground hover:bg-card/80"
              }`}
            >
              日本語
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
