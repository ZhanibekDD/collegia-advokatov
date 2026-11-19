const JETISU_EMBLEM_URL = "/images/kaoj-emblem.webp";

export function ShanyrakMark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`jetisu-region-emblem ${className}`.trim()}
      role="img"
      aria-label="Эмблема Коллегии адвокатов области Жетісу"
      title="Коллегия адвокатов области Жетісу"
      style={{
        display: "block",
        width: "100%",
        height: "100%",
        borderRadius: "18%",
        backgroundColor: "#ffffff",
        backgroundImage: `url(${JETISU_EMBLEM_URL})`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        backgroundSize: "contain",
        boxShadow: "0 0 0 1px rgba(197,155,85,.35)",
      }}
    />
  );
}
