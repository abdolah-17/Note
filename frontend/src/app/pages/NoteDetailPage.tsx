import { GlassCard } from "@/components/common/GlassCard"
import { DeleteDialog } from "@/components/common/DeleteDialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft } from "lucide-react"
import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import useNotesAPI from "@/hooks/useNotesAPI"
import type { Note } from "@/types"
import AutoSaveIndicator from "@/components/note/AutoSaveIndicator"
import useAutoSave from "@/hooks/useAutoSave"
import { detectTextDirection } from "@/lib/utils"

function NoteDetailPage() {
  const navigate = useNavigate()
  const { getNoteById, updateNote, deleteNote } = useNotesAPI()
  const { id } = useParams()
  const [note, setNote] = useState<Note | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const { userEdited, setUserEdited, autoSaveStatus, setAutoSaveStatus, handleSave } = useAutoSave(note, updateNote)

  const handleBack = () => {
    navigate(-1)
  }

  useEffect(() => {
    const fetchNote = async () => {
      if (!id) return
      const note = await getNoteById(id)
      if (note) {
        setNote(note)
        setIsLoading(false)
      }
    }
    fetchNote()
  }, [getNoteById, id])

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNote(prev => prev ? { ...prev, title: e.target.value } : null)
    setUserEdited(true)
    setAutoSaveStatus("unsaved")
  }

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setNote(prev => prev ? { ...prev, content: e.target.value } : null)
    setUserEdited(true)
    setAutoSaveStatus("unsaved")
  }

  const handleDelete = async () => {
    if (!note) return
    await deleteNote(note.id)
    navigate("/")
  }

  if (isLoading && !note) {
    return <div>Loading...</div>
  }

  return (
    <GlassCard className="p-4 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button variant="outline" className="cursor-pointer" onClick={handleBack}>
            <ArrowLeft />Back
          </Button>
          <AutoSaveIndicator autoSaveStatus={autoSaveStatus} />
        </div>
        <DeleteDialog
          handleDelete={handleDelete}
          title="Delete note?"
          description="This will permanently delete this note."
        />
      </div>
      <div className="flex flex-col gap-4">
        <Input
          value={note?.title || ""}
          className="bg-transparent dark:bg-transparent border-none"
          placeholder="Title"
          dir={detectTextDirection(note?.title || "")}
          onChange={handleTitleChange}
        />
        <Textarea
          rows={20}
          value={note?.content || ""}
          className="bg-transparent dark:bg-transparent border-none"
          placeholder="Content"
          dir={detectTextDirection(note?.content || "")}
          onChange={handleContentChange}
        />
      </div>
      <div className="flex justify-end">
        <Button className="cursor-pointer" onClick={handleSave} disabled={!userEdited}>Save</Button>
      </div>
    </GlassCard>
  )
}

export default NoteDetailPage