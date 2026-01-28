import { create } from 'zustand';
import  zukeeper  from 'zukeeper';

type VideoStore = {
  isVideoExpanded: boolean;
  setIsVideoExpanded: (isExpanded: boolean) => void;
};

export const useVideoStore = create<VideoStore>()(
  zukeeper((set : (partial : Partial<VideoStore>) => void) => ({
    isVideoExpanded: false,
    setIsVideoExpanded: (isExpanded: boolean) => set({ isVideoExpanded: isExpanded }),
  }))
);