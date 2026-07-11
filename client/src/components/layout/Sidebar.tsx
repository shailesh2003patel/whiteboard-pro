import ToolButton from "../ui/ToolButton/ToolButton";
import { TOOLS } from "../../data/tools";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      {TOOLS.map((tool) => (
        <ToolButton
          key={tool.id}
          icon={tool.icon}
          label={tool.label}
          active={tool.id === "pencil"}
        />
      ))}
    </aside>
  );
}