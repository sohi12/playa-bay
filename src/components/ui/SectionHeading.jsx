export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "default",
}) {
  const alignment =
    align === "left" ? "items-start text-left" : "items-center text-center";
  const titleClass =
    tone === "light"
      ? "text-coffee-porcelain"
      : "text-coffee-roast dark:text-coffee-porcelain";
  const descriptionClass =
    tone === "light"
      ? "text-coffee-cream/74"
      : "text-coffee-roast/70 dark:text-coffee-cream/72";

  return (
    <div className={`mx-auto mb-12 flex max-w-3xl flex-col gap-4 ${alignment}`}>
      <span className="text-sm font-bold uppercase tracking-[0.28em] text-coffee-caramel">
        {eyebrow}
      </span>
      <h2
        className={`font-display text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-6xl ${titleClass}`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`max-w-2xl text-base leading-8 sm:text-lg ${descriptionClass}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
