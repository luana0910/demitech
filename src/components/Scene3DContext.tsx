"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import type {
  Animation3DPreset,
  IndustryTemplateId,
  QuoteEffectItem,
} from "@/lib/effects-catalog";

export type { Animation3DPreset, QuoteEffectItem };

const EFFECTS_STORAGE_KEY = "demitech_selected_3d_effects_v1";

interface Scene3DContextType {
  is3DEnabled: boolean;
  toggle3D: (force?: boolean) => void;
  currentStage: number;
  setCurrentStage: (stage: number) => void;
  animationPreset: Animation3DPreset;
  setAnimationPreset: (preset: Animation3DPreset) => void;
  aiPromptRequest: string | null;
  openAIWithPrompt: (prompt: string) => void;
  clearAIPrompt: () => void;
  selectedEffects: QuoteEffectItem[];
  addEffectToQuote: (item: QuoteEffectItem) => void;
  removeEffectFromQuote: (id: IndustryTemplateId) => void;
  clearEffectsQuote: () => void;
  hasEffectInQuote: (id: IndustryTemplateId) => boolean;
}

const Scene3DContext = createContext<Scene3DContextType>({
  is3DEnabled: true,
  toggle3D: () => {},
  currentStage: 0,
  setCurrentStage: () => {},
  animationPreset: "scrollytelling",
  setAnimationPreset: () => {},
  aiPromptRequest: null,
  openAIWithPrompt: () => {},
  clearAIPrompt: () => {},
  selectedEffects: [],
  addEffectToQuote: () => {},
  removeEffectFromQuote: () => {},
  clearEffectsQuote: () => {},
  hasEffectInQuote: () => false,
});

export function useScene3D() {
  return useContext(Scene3DContext);
}

export function Scene3DProvider({
  children,
  initialEnable3D = true,
}: {
  children: React.ReactNode;
  initialEnable3D?: boolean;
}) {
  const [is3DEnabled, setIs3DEnabled] = useState(initialEnable3D);
  const [currentStage, setCurrentStage] = useState(0);
  const [animationPreset, setAnimationPreset] =
    useState<Animation3DPreset>("scrollytelling");
  const [aiPromptRequest, setAiPromptRequest] = useState<string | null>(null);
  const [selectedEffects, setSelectedEffects] = useState<QuoteEffectItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(EFFECTS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setSelectedEffects(parsed);
        }
      }
    } catch {
      // Ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(
        EFFECTS_STORAGE_KEY,
        JSON.stringify(selectedEffects)
      );
    } catch {
      // Ignore storage errors
    }
  }, [selectedEffects, hydrated]);

  const toggle3D = useCallback((force?: boolean) => {
    setIs3DEnabled((prev) => (typeof force === "boolean" ? force : !prev));
  }, []);

  const openAIWithPrompt = useCallback((prompt: string) => {
    setAiPromptRequest(prompt);
  }, []);

  const clearAIPrompt = useCallback(() => {
    setAiPromptRequest(null);
  }, []);

  const addEffectToQuote = useCallback((item: QuoteEffectItem) => {
    setSelectedEffects((prev) => {
      const exists = prev.some((e) => e.id === item.id);
      if (exists) {
        return prev.map((e) => (e.id === item.id ? item : e));
      }
      return [...prev, item];
    });
  }, []);

  const removeEffectFromQuote = useCallback((id: IndustryTemplateId) => {
    setSelectedEffects((prev) => prev.filter((e) => e.id !== id));
  }, []);

  const clearEffectsQuote = useCallback(() => {
    setSelectedEffects([]);
  }, []);

  const hasEffectInQuote = useCallback(
    (id: IndustryTemplateId) => selectedEffects.some((e) => e.id === id),
    [selectedEffects]
  );

  return (
    <Scene3DContext.Provider
      value={{
        is3DEnabled,
        toggle3D,
        currentStage,
        setCurrentStage,
        animationPreset,
        setAnimationPreset,
        aiPromptRequest,
        openAIWithPrompt,
        clearAIPrompt,
        selectedEffects,
        addEffectToQuote,
        removeEffectFromQuote,
        clearEffectsQuote,
        hasEffectInQuote,
      }}
    >
      {children}
    </Scene3DContext.Provider>
  );
}
