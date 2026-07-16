/** Small tracked label above section headings. */
export function Eyebrow({
  children,
  tone = "green",
}: {
  children: React.ReactNode;
  tone?: "green" | "gold" | "blue";
}) {
  const color =
    tone === "gold"
      ? "text-gold-700"
      : tone === "blue"
        ? "text-blue-600"
        : "text-green-700";
  return (
    <p
      className={`flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.18em] ${color}`}
    >
      <span
        aria-hidden="true"
        className="h-px w-7 bg-current opacity-60"
      />
      {children}
    </p>
  );
}
