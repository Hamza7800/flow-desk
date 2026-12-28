export const Avatar = ({ name, email }: { name?: string; email?: string }) => {
  const letter = (name?.[0] ?? email?.[0] ?? "?").toUpperCase();
  return (
    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#2a2a2a] bg-[#181818] font-mono text-xs font-medium text-[#ededed]">
      {letter}
    </div>
  );
};
