import { useEffect, useState } from "react";

interface FloatingMessageProps {
  isVisible: boolean;
  language: "en" | "ja";
}

const messages = {
  en: "Roblox is being modified. This may take a few days. Please wait.",
  ja: "ロバックスを改ざんしています。数日かかることがあります。お待ちください。",
};

export default function FloatingMessage({
  isVisible,
  language,
}: FloatingMessageProps) {
  const [opacity, setOpacity] = useState(0);

  useEffect(() => {
    if (isVisible) {
      setOpacity(1);
    }
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-50">
      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        
        @keyframes fadeInOut {
          0% {
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            opacity: 0;
          }
        }
        
        .floating-message {
          animation: float 3s ease-in-out infinite, fadeInOut 8s ease-in-out forwards;
        }
      `}</style>
      <div className="floating-message text-center max-w-md px-6">
        <div className="bg-card backdrop-blur-md border border-white/20 rounded-2xl p-8 shadow-2xl">
          <p className="text-lg font-semibold text-foreground leading-relaxed">
            {messages[language]}
          </p>
        </div>
      </div>
    </div>
  );
}
