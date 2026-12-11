/** Shared Open Graph frame. Inline styles only — Satori does not read Tailwind. */

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const ink = "#14110e";
const inkMid = "#221c16";
const brass = "#e0a15c";
const paper = "#f6f1ea";
const muted = "#d9cbb8";
const line = "#3a3228";

export function OgFrame({
  eyebrow,
  kicker,
  title,
  subtitle,
  tags,
  titleSize = 72,
}: {
  eyebrow: string;
  kicker?: string;
  title: string;
  subtitle: string;
  tags: string[];
  titleSize?: number;
}) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: `linear-gradient(155deg, ${ink} 0%, ${inkMid} 55%, #100e0c 100%)`,
        padding: "64px 72px",
        color: paper,
        fontFamily: "Georgia, 'Times New Roman', serif",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          color: brass,
          fontSize: 22,
          letterSpacing: 3,
          textTransform: "uppercase",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <span>{eyebrow}</span>
        {kicker ? <span>{kicker}</span> : <span />}
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            fontSize: titleSize,
            fontWeight: 500,
            letterSpacing: -1.5,
            lineHeight: 1.05,
          }}
        >
          {title}
        </div>
        <div
          style={{
            marginTop: 18,
            color: brass,
            fontSize: 30,
            fontFamily: "system-ui, sans-serif",
          }}
        >
          {subtitle}
        </div>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        {tags.map((tag) => (
          <div
            key={tag}
            style={{
              display: "flex",
              alignItems: "center",
              border: `1px solid ${line}`,
              borderRadius: 999,
              color: muted,
              fontSize: 20,
              fontFamily: "system-ui, sans-serif",
              padding: "8px 18px",
            }}
          >
            {tag}
          </div>
        ))}
      </div>
    </div>
  );
}
