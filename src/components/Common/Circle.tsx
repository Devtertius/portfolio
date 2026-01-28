import type { ReactElement } from 'react';

type CircleProps = {
  isClipVariant?: boolean;
};

const Circle = ({ isClipVariant = false }: CircleProps): ReactElement => {
  return (
    <>
      <div style={styles.circleWrapper} className={`circle-wrapper ${isClipVariant ? 'clip-v' : ''}`}>
        <div style={styles.circle} className="circle">
          <div style={styles.innerCircleWrapper} className="inner-circle-wrapper">
            <div style={styles.innerCircle} className="inner-circle">
              <div style={styles.innerCircle} className="inner-circle">
                <div style={styles.innerCircle} className="inner-circle">
                  <div style={styles.innerCircle} className="inner-circle">
                    <div style={styles.innerCircle} className="inner-circle">
                      <div style={styles.innerCircle} className="inner-circle">
                        <div style={styles.innerCircle} className="inner-circle" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @property --angle {
          syntax: "<angle>";
          inherits: true;
          initial-value: 0deg;
        }
        @property --csize {
          syntax: "*";
          inherits: false;
          initial-value: 60vw;
        }
        @property --csize-factor {
          syntax: "*";
          inherits: false;
          initial-value: 1vw;
        }
        @property --gradient {
          syntax: "*";
          inherits: false;
          initial-value: conic-gradient(
            from var(--angle),
            var(--main-color),
            var(--tertiary-color) var(--tertiary-color)
          );
        }

        .circle::after {
          content: "";
          position: absolute;
          width: calc(var(--csize) - var(--csize-factor));
          height: calc(var(--csize) - var(--csize-factor));
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          border-radius: 50%;
          z-index: -1;
        }
        .circle::before {
          content: "";
          position: absolute;
          width: calc(var(--csize) - var(--csize-factor));
          height: calc(var(--csize) - var(--csize-factor));
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          border-radius: 50%;
          background-color: var(--main-color);
        }

        .circle:hover {
          background-image: conic-gradient(
            from var(--angle),
            var(--main-color),
            var(--tertiary-color),
            var(--tertiary-color)
          );
          animation: autoRotate 5s linear infinite;
        }
        .circle:hover::after {
          background-image: conic-gradient(
            from var(--angle),
            var(--main-color),
            var(--tertiary-color),
            var(--tertiary-color)
          );
        }

        .circle::after,
        .inner-circle::after {
          filter: blur(60px);
        }

        .inner-circle::after {
          content: "";
          position: absolute;
          width: calc(100% - 20px);
          height: calc(100% - 20px);
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          border-radius: 50%;
          z-index: -1;
        }
        .inner-circle::before {
          content: "";
          position: absolute;
          width: calc(100% - 10px);
          height: calc(100% - 10px);
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          border-radius: 50%;
          background-color: var(--main-color);
        }

        .inner-circle:hover {
          background-image: conic-gradient(
            from var(--angle),
            var(--main-color),
            var(--tertiary-color),
            var(--tertiary-color)
          );
        }
        .inner-circle:hover::after {
          background-image: conic-gradient(
            from var(--angle),
            var(--main-color),
            var(--tertiary-color),
            var(--tertiary-color)
          );
        }

        /* clip variant */
        .clip-v .circle {
          background-image: conic-gradient(
            from var(--angle),
            var(--main-color),
            var(--Quaternary-color),
            var(--Quaternary-color)
          );
          animation: autoRotate 5s linear infinite;
        }
        .clip-v .circle:hover::after {
          background-image: conic-gradient(
            from var(--angle),
            var(--main-color),
            var(--Quaternary-color),
            var(--Quaternary-color)
          );
        }
        .clip-v .inner-circle {
          background-image: conic-gradient(
            from var(--angle),
            var(--main-color),
            var(--Quaternary-color),
            var(--Quaternary-color)
          );
        }
        .clip-v .inner-circle::after {
          background-image: conic-gradient(
            from var(--angle),
            var(--main-color),
            var(--Quaternary-color),
            var(--Quaternary-color)
          );
        }

        @keyframes autoRotate {
          to { --angle: 360deg; }
        }
      `}</style>
    </>
  );
}


const styles = {
  circleWrapper: {
    position: 'relative' as const,
    width: '100%',
    height: '100%',
  },
  circle: {
    position: 'absolute' as const,
    width: 'var(--csize)',
    height: 'var(--csize)',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    borderRadius: '50%',
  },
  innerCircleWrapper: {
    position: 'relative' as const,
    width: '100%',
    height: '100%',
  },
  innerCircle: {
    position: 'absolute' as const,
    width: 'calc(100% - 150px)',
    height: 'calc(100% - 150px)',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    borderRadius: '50%',
  },
};

export default Circle;