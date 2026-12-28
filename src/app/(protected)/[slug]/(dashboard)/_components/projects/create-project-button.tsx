"use client";
import { Button } from "@heroui/react";
import { PlusIcon } from "lucide-react";
import { useParams } from "next/navigation";
import { useState } from "react";
import { CreateProjectModal } from "./create-project";

const CreateProjectButton = ({ text }: { text?: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { teamId } = useParams<{ teamId: string }>();

  return (
    <>
      <Button
        size="sm"
        className="h-8 gap-1.5 rounded-[6px] bg-[#ededed] px-3 text-xs font-medium text-[#090909] transition-colors hover:bg-white"
        onPress={() => setIsOpen(true)}
      >
        <PlusIcon size={14} />
        <span>{text ?? "New Project"}</span>
      </Button>
      <CreateProjectModal
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        teamId={teamId}
      />
    </>
  );
};

export default CreateProjectButton;
