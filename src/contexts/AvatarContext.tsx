import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from "react";
import { TOUR_STOPS, TourStop } from "@/lib/avatarTourData";

type NavigatorFn = (sectionId: string) => void;

interface AvatarContextType {
  isTourActive: boolean;
  currentStepIndex: number;
  currentStep: TourStop;
  totalSteps: number;
  isMuted: boolean;
  isSpeaking: boolean;
  isDocked: boolean;
  isExpanded: boolean;
  activeMood: "idle" | "talking" | "pointing" | "celebrating" | "thinking";
  startTour: () => void;
  endTour: () => void;
  nextStep: () => void;
  prevStep: () => void;
  goToStep: (index: number) => void;
  goToSection: (sectionId: string) => void;
  toggleMute: () => void;
  toggleExpanded: () => void;
  setIsExpanded: (expanded: boolean) => void;
  setIsDocked: (docked: boolean) => void;
  registerNavigator: (navigator: NavigatorFn) => () => void;
  speak: (text: string) => void;
  stopSpeaking: () => void;
}

const AvatarContext = createContext<AvatarContextType | undefined>(undefined);

export const AvatarProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isTourActive, setIsTourActive] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("avatar_muted");
      return saved !== null ? saved === "true" : true; // Default muted for pleasant UX
    }
    return true;
  });
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isDocked, setIsDocked] = useState(false);
  const [isExpanded, setIsExpanded] = useState(true);
  const [activeMood, setActiveMood] = useState<"idle" | "talking" | "pointing" | "celebrating" | "thinking">("idle");

  const navigatorRef = useRef<NavigatorFn | null>(null);
  const speechRef = useRef<SpeechSynthesisUtterance | null>(null);

  const currentStep = TOUR_STOPS[currentStepIndex] || TOUR_STOPS[0];
  const totalSteps = TOUR_STOPS.length;

  // Audio Speech Synthesis
  const stopSpeaking = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  // Persist mute setting
  useEffect(() => {
    localStorage.setItem("avatar_muted", String(isMuted));
    if (isMuted) {
      stopSpeaking();
    }
  }, [isMuted, stopSpeaking]);

  const speak = useCallback((text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window) || isMuted) {
      return;
    }

    stopSpeaking();

    try {
      const utterance = new SpeechSynthesisUtterance(text);
      speechRef.current = utterance;
      utterance.rate = 1.05;
      utterance.pitch = 1.0;

      // Pick a clean, pleasant voice if available
      const voices = window.speechSynthesis.getVoices();
      const preferredVoice = voices.find(
        (v) =>
          v.lang.startsWith("en") &&
          (v.name.includes("Google") ||
            v.name.includes("Natural") ||
            v.name.includes("Samantha") ||
            v.name.includes("Victoria") ||
            v.name.includes("Zira"))
      ) || voices.find((v) => v.lang.startsWith("en"));

      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }

      utterance.onstart = () => {
        setIsSpeaking(true);
        setActiveMood("talking");
      };

      utterance.onend = () => {
        setIsSpeaking(false);
        setActiveMood("idle");
      };

      utterance.onerror = () => {
        setIsSpeaking(false);
        setActiveMood("idle");
      };

      window.speechSynthesis.speak(utterance);
    } catch {
      setIsSpeaking(false);
    }
  }, [isMuted, stopSpeaking]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (next) {
        stopSpeaking();
      }
      return next;
    });
  }, [stopSpeaking]);

  const registerNavigator = useCallback((fn: NavigatorFn) => {
    navigatorRef.current = fn;
    return () => {
      if (navigatorRef.current === fn) {
        navigatorRef.current = null;
      }
    };
  }, []);

  const navigateToStep = useCallback((index: number) => {
    const validIndex = Math.max(0, Math.min(index, TOUR_STOPS.length - 1));
    setCurrentStepIndex(validIndex);
    const step = TOUR_STOPS[validIndex];
    if (step && navigatorRef.current) {
      navigatorRef.current(step.sectionId);
    }
  }, []);

  const startTour = useCallback(() => {
    setIsTourActive(true);
    setIsExpanded(true);
    navigateToStep(0);
  }, [navigateToStep]);

  const endTour = useCallback(() => {
    setIsTourActive(false);
    stopSpeaking();
  }, [stopSpeaking]);

  const nextStep = useCallback(() => {
    if (currentStepIndex < TOUR_STOPS.length - 1) {
      navigateToStep(currentStepIndex + 1);
    } else {
      endTour();
    }
  }, [currentStepIndex, navigateToStep, endTour]);

  const prevStep = useCallback(() => {
    if (currentStepIndex > 0) {
      navigateToStep(currentStepIndex - 1);
    }
  }, [currentStepIndex, navigateToStep]);

  const goToStep = useCallback((index: number) => {
    navigateToStep(index);
  }, [navigateToStep]);

  const goToSection = useCallback((sectionId: string) => {
    const foundIndex = TOUR_STOPS.findIndex(
      (s) => s.sectionId.toLowerCase() === sectionId.toLowerCase() || s.id.toLowerCase() === sectionId.toLowerCase()
    );
    if (foundIndex !== -1) {
      navigateToStep(foundIndex);
    } else if (navigatorRef.current) {
      navigatorRef.current(sectionId);
    }
  }, [navigateToStep]);

  const toggleExpanded = useCallback(() => {
    setIsExpanded((prev) => !prev);
  }, []);

  return (
    <AvatarContext.Provider
      value={{
        isTourActive,
        currentStepIndex,
        currentStep,
        totalSteps,
        isMuted,
        isSpeaking,
        isDocked,
        isExpanded,
        activeMood,
        startTour,
        endTour,
        nextStep,
        prevStep,
        goToStep,
        goToSection,
        toggleMute,
        toggleExpanded,
        setIsExpanded,
        setIsDocked,
        registerNavigator,
        speak,
        stopSpeaking,
      }}
    >
      {children}
    </AvatarContext.Provider>
  );
};

export const useAvatarGuide = () => {
  const context = useContext(AvatarContext);
  if (!context) {
    throw new Error("useAvatarGuide must be used within an AvatarProvider");
  }
  return context;
};
