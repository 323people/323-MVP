import { create } from "zustand";
import { persist } from "zustand/middleware";

interface SurveyState {
  currentStep: number;
  totalSteps: number;
  answers: Record<string, unknown>;
  sessionId: string;
  isComplete: boolean;
  isLoading: boolean;
  recommendationId: string | null;

  setAnswer: (questionId: string, answer: unknown) => void;
  nextStep: () => void;
  prevStep: () => void;
  setTotalSteps: (total: number) => void;
  setSessionId: (id: string) => void;
  setComplete: (complete: boolean) => void;
  setLoading: (loading: boolean) => void;
  setRecommendationId: (id: string | null) => void;
  reset: () => void;
}

export const useSurveyStore = create<SurveyState>()(
  persist(
    (set) => ({
      currentStep: 0,
      totalSteps: 0,
      answers: {},
      sessionId: "",
      isComplete: false,
      isLoading: false,
      recommendationId: null,

      setAnswer: (questionId, answer) =>
        set((state) => ({
          answers: { ...state.answers, [questionId]: answer },
        })),

      nextStep: () =>
        set((state) => ({
          currentStep: Math.min(state.currentStep + 1, state.totalSteps - 1),
        })),

      prevStep: () =>
        set((state) => ({
          currentStep: Math.max(state.currentStep - 1, 0),
        })),

      setTotalSteps: (total) => set({ totalSteps: total }),
      setSessionId: (id) => set({ sessionId: id }),
      setComplete: (complete) => set({ isComplete: complete }),
      setLoading: (loading) => set({ isLoading: loading }),
      setRecommendationId: (id) => set({ recommendationId: id }),

      reset: () =>
        set({
          currentStep: 0,
          totalSteps: 0,
          answers: {},
          sessionId: "",
          isComplete: false,
          isLoading: false,
          recommendationId: null,
        }),
    }),
    {
      name: "323-survey-store",
      partialize: (state) => ({
        currentStep: state.currentStep,
        answers: state.answers,
        sessionId: state.sessionId,
      }),
    }
  )
);
