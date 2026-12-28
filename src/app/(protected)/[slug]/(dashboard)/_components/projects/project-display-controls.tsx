"use client";
import { useProjectViewStore } from "@/store/project-view-store";
import { Dropdown, Button, Label, Checkbox } from "@heroui/react";
import { LayoutList, LayoutGrid, Settings2 } from "lucide-react";
import ViewChangeButton from "../view-change-button";

const DISPLAY_PROPERTY_LABELS = {
  showStatus: "Status",
  showPriority: "Priority",
  showAssignee: "Assignee",
  showLead: "Lead",
  showMembers: "Members",
  showCreatedAt: "Created",
  showUpdatedAt: "Updated",
} as const;

const GROUPBY_OPTIONS = [
  { key: "status", label: "Status" },
  { key: "priority", label: "Priority" },
] as const;

export const DisplayControls = () => {
  const {
    viewMode,
    setViewMode,
    groupBy,
    setGroupBy,
    displayProperties,
    toggleDisplayProperty,
  } = useProjectViewStore();

  return (
    <div className="flex">
      <Dropdown>
        <Button
          variant="outline"
          size="sm"
          className="h-8 gap-1.5 rounded-[6px] border-[#242424] bg-[#121212] px-2.5 text-xs font-medium text-[#d4d4d4] transition-colors hover:border-[#363636] hover:bg-[#1a1a1a] hover:text-[#fafafa]"
        >
          <Settings2 size={14} />
          Display
        </Button>

        <Dropdown.Popover className="w-full max-w-[280px] overflow-hidden rounded-[10px] border border-[#242424] bg-[#111111] p-2.5 shadow-[0_16px_40px_-12px_rgba(0,0,0,0.8)]">
          <div className="flex gap-1.5">
            <ViewChangeButton
              icon={<LayoutList size={16} />}
              label="List"
              mode="list"
              currentMode={viewMode}
              setMode={setViewMode}
            />

            <ViewChangeButton
              icon={<LayoutGrid size={16} />}
              label="Board"
              mode="board"
              currentMode={viewMode}
              setMode={setViewMode}
            />
          </div>
          <div className="mt-3 border-t border-[#1e1e1e] pt-2.5">
            <p className="mb-1.5 font-mono text-[10px] tracking-wider text-[#737373] uppercase">
              Grouping
            </p>
            <div className="flex gap-1 rounded-[6px] border border-[#222222] bg-[#0c0c0c] p-0.5">
              {GROUPBY_OPTIONS.map((opt) => (
                <Button
                  fullWidth
                  size="sm"
                  key={opt.key}
                  onClick={() => setGroupBy(opt.key)}
                  variant={groupBy === opt.key ? "secondary" : "ghost"}
                  className={
                    groupBy === opt.key
                      ? "bg-[#1e1e1e] text-[#fafafa]"
                      : "text-[#8f8f8f] hover:text-[#ededed]"
                  }
                >
                  {opt.label}
                </Button>
              ))}
            </div>
          </div>

          <div className="mt-3 border-t border-[#1e1e1e] pt-2.5">
            <p className="mb-1.5 font-mono text-[10px] tracking-wider text-[#737373] uppercase">
              Properties
            </p>
            <div>
              {Object.entries(DISPLAY_PROPERTY_LABELS).map(([key, label]) => (
                <Checkbox
                  className="w-full justify-between rounded-[5px] px-2.5 py-1.5 text-[13px] hover:bg-[#181818]"
                  key={key}
                  id={key}
                  isSelected={
                    displayProperties[key as keyof typeof displayProperties]
                  }
                  onChange={() => {
                    toggleDisplayProperty(
                      key as keyof typeof displayProperties,
                    );
                  }}
                >
                  <Checkbox.Content>
                    <Label htmlFor={key}>{label}</Label>
                  </Checkbox.Content>
                  <Checkbox.Control>
                    <Checkbox.Indicator />
                  </Checkbox.Control>
                </Checkbox>
              ))}
            </div>
          </div>
        </Dropdown.Popover>
      </Dropdown>
    </div>
  );
};
