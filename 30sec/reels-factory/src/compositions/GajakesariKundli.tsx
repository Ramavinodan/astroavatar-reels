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

export const GajakesariKundli: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Timing breakdown matching 21.435s Sarvam TTS audio
  const startHouse1  = Math.floor(fps * 4.8);  // 4.8s: 1st house
  const startHouse4  = Math.floor(fps * 6.8);  // 6.8s: 4th house
  const startHouse7  = Math.floor(fps * 8.8);  // 8.8s: 7th house
  const startHouse10 = Math.floor(fps * 10.8); // 10.8s: 10th house
  const startEnding  = Math.floor(fps * 12.5); // 12.5s: Summary & CTA

  // Determine target house
  const currentTargetHouse = useMemo(() => {
    if (frame >= startEnding) return 0;
    if (frame >= startHouse10) return 10;
    if (frame >= startHouse7) return 7;
    if (frame >= startHouse4) return 4;
    if (frame >= startHouse1) return 1;
    return 0;
  }, [frame, startHouse1, startHouse4, startHouse7, startHouse10, startEnding]);

  const activeHouses = useMemo(() => {
    if (frame >= startEnding) return [1, 4, 7, 10]; // Highlight all Kendra houses
    if (frame >= startHouse10) return [10];
    if (frame >= startHouse7) return [7];
    if (frame >= startHouse4) return [4];
    if (frame >= startHouse1) return [1];
    return [];
  }, [frame, startHouse1, startHouse4, startHouse7, startHouse10, startEnding]);

  const getTransitionProgress = () => {
    let delay = 0;
    if (frame >= startEnding) delay = startEnding;
    else if (frame >= startHouse10) delay = startHouse10;
    else if (frame >= startHouse7) delay = startHouse7;
    else if (frame >= startHouse4) delay = startHouse4;
    else if (frame >= startHouse1) delay = startHouse1;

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
    if (frame >= startEnding) return 10;
    if (frame >= startHouse10) return 7;
    if (frame >= startHouse7) return 4;
    if (frame >= startHouse4) return 1;
    if (frame >= startHouse1) return 0;
    return 0;
  }, [frame, startHouse1, startHouse4, startHouse7, startHouse10, startEnding]);

  const prevCoords = previousHouse === 0 ? { x: 50, y: 50 } : KUNDLI_HOUSE_CENTERS[previousHouse as keyof typeof KUNDLI_HOUSE_CENTERS];
  const targetCoords = currentTargetHouse === 0 ? { x: 50, y: 50 } : KUNDLI_HOUSE_CENTERS[currentTargetHouse as keyof typeof KUNDLI_HOUSE_CENTERS];

  const currentX = interpolate(transitionProgress, [0, 1], [prevCoords.x, targetCoords.x]);
  const currentY = interpolate(transitionProgress, [0, 1], [prevCoords.y, targetCoords.y]);
  const scale = currentTargetHouse === 0 && frame < startEnding ? interpolate(transitionProgress, [0, 1], [0, 1]) : 1;

  const getSubtitle = () => {
    if (frame < fps * 4.8) return "Do you have the royal yoga that guarantees wealth, respect, and wisdom? It's called Gajakesari Yoga!";
    if (frame < fps * 12.5) return "When Jupiter sits in the 1st, 4th, 7th, or 10th house from your Moon, it creates this powerful combination.";
    if (frame < fps * 16.5) return "It gives you sharp intelligence, leadership, and lasting prosperity! 👑✨";
    return "Do you have Gajakesari Yoga in your chart? Comment 'GURU' to find out!";
  };

  const planetImages = ["guru", "chandra"];
  const getPlanetDisplayName = (key: string) => (key === "guru" ? "Jupiter" : "Moon");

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
        <Audio src={staticFile("audio/gajakesari.wav")} />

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

            {/* Animating Jupiter + Moon Avatars */}
            <div
              style={{
                position: "absolute",
                left: `calc(50% - 400px + ${currentX * 8}px)`,
                top: `calc(${currentY * 8}px)`,
                transform: `translate(-50%, -50%) scale(${scale})`,
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 10,
                transition: "all 0.3s ease",
              }}
            >
              {planetImages.map((planet, idx) => (
                <div
                  key={planet}
                  style={{
                    position: "relative",
                    width: "120px",
                    height: "120px",
                    borderRadius: "50%",
                    overflow: "hidden",
                    border: "4px solid #ffd700",
                    boxShadow: "0 0 30px rgba(255, 215, 0, 0.8)",
                    marginLeft: idx > 0 ? "-40px" : "0",
                    zIndex: 10 - idx,
                    background: "#000",
                  }}
                >
                  <Img
                    src={staticFile(`graha/${planet}/portrait.png`)}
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
                    {getPlanetDisplayName(planet)}
                  </div>
                </div>
              ))}
            </div>

            {frame >= startHouse1 && (
              <div
                style={{
                  position: "absolute",
                  top: "100px",
                  left: "50%",
                  transform: "translateX(-50%)",
                  background: "linear-gradient(90deg, #FFD700, #FFA500)",
                  padding: "10px 30px",
                  borderRadius: "30px",
                  color: "black",
                  fontWeight: "bold",
                  fontSize: "36px",
                  boxShadow: "0 0 25px rgba(255, 215, 0, 0.9)",
                  zIndex: 20,
                  whiteSpace: "nowrap",
                }}
              >
                👑 GAJAKESARI YOGA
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
