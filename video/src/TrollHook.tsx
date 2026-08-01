import {
  AbsoluteFill,
  Composition,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const FPS = 30;
const DURATION_IN_FRAMES = 150; // 5s

const TITLE_YELLOW = "#F2B705";

// LIMITATION: the brand fonts (Space Grotesk / Archivo Black / Caveat) do
// NOT render in this environment. Neither @font-face + FontFace() loading
// nor installing them as host system fonts (fc-cache) works — the
// Playwright-bundled headless_shell used to render here ships its own
// fixed, baked-in font list and ignores both embedded web fonts and the
// host's fontconfig. Only fonts that were already part of that bundled
// list (confirmed: DejaVu Sans/Serif, Liberation Sans/Serif) actually
// rasterize; everything else silently falls back to a default serif.
// Falling back to DejaVu here as the closest available approximation —
// swap back to the real brand fonts once rendering on infra that can
// load custom fonts (see edit-report.md).
const TrollHookComponent: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // "TOPP" — fade in + move up a few px, starting 0.20s
  const toppStart = 0.2 * fps;
  const toppEnd = 0.35 * fps;
  const toppOpacity = interpolate(frame, [toppStart, toppEnd], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  // Top offset instead of transform:translateY (avoids a compositing-layer
  // bug in this environment's stripped-down headless browser that double
  // -paints any element promoted to its own layer by transform/clip-path).
  const toppMarginTop = interpolate(frame, [toppStart, toppEnd], [6, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // "300 STEDER" — fast clean reveal + scale 97% -> 100%, starting 0.35s.
  // Scale is expressed via fontSize instead of transform:scale for the same
  // reason as above.
  const bigStart = 0.35 * fps;
  const bigFadeEnd = 0.45 * fps;
  const bigScaleEnd = 0.55 * fps;
  const bigBaseSize = 142;
  const bigOpacity = interpolate(frame, [bigStart, bigFadeEnd], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const bigFontSize = interpolate(
    frame,
    [bigStart, bigScaleEnd],
    [bigBaseSize * 0.97, bigBaseSize],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    },
  );

  // "i Norge" — left-to-right wipe reveal, starting 0.55s, fully visible by
  // 0.9s. Implemented as an animated pixel width on an overflow:hidden
  // wrapper instead of clip-path (same compositing-layer reason).
  const scriptStart = 0.55 * fps;
  const scriptEnd = 0.9 * fps;
  const scriptFullWidth = 620;
  const scriptRevealWidth = interpolate(
    frame,
    [scriptStart, scriptEnd],
    [0, scriptFullWidth],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    },
  );
  const scriptOpacity = interpolate(frame, [scriptStart, scriptStart + 2], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0B0B0D" }}>
      {/* Locked camera — static frame, no pan/zoom/motion added */}
      <Img
        src={staticFile("assets/generated/troll-hook-notext.png")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "50% 38%",
        }}
      />

      <AbsoluteFill
        style={{
          alignItems: "center",
          paddingTop: 110,
          paddingLeft: 40,
          paddingRight: 40,
        }}
      >
        <div
          style={{
            fontFamily: "'DejaVu Sans'",
            fontWeight: 700,
            fontSize: 54,
            lineHeight: 1.4,
            letterSpacing: 6,
            color: "#FFFFFF",
            textShadow: "0 2px 10px rgba(0,0,0,0.55)",
            opacity: toppOpacity,
            marginTop: toppMarginTop,
          }}
        >
          TOPP
        </div>

        <div
          style={{
            fontFamily: "'DejaVu Sans'",
            fontWeight: 900,
            fontSize: bigFontSize,
            lineHeight: 1.35,
            color: TITLE_YELLOW,
            textAlign: "center",
            textShadow: "0 6px 18px rgba(0,0,0,0.5)",
            opacity: bigOpacity,
            marginTop: 8,
          }}
        >
          300 STEDER
        </div>

        <div
          style={{
            marginTop: 40,
            opacity: scriptOpacity,
            width: scriptFullWidth,
            height: 150,
            overflow: "hidden",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: scriptRevealWidth,
              overflow: "hidden",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                fontFamily: "'DejaVu Serif'",
                fontStyle: "italic",
                fontWeight: 700,
                fontSize: 108,
                lineHeight: 1.3,
                color: "#FFFFFF",
                textShadow: "0 4px 14px rgba(0,0,0,0.5)",
                width: scriptFullWidth,
                textAlign: "center",
              }}
            >
              i Norge
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const TrollHookComposition = () => {
  return (
    <Composition
      id="TrollHook"
      component={TrollHookComponent}
      durationInFrames={DURATION_IN_FRAMES}
      fps={FPS}
      width={1080}
      height={1920}
    />
  );
};
