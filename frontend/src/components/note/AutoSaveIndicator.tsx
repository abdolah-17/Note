import type { AutoSaveStatus } from "@/types";

type Props = {
  autoSaveStatus: AutoSaveStatus
}

function AutoSaveIndicator({ autoSaveStatus }: Props) {
  switch (autoSaveStatus) {
    case "saving":
      return <span className="text-sm text-zinc-500">Saving...</span>
    case "saved":
      return <span className="text-sm text-zinc-500">Saved Successfully</span>
    case "unsaved":
      return <span className="text-sm text-zinc-500">Unsaved Changes</span>
    case "initial":
    default:
      return null
  }
}

export default AutoSaveIndicator;
