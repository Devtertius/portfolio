import { HoverItemsLabels } from '../../utils/constants';
import type { ReactElement } from 'react';
import { useCircleContainerStore } from '../../stores/circleContainerStore';

type CTextContainerProps = {
  text: string;
};

const CircleContainerText = ({ text }: CTextContainerProps): ReactElement => {
    const hoverState = useCircleContainerStore((state) => state.hoverState);
  return (
    <>
      <div 
        style={styles.cTextWrapper}
        className={`cText-wrapper ${HoverItemsLabels[hoverState.hoverItem] !== text && hoverState.hovering ? 'hover-active' : ''}`}
      >
        <h3 data-text={text}>{text}</h3>
      </div>

      <style>{`
        .hover-active {
          opacity: 0;
        }

        .cText-wrapper h3 {
          letter-spacing: 5px;
          position: relative;
          font-size: 96px;
          font-family: var(--primary-font);
          // color: var(--quaternary-color);
          color: #F4F4F4;
          text-shadow: 
            3px 3px 3px rgba(184, 184, 184, 1),
            -3px -3px 4px rgba(255, 255, 255, 1);
          transition: text-shadow 0.5s ease-in-out, color 0.5s ease-in-out;
        }

        .cText-wrapper h3::after {
          content: attr(data-text);
          position: absolute;
          left: 3px;
          right: 0;
          top: 3px;
          bottom: 0;
          // color: var(--tertiary-color);
          color: #F4F4F4;
          font-size: 96px;
          font-family: var(--primary-font);
          -webkit-background-clip: text;
          -moz-background-clip: text;
          background-clip: text;
          text-shadow: 
            3px 3px 3px rgba(255, 255, 255, 1),
            -3px -3px 4px rgba(184, 184, 184, 1);
          opacity: 0;
          transition: opacity 1s ease-in-out;
        }

        .cbutton-wrapper:hover .cText-wrapper h3::after {
          opacity: 1 !important;
        }

        .cbutton-wrapper:hover .cText-wrapper h3 {
          color: transparent;
          text-shadow: none;
        }
      `}</style>
    </>
  );
};

const styles = {
  cTextWrapper: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    width: '100%',
    opacity: 1,
    transition: 'opacity 0.5s ease-in-out',
  },
};

export default CircleContainerText;