import { HoverItems, HoverItemsLabels } from '../../utils/constants';
import type { ReactElement, ReactNode } from 'react';

import { useCircleContainerStore } from '../../stores/circleContainerStore';

type CircleContainerProps = {
    children?: ReactNode;
    hoverItem: HoverItems;
};

const CircleContainer = ({ children, hoverItem }: CircleContainerProps): ReactElement => {
  const setHoverState = useCircleContainerStore((state) => state.setHoverState);

  const handleMouseEnter = () => {
    setHoverState({ hoverItem: hoverItem, hovering: true });
    console.log("HERE", HoverItemsLabels[hoverItem]);
  };

  const handleMouseLeave = () => {
    setHoverState({ hoverItem: HoverItems.NONE, hovering: false });
  };

  return (
    <>
      <div 
        style={styles.cbuttonWrapper}
        className="cbutton-wrapper"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {children}
      </div>

      <style>{`
        .cbutton-wrapper::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          border-radius: 50%;
          box-shadow: 
            inset -9px -8px 14px 0px rgba(255, 255, 255, 1),
            inset 9px 8px 15px 0px rgba(184, 184, 184, 1);
          opacity: 0;
          transition: opacity 0.5s ease-in-out;
        }

        .cbutton-wrapper:hover::after {
          opacity: 1;
        }

        .cbutton-wrapper:hover {
          box-shadow: 
            9px 8px 14px 0px rgba(184, 184, 184, 0),
            -9px -8px 15px 0px rgba(255, 255, 255, 0) !important;
        }
      `}</style>
    </>
  );
};

const styles = {
  cbuttonWrapper: {
    position: 'relative' as const,
    width: '450px',
    height: '450px',
    backgroundColor: '#F4F4F4',
    borderRadius: '50%',
    boxShadow: '9px 8px 14px 0px rgba(184, 184, 184, 1), -9px -8px 15px 0px rgba(255, 255, 255, 1)',
    transition: 'box-shadow 0.5s ease-in-out',
  },
};

export default CircleContainer;