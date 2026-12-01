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

export const KaalSarpKundli: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Timing breakdown matching 19.733s Sarvam TTS audio
  const startHouseAxis = Math.floor(fps * 4.8);  // 4.8s: Rahu to House 1, Ketu to House 7
  const startHemming  = Math.floor(fps * 11.5); // 11.5s: Trapped houses (1-7)
  const startEnding   = Math.floor(fps * 15.0); // 15.0s: Summary & CTA

  // Rahu target coords
  const rahuTargetHouse = useMemo(() => {
    if (frame >= startHouseAxis) return 1;
    return 0;
  }, [frame, startHouseAxis]);

  // Ketu target coords
  const ketuTargetHouse = useMemo(() => {
    if (frame >= startHouseAxis) return 7;
    return 0;
  }, [frame, startHouseAxis]);

  const activeHouses = useMemo(() => {
    if (frame >= startHemming) return [1, 2, 3, 4, 5, 6, 7]; // All trapped houses
    if (frame >= startHouseAxis) return [1, 7];
    return [];
  }, [frame, startHouseAxis, startHemming]);

  const springProgress = spring({
    frame: frame >= startHouseAxis ? frame - startHouseAxis : frame,
    fps,
    config: { damping: 14, stiffness: 90 },
  });

  // Rahu coordinates (0 -> House 1)
  const rahuPrev = { x: 50, y: 50 };
  const rahuTarget = rahuTargetHouse === 0 ? { x: 50, y: 50 } : KUNDLI_HOUSE_CENTERS[1];
  const rahuX = frame < startHouseAxis ? 50 : interpolate(springProgress, [0, 1], [rahuPrev.x, rahuTarget.x]);
  const rahuY = frame < startHouseAxis ? 50 : interpolate(springProgress, [0, 1], [rahuPrev.y, rahuTarget.y]);

  // Ketu coordinates (0 -> House 7)
  const ketuPrev = { x: 50, y: 50 };
  const ketuTarget = ketuTargetHouse === 0 ? { x: 50, y: 50 } : KUNDLI_HOUSE_CENTERS[7];
  const ketuX = frame < startHouseAxis ? 50 : interpolate(springProgress, [0, 1], [ketuPrev.x, ketuTarget.x]);
  const ketuY = frame < startHouseAxis ? 50 : interpolate(springProgress, [0, 1], [ketuPrev.y, ketuTarget.y]);

  const getSubtitle = () => {
    if (frame < fps * 4.8) return "Feeling like every time you take one step forward, life pulls you two steps back?";
    if (frame < fps * 11.5) return "It could be Kaal Sarp Dosh! When all seven planets get trapped between Rahu and Ketu in your Kundli.";
    if (frame < fps * 15.0) return "It creates intense struggle and sudden delays. Break free by understanding your Rahu-Ketu axis! 🐍";
    return "Do you have Kaal Sarp Dosh in your chart? Comment 'RAHU' to find out!";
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
        <Audio src={staticFile("audio/kaalsarp.wav")} />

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

            {/* Rahu Avatar */}
            <div
              style={{
                position: "absolute",
                left: `calc(50% - 400px + ${rahuX * 8}px)`,
                top: `calc(${rahuY * 8}px)`,
                transform: "translate(-50%, -50%)",
                width: "110px",
                height: "110px",
                borderRadius: "50%",
                overflow: "hidden",
                border: "4px solid #8b5cf6",
                boxShadow: "0 0 30px rgba(139, 92, 246, 0.9)",
                zIndex: 10,
                background: "#000",
              }}
            >
              <Img
                src={staticFile("graha/rahu/portrait.png")}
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
                  fontSize: "13px",
                  fontWeight: "bold",
                  textAlign: "center",
                  padding: "3px 0",
                  textTransform: "uppercase",
                  letterSpacing: "1px",
                }}
              >
                Rahu
              </div>
            </div>

            {/* Ketu Avatar */}
            <div
              style={{
                position: "absolute",
                left: `calc(50% - 400px + ${ketuX * 8}px)`,
                top: `calc(${ketuY * 8}px)`,
                transform: "translate(-50%, -50%)",
                width: "110px",
                height: "110px",
                borderRadius: "50%",
                overflow: "hidden",
                border: "4px solid #ec4899",
                boxShadow: "0 0 30px rgba(236, 72, 153, 0.9)",
                zIndex: 10,
                background: "#000",
              }}
            >
              <Img
                src={staticFile("graha/ketu/portrait.png")}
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
                  fontSize: "13px",
                  fontWeight: "bold",
                  textAlign: "center",
                  padding: "3px 0",
                  textTransform: "uppercase",
                  letterSpacing: "1px",
                }}
              >
                Ketu
              </div>
            </div>

            {frame >= startHouseAxis && (
              <div
                style={{
                  position: "absolute",
                  top: "100px",
                  left: "50%",
                  transform: "translateX(-50%)",
                  background: "linear-gradient(90deg, #dc2626, #9333ea)",
                  padding: "10px 30px",
                  borderRadius: "30px",
                  color: "white",
                  fontWeight: "bold",
                  fontSize: "36px",
                  boxShadow: "0 0 25px rgba(220, 38, 38, 0.9)",
                  zIndex: 20,
                  whiteSpace: "nowrap",
                }}
              >
                🐍 KAAL SARP DOSH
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
