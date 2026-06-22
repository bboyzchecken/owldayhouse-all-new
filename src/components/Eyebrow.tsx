export function Eyebrow({ children, onDark = false }: { children: React.ReactNode; onDark?: boolean }) {
  return (
    <p
      className={`text-[13px] font-semibold uppercase tracking-[0.12em] ${
        onDark ? "text-white" : "text-primary"
      }`}
    >
      {children}
    </p>
  );
}
