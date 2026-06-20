import { useCallback, useEffect, useState } from "react"
import type { Note, AutoSaveStatus } from "@/types"

type UpdateNoteFn = (id: string, data: { title?: string; content?: string }) => Promise<unknown>

function useAutoSave(note: Note | null, updateNote: UpdateNoteFn) {
  const [userEdited, setUserEdited] = useState(false)
  const [autoSaveStatus, setAutoSaveStatus] = useState<AutoSaveStatus>("initial")

  const handleSave = useCallback(async () => {
    await updateNote(note!.id, { title: note!.title, content: note!.content })
    setUserEdited(false)
    setAutoSaveStatus("saved")
  }, [note, updateNote])

  // Trigger auto-save with debounce
  useEffect(() => {
    if (!note || !userEdited) return

    console.log("Auto-saving Triggered...")

    const timeoutId = setTimeout(() => {
      handleSave()
    }, 2000)

    return () => clearTimeout(timeoutId)

  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [note?.title, note?.content, handleSave, userEdited])

  return { userEdited, setUserEdited, autoSaveStatus, setAutoSaveStatus, handleSave }
}

export default useAutoSave
