import { Button } from "@heroui/react";
import type { ReactNode } from "react";

type ViewMode = "board" | "list";

type ViewButtonProps = {
  icon: ReactNode;
  label: string;
  mode: ViewMode;
  currentMode: ViewMode;
  setMode: (mode: ViewMode) => void;
};

const ViewChangeButton = ({
  icon,
  label,
  mode,
  currentMode,
  setMode,
}: ViewButtonProps) => {
  const active = currentMode === mode;

  return (
    <Button
      fullWidth
      onClick={() => setMode(mode)}
      variant={active ? "secondary" : "ghost"}
      className={`flex-col gap-1 rounded-[6px] border py-5 text-xs font-medium transition-colors duration-150 ${
        active
          ? "border-[#333333] bg-[#1c1c1c] text-[#fafafa]"
          : "border-transparent text-[#8f8f8f] hover:bg-[#161616] hover:text-[#ededed]"
      }`}
    >
      {icon}
      <span>{label}</span>
    </Button>
  );
};

export default ViewChangeButton;
