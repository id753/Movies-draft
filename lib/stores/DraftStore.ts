import { create } from "zustand";
import { NewDraftData } from "../api";
import { persist } from "zustand/middleware";

type DraftStore = {
  draft: NewDraftData;
  setDraft: (draftReview: NewDraftData) => void;
  clearDraft: () => void;
};

const initialDraft: NewDraftData = {
  title: "",
  content: "",
  categoryId: "",
  tags: "",
};

export const useDraftStore = create<DraftStore>()(
  persist(
    (set) => ({
      draft: initialDraft,
      setDraft: (draftReview) => set(() => ({ draft: draftReview })),
      clearDraft: () => set(() => ({ draft: initialDraft })),
    }),
    {
      name: "DraftReview",
      partialize: (state) => ({ draft: state.draft }),
    }
  )
);
