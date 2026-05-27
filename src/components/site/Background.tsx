export function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0" style={{ background: "var(--background)" }} />
      <div className="absolute -top-40 -left-40 h-[420px] w-[420px] rounded-full bg-[oklch(0.58_0.23_27/0.10)] blur-3xl animate-blob" />
      <div
        className="absolute top-1/3 -right-40 h-[480px] w-[480px] rounded-full bg-[oklch(0.42_0.16_270/0.08)] blur-3xl animate-blob"
        style={{ animationDelay: "-4s" }}
      />
      <div
        className="absolute bottom-0 left-1/3 h-[380px] w-[380px] rounded-full bg-[oklch(0.85_0.10_60/0.18)] blur-3xl animate-blob"
        style={{ animationDelay: "-8s" }}
      />
    </div>
  );
}
