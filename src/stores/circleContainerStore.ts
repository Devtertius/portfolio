import { HoverItems } from '../utils/constants';
import { create } from 'zustand';
import  zukeeper  from 'zukeeper';

type HoverState = {
  hoverItem: HoverItems;
  hovering: boolean;
};

type CircleContainerStore = {
  hoverState: HoverState;
  setHoverState: (state: HoverState) => void;
};

export const useCircleContainerStore = create<CircleContainerStore>()(
  zukeeper((set : (partial : Partial<CircleContainerStore>) => void) => ({
    hoverState: {
      hoverItem: HoverItems.NONE,
      hovering: false,
    },
    setHoverState: (state: HoverState) => set({ hoverState: state }),
  }))
);

(window as { store?: typeof useCircleContainerStore }).store = useCircleContainerStore;