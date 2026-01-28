import { HoverItems } from "../../utils/constants";
import type { ReactElement } from "react";
import { useCircleContainerStore } from "../../stores/circleContainerStore";

const FormalVisualization = (): ReactElement => {
  const hoverState = useCircleContainerStore((state) => state.hoverState);
  const isFormalHovered =
    hoverState?.hovering && hoverState?.hoverItem === HoverItems.FORMAL;
  const gridReverseDelaySeconds = 0.5;

  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 1443 962"
      version="1.1"
      xmlns="http://www.w3.org/2000/svg"
      style={{ ...styles.svg, ["--isHovered" as any]: isFormalHovered ? 1 : 0 }}
    >
 <defs>
        <style>{`
          @keyframes gridFadeIn {
            0% { opacity: 0; }
            100% { opacity: 1; }
          }
          @keyframes gridFadeOut {
            0% { opacity: 1; }
            100% { opacity: 0; }
          }
          @keyframes cellFill {
            0% { opacity: 0; transform: scaleX(0); }
            100% { opacity: 1; transform: scaleX(1); }
          }
        //   @keyframes cellScaleReverse {
        //     0% { opacity: 1; transform: scaleX(1); }
        //     100% { opacity: 0; transform: scaleX(0); }
        //   }
          @keyframes cellOpacityFade {
            0% { opacity: 1; }
            100% { opacity: 0; }
          }
          .grid-line {
            animation-duration: 0.3s;
            animation-timing-function: ease;
            animation-fill-mode: forwards;
            animation-name: gridFadeIn;
          }
          .grid-line.reverse {
            animation-name: gridFadeOut;
          }
          .cell-path {
            transform: scaleX(0);
            transform-origin: left center;
            transform-box: fill-box;
            will-change: transform, opacity;
            animation-duration: 0.4s;
            animation-timing-function: ease;
            animation-fill-mode: forwards;
            animation-name: cellFill;
          }
          .cell-path.reverse {
            animation: cellOpacityFade 0.3s ease forwards;
          }
        `}</style>
      </defs>

      <g transform="matrix(1,0,0,1,-829.365842,-280.263054)">
        <g transform="matrix(1,0,0,1,-19.460836,-69.445323)">
          {/* Grid */}
          {[
            ["1,0,0,0.517439,0,209.985921", "12.42px"],
            ["1,0,0,0.517439,478.817356,209.985921", "12.42px"],
            ["1,0,0,0.517439,953.576937,209.985921", "12.42px"],
            ["1,0,0,0.517439,1432.394293,209.985921", "12.42px"],
            ["0,-1,0.778663,0,637.148163,1318.778249", "11.04px"],
            ["0,-1,0.778663,0,637.148163,1847.91191", "11.04px"],
            ["0,-1,0.778663,0,637.148163,1208.427345", "11.04px"],
            ["0,-1,0.778663,0,637.148163,1529.782469", "11.04px"],
            ["0,-1,0.778663,0,637.148163,2058.916131", "11.04px"],
            ["0,-1,0.778663,0,637.148163,1740.78669", "11.04px"],
            ["0,-1,0.778663,0,637.148163,1419.431566", "11.04px"],
            ["0,-1,0.778663,0,637.148163,1948.565227", "11.04px"],
            ["0,-1,0.778663,0,637.148163,1630.435786", "11.04px"],
            ["0,-1,0.778663,0,637.148163,2159.569448", "11.04px"],
          ].map(([matrix, strokeWidth], idx) => (
            <g
              key={idx}
              transform={`matrix(${matrix})`}
              className={`grid-line ${!isFormalHovered ? "reverse" : ""}`}
            //   style={{
            //     animationDelay: !isFormalHovered
            //       ? `${gridReverseDelaySeconds}s`
            //       : "0s",
            //   }}
            >
              <path
                d="M853.77,279.59L853.77,2117.76"
                style={{ fill: "none", stroke: "#ffffff", strokeWidth }}
              />
            </g>
          ))}
        </g>

        {/* cells (staggered left-to-right) */}
        {[
          { tx: 66.492433, ty: 9.73865, w: "41.67px", d: 0, color: "var(--tertiary-color)", scaleX: 1.25 },
          { tx: 543.686296, ty: 9.73865, w: "41.67px", d: 0.1, color: "var(--tertiary-color)", scaleX: 1.25 },
          { tx: 1024.126374, ty: 9.73865, w: "41.67px", d: 0.2, color: "var(--tertiary-color)", scaleX: 1.25 },
          { tx: 268.863184, ty: 113.617586, w: "32.93px", d: 0.3 },
          { tx: 752.549479, ty: 113.617586, w: "32.93px", d: 0.4 },
          { tx: 268.863184, ty: 324.129241, w: "32.93px", d: 0.5 },
          { tx: 752.549479, ty: 326.129241, w: "32.93px", d: 0.6 },
          { tx: 268.863184, ty: 532.379547, w: "32.93px", d: 0.7 },
          { tx: 268.863184, ty: 743.383635, w: "32.93px", d: 0.8 },
          { tx: 268.863184, ty: 223.988956, w: "32.93px", d: 0.9 },
          { tx: 752.549479, ty: 223.988956, w: "32.93px", d: 1.0 },
          { tx: 268.863184, ty: 428.500611, w: "32.93px", d: 1.1 },
          { tx: 268.863184, ty: 642.750916, w: "32.93px", d: 1.2 },
          { tx: 268.863184, ty: 853.755005, w: "32.93px", d: 1.3 },
        ].map(({ tx, ty, w, d, color = "#ffffff", scaleX = 1 }, i) => (
          <g key={i} transform={`matrix(${0.754098 * scaleX},0,0,1,${tx},${ty})`}>
            <path
              className={`cell-path ${!isFormalHovered ? "reverse" : ""}`}
              style={{ animationDelay: `${0.6 + d}s` }}
              d="M868.96,335.56L1264.99,335.56"
              fill="none"
              stroke={color}
              strokeWidth={w}
              strokeLinecap="square"
            />
          </g>
        ))}
      </g>
    </svg>
  );
};

const styles = {
  svg: {
    fillRule: "evenodd" as const,
    clipRule: "evenodd" as const,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeMiterlimit: 1.5,
    width: "auto",
    height: "40vh",
  },
};

export default FormalVisualization;
