import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  staticFile,
  Audio,
} from "remotion";
import { KundliChart, KUNDLI_HOUSE_CENTERS } from "../components/KundliChart";
import { BrandedBackground } from "../components/BrandedBackground";

export const SadeSatiKundli: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Timing breakdown matching 17.13s Sarvam TTS audio
  const startHouse12 = Math.floor(fps * 7.5);  // 7.5s: 12th house
  const startHouse1  = Math.floor(fps * 9.2);  // 9.2s: 1st house
  const startHouse2  = Math.floor(fps * 11.0); // 11.0s: 2nd house
  const startEnding  = Math.floor(fps * 13.0); // 13.0s: Return to center for conclusion

  // Determine target house
  const currentTargetHouse = useMemo(() => {
    if (frame >= startEnding) return 0;
    if (frame >= startHouse2) return 2;
    if (frame >= startHouse1) return 1;
    if (frame >= startHouse12) return 12;
    return 0;
  }, [frame, startHouse12, startHouse1, startHouse2, startEnding]);

  const activeHouses = useMemo(() => {
    if (frame >= startEnding) return [12, 1, 2];
    if (frame >= startHouse2) return [2];
    if (frame >= startHouse1) return [1];
    if (frame >= startHouse12) return [12];
    return [];
  }, [frame, startHouse12, startHouse1, startHouse2, startEnding]);

  const getTransitionProgress = () => {
    let delay = 0;
    if (frame >= startEnding) delay = startEnding;
    else if (frame >= startHouse2) delay = startHouse2;
    else if (frame >= startHouse1) delay = startHouse1;
    else if (frame >= startHouse12) delay = startHouse12;

    if (delay === 0) {
      return spring({
        frame,
        fps,
        config: { damping: 12 },
      });
    }

    return spring({
      frame: frame - delay,
      fps,
      config: { damping: 14, stiffness: 90 },
    });
  };

  const transitionProgress = getTransitionProgress();

  const previousHouse = useMemo(() => {
    if (frame >= startEnding) return 2;
    if (frame >= startHouse2) return 1;
    if (frame >= startHouse1) return 12;
    if (frame >= startHouse12) return 0;
    return 0;
  }, [frame, startHouse12, startHouse1, startHouse2, startEnding]);

  const prevCoords = previousHouse === 0 ? { x: 50, y: 50 } : KUNDLI_HOUSE_CENTERS[previousHouse as keyof typeof KUNDLI_HOUSE_CENTERS];
  const targetCoords = currentTargetHouse === 0 ? { x: 50, y: 50 } : KUNDLI_HOUSE_CENTERS[currentTargetHouse as keyof typeof KUNDLI_HOUSE_CENTERS];

  const currentX = interpolate(transitionProgress, [0, 1], [prevCoords.x, targetCoords.x]);
  const currentY = interpolate(transitionProgress, [0, 1], [prevCoords.y, targetCoords.y]);
  const scale = currentTargetHouse === 0 && frame < startEnding ? interpolate(transitionProgress, [0, 1], [0, 1]) : 1;

  const getSubtitle = () => {
    if (frame < fps * 4.5) return "Facing sudden career roadblocks or mental anxiety?";
    if (frame < fps * 7.5) return "It could be Saturn's Sade Sati! 🪐";
    if (frame < fps * 12.5) return "When Shani transits the 12th, 1st, and 2nd house from your Moon, it brings intense life lessons.";
    if (frame < fps * 15.0) return "But remember, Sade Sati builds solid long-term success!";
    return "Are you under Sade Sati? Comment 'SHANI' to find out!";
  };

  return (
    <BrandedBackground>
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "40px",
        }}
      >
        <Audio src={staticFile("audio/sade-sati.wav")} />

        <div
          style={{
            zIndex: 1,
            position: "relative",
            width: "880px",
            height: "880px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginTop: "100px",
            background: "rgba(0, 0, 0, 0.4)",
            backdropFilter: "blur(20px)",
            borderRadius: "40px",
            border: "1px solid rgba(255,255,255,0.1)",
            boxShadow: "0 20px 50px rgba(0,0,0,0.4)",
          }}
        >
          <div style={{ position: "relative", width: "800px", height: "800px" }}>
            <KundliChart activeHouses={activeHouses} />

            {/* Animating Saturn (Shani) Avatar */}
            <div
              style={{
                position: "absolute",
                left: `calc(50% - 400px + ${currentX * 8}px)`, 
                top: `calc(${currentY * 8}px)`, 
                transform: `translate(-50%, -50%) scale(${scale})`,
                width: "120px",
                height: "120px",
                borderRadius: "50%",
                overflow: "hidden",
                border: "4px solid #3b82f6",
                boxShadow: "0 0 30px rgba(59, 130, 246, 0.8)",
                zIndex: 10,
                background: "#000"
              }}
            >
              <Img
                src={staticFile("graha/shani/portrait.png")}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: "0",
                  left: "0",
                  width: "100%",
                  background: "rgba(0, 0, 0, 0.7)",
                  color: "white",
                  fontSize: "14px",
                  fontWeight: "bold",
                  textAlign: "center",
                  padding: "4px 0",
                  textTransform: "uppercase",
                  letterSpacing: "1px",
                }}
              >
                Saturn
              </div>
            </div>

            {frame >= startHouse12 && frame < startEnding && (
              <div
                style={{
                  position: "absolute",
                  top: "100px",
                  left: "50%",
                  transform: "translateX(-50%)",
                  background: "linear-gradient(90deg, #1e3a8a, #3b82f6)",
                  padding: "10px 30px",
                  borderRadius: "30px",
                  color: "white",
                  fontWeight: "bold",
                  fontSize: "36px",
                  boxShadow: "0 0 20px rgba(59, 130, 246, 0.8)",
                  zIndex: 20,
                  whiteSpace: "nowrap"
                }}
              >
                🪐 SADE SATI
              </div>
            )}
          </div>
        </div>

        {/* Subtitles Area */}
        <div
          style={{
            zIndex: 1,
            marginTop: "120px",
            width: "90%",
            padding: "40px",
            background: "rgba(255,255,255,0.05)",
            backdropFilter: "blur(10px)",
            borderRadius: "20px",
            border: "1px solid rgba(255,255,255,0.1)",
            textAlign: "center",
          }}
        >
          <h1
            style={{
              fontFamily: "'Inter', sans-serif",
              color: "white",
              fontSize: "48px",
              lineHeight: "1.4",
              margin: 0,
              textShadow: "0 4px 20px rgba(0,0,0,0.8)",
            }}
          >
            {getSubtitle()}
          </h1>
        </div>
      </AbsoluteFill>
    </BrandedBackground>
  );
};
