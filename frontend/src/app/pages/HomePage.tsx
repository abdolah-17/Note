import { GlassCard } from "@/components/common/GlassCard"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, Search } from "lucide-react"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import type { Note } from "@/types"
import useNotesAPI from "@/hooks/useNotesAPI"

export function HomePage() {
  const { getAllNotes, createNote } = useNotesAPI()
  const navigate = useNavigate()
  const [notes, setNotes] = useState<Note[]>([])

  useEffect(() => {
    const fetchNotes = async () => {
      const notes = await getAllNotes()
      setNotes(Array.isArray(notes) ? notes : [])
    }
    fetchNotes()
  }, [getAllNotes])
  const handleCreateNote = async () => {
    const note = await createNote("New Note", "-")
    if (note) {
      navigate(`/notes/${note.id}`)
    }
  }

  const handleNoteClick = (id: string) => {
    navigate(`/notes/${id}`)
  }

  return (
    <GlassCard className="px-6 py-5 space-y-4">
      {/* Title + Button */}
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-xl font-bold">My Notes</h1>
        <Button onClick={handleCreateNote} className="gap-1.5">
          <Plus className="h-4 w-4" />
          Create Note
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-2 top-2 h-4 w-4 text-muted-foreground" />
        <Input className="pl-8" placeholder="Search notes" />
      </div>

      {/* Notes list */}
      <div className="flex flex-col gap-4">
        {notes.map((note) => (
          <GlassCard onClick={() => handleNoteClick(note.id)} key={note.id} className="cursor-pointer px-4 py-3">
            <h2 className="text-lg font-bold">{note.title}</h2>
          </GlassCard>
        ))}
      </div>
    </GlassCard>
  )
}
