import { useAuth } from "@clerk/clerk-react"
import { useCallback } from "react"
import type { UpdateNoteDTO } from "@/types"

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3001"

function useNotesAPI() {
  const { getToken } = useAuth()

  const getAllNotes = useCallback(async () => {
    const token = await getToken()
    if (!token) {
      console.error("No token found")
      return []
    }
    try {
      const response = await fetch(API_BASE_URL + "/api/notes", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      const data = await response.json()
      return data.notes
    } catch (error) {
      console.error("Failed to fetch notes:", error)
      return []
    }
  }, [getToken])

  const createNote = async (title: string, content: string) => {
    const token = await getToken()
    if (!token) {
      console.error("No token found")
      return null
    }
    try {
      const response = await fetch(API_BASE_URL + "/api/notes", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          content,
        }),
      })
      const data = await response.json()
      return data.note
    } catch (error) {
      console.error("Failed to create note:", error)
      return null
    }
  }

  const updateNote = async (id: string, note: UpdateNoteDTO) => {
    const token = await getToken()
    if (!token) {
      console.error("No token found")
      return null
    }
    try {
      const response = await fetch(API_BASE_URL + "/api/notes/" + id, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(note),
      })
      const data = await response.json()
      return data.note
    } catch (error) {
      console.error("Failed to update note:", error)
      return null
    }
  }

  const deleteNote = async (id: string) => {
    const token = await getToken()
    if (!token) {
      console.error("No token found")
      return null
    }
    try {
      const response = await fetch(API_BASE_URL + "/api/notes/" + id, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      return response.ok
    } catch (error) {
      console.error("Failed to delete note:", error)
      return null
    }
  }

  const getNoteById = useCallback(async (id: string) => {
    const token = await getToken()
    if (!token) {
      console.error("No token found")
      return null
    }
    try {
      const response = await fetch(API_BASE_URL + `/api/notes/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      const data = await response.json()
      return data.note
    } catch (error) {
      console.error("Failed to fetch note:", error)
      return null
    }
  }, [getToken])

  return { getAllNotes, createNote, updateNote, deleteNote, getNoteById }
}

export default useNotesAPI