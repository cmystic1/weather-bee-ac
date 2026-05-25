export function SectionLabel({
  children,
  align = "left",
  className = "",
}: {
  children: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  const justify = align === "center" ? "justify-center" : "justify-start";
  return (
    <div className={`flex items-center gap-4 ${justify} ${className}`}>
      <span className="h-px w-10 bg-steel/40" />
      <span className="font-mono text-[0.7rem] tracking-[0.28em] uppercase text-steel/60 whitespace-nowrap">
        {children}
      </span>
      {align === "center" && <span className="h-px w-10 bg-steel/40" />}
    </div>
  );
}
