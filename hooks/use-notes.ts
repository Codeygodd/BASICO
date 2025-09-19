"use client"

import { useState, useEffect, useCallback } from "react"

export interface Note {
  id: string
  title: string
  content: string
  date: string
  mood?: "great" | "good" | "okay" | "bad" | "terrible"
  tags: string[]
  createdAt: string
  updatedAt: string
}

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Load notes from localStorage on mount
  useEffect(() => {
    const savedNotes = localStorage.getItem("basico-notes")
    if (savedNotes) {
      try {
        setNotes(JSON.parse(savedNotes))
      } catch (error) {
        console.error("Error loading notes:", error)
      }
    }
    setIsLoading(false)
  }, [])

  // Save notes to localStorage whenever notes change
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem("basico-notes", JSON.stringify(notes))
    }
  }, [notes, isLoading])

  const addNote = useCallback((noteData: Omit<Note, "id" | "createdAt" | "updatedAt">) => {
    const newNote: Note = {
      ...noteData,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    setNotes((prev) => [newNote, ...prev])
  }, [])

  const updateNote = useCallback((id: string, updates: Partial<Note>) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id
          ? {
              ...note,
              ...updates,
              updatedAt: new Date().toISOString(),
            }
          : note,
      ),
    )
  }, [])

  const deleteNote = useCallback((id: string) => {
    setNotes((prev) => prev.filter((note) => note.id !== id))
  }, [])

  const getTodaysNote = useCallback(() => {
    const today = new Date().toISOString().split("T")[0]
    return notes.find((note) => note.date === today)
  }, [notes])

  const getNotesByMonth = useCallback(
    (month: string) => {
      return notes.filter((note) => note.date.startsWith(month))
    },
    [notes],
  )

  return {
    notes,
    isLoading,
    addNote,
    updateNote,
    deleteNote,
    getTodaysNote,
    getNotesByMonth,
  }
}
