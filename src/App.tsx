import { HoverItems, HoverItemsLabels } from "./utils/constants";
import { useEffect, useRef, useState } from "react";

import CircleContainer from "./components/Common/CircleContainer";
import CircleContainerText from "./components/Common/CircleContainerText";
import CreativeVisualization from "./components/Visualizations/CreativeVisualization";
import FormalVisualization from "./components/Visualizations/FormalVisualization";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import type { ReactElement } from "react";
import VideoExpand from "./components/VideoExpand/VideoExpand";
import { scrollToSection as scrollToSectionUtil } from "./utils/scroll"
import { useCircleContainerStore } from "./stores/circleContainerStore";
import { useVideoStore } from "./stores/videoStore";

const App = (): ReactElement => {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const videoIsHovered = useVideoStore((state) => state.isVideoExpanded);
  const hoveredButton = useCircleContainerStore((state) => state.hoverState);

  // Section refs
  const heroRef = useRef<HTMLElement>(null);
  const hoverSectionRef = useRef<HTMLElement>(null);
  const videoSectionRef = useRef<HTMLElement>(null);
  const section3DRef = useRef<HTMLElement>(null);
  const aboutSectionRef = useRef<HTMLElement>(null);

    // Track current section and animation state
  const [currentSection, setCurrentSection] = useState(0);
  const isScrolling = useRef(false);
  const touchStartY = useRef(0);

  // Array of section refs for easy navigation
  const sections = [
    heroRef,
    hoverSectionRef,
    videoSectionRef,
    section3DRef,
    aboutSectionRef,
  ];



 const scrollToSection = (index: number) => {
    if (index < 0 || index >= sections.length) return;
    if (!sections[index].current) return;

    isScrolling.current = true;
    setCurrentSection(index);

    // Use the utility function
    scrollToSectionUtil(sections[index].current, 0, 2.5);

    // Add timeout to allow animation to complete
    setTimeout(() => {
      isScrolling.current = false;
    }, 1100); // slightly longer than animation duration
  };

     useEffect(() => {
    // Handle mouse wheel
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      
      if (isScrolling.current) return;

      if (e.deltaY > 0) {
        // Scroll down
        scrollToSection(currentSection + 1);
      } else if (e.deltaY < 0) {
        // Scroll up
        scrollToSection(currentSection - 1);
      }
    };

    // Handle touch start
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0].clientY;
    };

    // Handle touch end
    const handleTouchEnd = (e: TouchEvent) => {
      if (isScrolling.current) return;

      const touchEndY = e.changedTouches[0].clientY;
      const deltaY = touchStartY.current - touchEndY;

      // Minimum swipe distance threshold
      if (Math.abs(deltaY) > 50) {
        if (deltaY > 0) {
          // Swipe up = scroll down
          scrollToSection(currentSection + 1);
        } else {
          // Swipe down = scroll up
          scrollToSection(currentSection - 1);
        }
      }
    };

    // Handle keyboard navigation (optional)
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isScrolling.current) return;

      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        scrollToSection(currentSection + 1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        scrollToSection(currentSection - 1);
      }
    };

    // Add event listeners
    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });
    window.addEventListener("keydown", handleKeyDown);

    // Cleanup
    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [currentSection]);

  return (
    <>
      <div style={styles.app} ref={overlayRef}>
        <div style={styles.headerWrapper}>
          <Header />
        </div>

        <section ref={heroRef} style={{ ...styles.section, ...styles.heroSection }}>
          <Hero overlayRef={overlayRef as React.RefObject<HTMLDivElement>} />
        </section>

        <div style={styles.fade} />
        <section
        ref={hoverSectionRef}
          style={{
            ...styles.section,
            // backgroundColor: hoveredButton.hovering && hoveredButton.hoverItem === HoverItems.CREATIVE ? "var(--Quaternary-color)" : hoveredButton.hovering && hoveredButton.hoverItem === HoverItems.FORMAL ? "var(--tertiary-color)" :  "",
            //  backgroundColor: hoveredButton.hovering? "var(--main-color)" : "",
            transition: "background-color 0.8s ease",
          }}
        >
          <div style={styles.topText}>
            <h1
              style={{
                ...styles.topTextH1,
                opacity: hoveredButton.hovering ? 0 : 1,
                transition: "opacity 0.8s ease",
              }}
            >
              Wether IT's
            </h1>
          </div>
          <div style={styles.buttonHoverWrapper}>
            <div style={styles.buttonHoverSection}>
              {/* Creative HoverItem to Show */}
              <div
                style={{
                  position: "absolute",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  pointerEvents: "none",
                  width: "100%", // Add this
                  height: "100%", // Add this
                  opacity:
                    hoveredButton.hovering &&
                    hoveredButton.hoverItem === HoverItems.CREATIVE
                      ? 1
                      : 0,
                  transition: "opacity 0.8s ease",
                }}
              >
                <div
                  style={{
                    backgroundColor: "var(--tertiary-color)",
                    height: "75vh",
                    width: "75vh",
                    borderRadius: "50%",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <CreativeVisualization />
                </div>
              </div>
              <div
                style={{
                  position: "relative",
                  opacity:
                    hoveredButton.hovering &&
                    hoveredButton.hoverItem === HoverItems.CREATIVE
                      ? 0
                      : 1,
                  transition: "opacity 0.8s ease",
                }}
              >
                <CircleContainer hoverItem={HoverItems.FORMAL}>
                  <CircleContainerText
                    text={HoverItemsLabels[HoverItems.FORMAL]}
                  />
                </CircleContainer>
              </div>
            </div>
            <div
              style={{
                flex: 0.2,
                opacity: hoveredButton.hovering ? 0 : 1,
                transition: "opacity 0.8s ease",
              }}
            >
              <h1 style={styles.buttonHoverWrapperH1}>OR</h1>
            </div>
            <div style={styles.buttonHoverSection}>
              <div
                style={{
                  position: "absolute",
                  pointerEvents: "none",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  width: "100%", // Add this
                  height: "100%", // Add this
                  opacity:
                    hoveredButton.hovering &&
                    hoveredButton.hoverItem === HoverItems.FORMAL
                      ? 1
                      : 0,
                  transition: "opacity 0.8s ease",
                }}
              >
                <div
                  style={{
                    backgroundColor: "var(--Quaternary-color)",
                    height: "75vh", // 50% of viewport height
                    width: "75vh",
                    borderRadius: "50%",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <FormalVisualization />
                </div>
              </div>
              <div
                style={{
                  position: "relative",
                  opacity:
                    hoveredButton.hovering &&
                    hoveredButton.hoverItem === HoverItems.FORMAL
                      ? 0
                      : 1,
                  transition: "opacity 0.8s ease",
                }}
              >
                <CircleContainer hoverItem={HoverItems.CREATIVE}>
                  <CircleContainerText
                    text={HoverItemsLabels[HoverItems.CREATIVE]}
                  />
                </CircleContainer>
              </div>
            </div>
          </div>
        </section>

        <section ref={videoSectionRef} style={styles.section}>
          <div
            style={{
              ...styles.sDWrapper,
              backgroundColor: videoIsHovered ? "black" : "rgb(244, 244, 244)",
              transition: "background-color 0.8s ease",
            }}
          >
            <VideoExpand />
          </div>
        </section>

        <section ref={section3DRef} style={styles.section}>
          <CircleContainer hoverItem={HoverItems.NONE}>
            <CircleContainerText text={"3D & 2D"} />
          </CircleContainer>
        </section>

        <section ref={aboutSectionRef} style={styles.section}>
          <CircleContainer hoverItem={HoverItems.NONE}>
            <CircleContainerText text={"About"} />
          </CircleContainer>
        </section>
      </div>
      {/* {hoveredButton.hovering} */}
       <style>{`
        :root {
          scrollbar-width: none;
        }
        html, body {
          overflow-x: hidden;
          overflow-y: auto;
        }
        body::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </>
  );
};

const styles = {
  app: {
    backgroundColor: "#F4F4F4",
  },
  headerWrapper: {
    position: "sticky" as const,
    zIndex: 999,
    top: 0,
    width: "100%",
    height: 0,
    mixBlendMode: "difference" as const,
  },
  section: {
    height: "100vh",
  },
  heroSection: {
    backgroundColor: "var(--main-color)",
  },
  topText: {
    paddingTop: "120px",
    fontFamily: "var(--primary-font)",
    textAlign: "center" as const,
  },
  topTextH1: {
    fontSize: "96px",
    letterSpacing: "-0.43px",
    margin: 0,
    lineHeight: 1,
    fontWeight: "normal" as const,
    // paddingTop: "150px",
  },
  buttonHoverWrapper: {
    display: "flex",
    justifyContent: "space-around",
    height: "70vh",
    alignItems: "center",
  },
  buttonHoverWrapperH1: {
    fontFamily: "var(--primary-font)",
    textAlign: "center" as const,
    fontSize: "96px",
    letterSpacing: "-0.43px",
    margin: 0,
    paddingTop: "200px",
    lineHeight: 1,
    fontWeight: "normal" as const,
    padding: 0,
  },

  buttonHoverSection: {
    display: "flex",
    flexDirection: "column" as const,
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    height: "100%",
    gap: "50px",
  },
  sDWrapper: {
    textAlign: "center" as const,
    height: "100%",
    width: "100%",
    display: "flex",
    flexDirection: "column" as const,
    justifyContent: "center",
    alignItems: "center",
    gap: "100px",
    position: "relative" as const,
  },
  fade: {
    height: "200px",
  },
};

export default App;
