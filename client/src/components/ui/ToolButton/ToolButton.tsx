import "./ToolButton.css";
import type { LucideIcon } from "lucide-react";

type ToolButtonProps = {
  icon: LucideIcon;
  label: string;
  active?: boolean;
};

export default function ToolButton({
  icon: Icon,
  label,
}: ToolButtonProps) {
  return (
    <button
    className={'tool-button ${active ? "active" : ""}'}
    aria-label={label}
    title={label}
    >
    <Icon size={22} />
    </button>
  );
}