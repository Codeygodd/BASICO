"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { useNotes, type Note } from "@/hooks/use-notes"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Plus, BookOpen, Calendar, Edit, Trash2 } from "lucide-react"
import { format } from "date-fns"

const MOOD_OPTIONS = [
  { value: "great", label: "Great", emoji: "😄" },
  { value: "good", label: "Good", emoji: "😊" },
  { value: "okay", label: "Okay", emoji: "😐" },
  { value: "bad", label: "Bad", emoji: "😞" },
  { value: "terrible", label: "Terrible", emoji: "😢" },
]

interface NoteFormData {
  title: string
  content: string
  date: string
  mood?: string
  tags: string
}

export function DailyNotes() {
  const { notes, addNote, updateNote, deleteNote, getTodaysNote } = useNotes()
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingNote, setEditingNote] = useState<Note | null>(null)
  const [formData, setFormData] = useState<NoteFormData>({
    title: "",
    content: "",
    date: new Date().toISOString().split("T")[0],
    mood: "",
    tags: "",
  })

  const todaysNote = getTodaysNote()

  const resetForm = useCallback(() => {
    setFormData({
      title: "",
      content: "",
      date: new Date().toISOString().split("T")[0],
      mood: "",
      tags: "",
    })
  }, [])

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault()
    
    // Enhanced validation
    if (!formData.title.trim()) {
      console.warn("Note title is required")
      return
    }
    
    if (!formData.content.trim()) {
      console.warn("Note content is required")
      return
    }

    const noteData = {
      title: formData.title.trim(),
      content: formData.content.trim(),
      date: formData.date,
      mood: formData.mood as Note["mood"],
      tags: formData.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
    }

    try {
      if (editingNote) {
        updateNote(editingNote.id, noteData)
        setEditingNote(null)
      } else {
        addNote(noteData)
        setIsAddDialogOpen(false)
      }
      resetForm()
    } catch (error) {
      console.error("Error submitting note:", error)
    }
  }, [formData, editingNote, addNote, updateNote, resetForm])

  const handleEdit = useCallback((note: Note) => {
    setEditingNote(note)
    setFormData({
      title: note.title,
      content: note.content,
      date: note.date,
      mood: note.mood || "",
      tags: note.tags.join(", "),
    })
  }, [])

  const handleCancel = useCallback(() => {
    setIsAddDialogOpen(false)
    setEditingNote(null)
    resetForm()
  }, [resetForm])

  const getMoodEmoji = (mood?: string) => {
    return MOOD_OPTIONS.find((option) => option.value === mood)?.emoji || ""
  }

  const handleTitleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, title: e.target.value }))
  }, [])

  const handleContentChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, content: e.target.value }))
  }, [])

  const handleDateChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, date: e.target.value }))
  }, [])

  const handleMoodChange = useCallback((value: string) => {
    setFormData((prev) => ({ ...prev, mood: value }))
  }, [])

  const handleTagsChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, tags: e.target.value }))
  }, [])

  // Check if form is valid
  const isFormValid = formData.title.trim() && formData.content.trim()

  const NoteForm = () => (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="title">Title *</Label>
        <Input
          id="title"
          value={formData.title}
          onChange={handleTitleChange}
          placeholder="What's on your mind today?"
          required
          autoFocus
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="date">Date *</Label>
          <Input 
            id="date" 
            type="date" 
            value={formData.date} 
            onChange={handleDateChange} 
            required 
            max={new Date().toISOString().split('T')[0]} // Prevent future dates
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="mood">Mood (Optional)</Label>
          <Select value={formData.mood} onValueChange={handleMoodChange}>
            <SelectTrigger>
              <SelectValue placeholder="How are you feeling?" />
            </SelectTrigger>
            <SelectContent>
              {MOOD_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  <div className="flex items-center space-x-2">
                    <span>{option.emoji}</span>
                    <span>{option.label}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="content">Content *</Label>
        <Textarea
          id="content"
          value={formData.content}
          onChange={handleContentChange}
          placeholder="Write about your day, thoughts, or experiences..."
          rows={6}
          required
          className="min-h-[120px] resize-y"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="tags">Tags (Optional)</Label>
        <Input
          id="tags"
          value={formData.tags}
          onChange={handleTagsChange}
          placeholder="work, personal, goals (comma separated)"
        />
        {formData.tags && (
          <div className="flex flex-wrap gap-1 mt-2">
            {formData.tags.split(',').map((tag, index) => {
              const trimmedTag = tag.trim()
              return trimmedTag ? (
                <Badge key={index} variant="outline" className="text-xs">
                  {trimmedTag}
                </Badge>
              ) : null
            })}
          </div>
        )}
      </div>

      <DialogFooter>
        <Button
          type="button"
          variant="outline"
          onClick={handleCancel}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={!isFormValid}>
          {editingNote ? "Update Note" : "Save Note"}
        </Button>
      </DialogFooter>
    </form>
  )

  return (
    <div className="space-y-6">
      {/* Today's Note Quick Access */}
      {todaysNote && (
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base flex items-center space-x-2">
                <Calendar className="h-4 w-4" />
                <span>Today's Note</span>
                {todaysNote.mood && <span>{getMoodEmoji(todaysNote.mood)}</span>}
              </CardTitle>
              <Button variant="ghost" size="sm" onClick={() => handleEdit(todaysNote)}>
                <Edit className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <h4 className="font-medium mb-2">{todaysNote.title}</h4>
            <p className="text-sm text-muted-foreground line-clamp-3">{todaysNote.content}</p>
            {todaysNote.tags.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-3">
                {todaysNote.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Add Note Button */}
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Daily Notes</h3>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Note
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add Daily Note</DialogTitle>
              <DialogDescription>Capture your thoughts, experiences, and reflections.</DialogDescription>
            </DialogHeader>
            <NoteForm />
          </DialogContent>
        </Dialog>
      </div>

      {/* Edit Note Dialog */}
      <Dialog open={!!editingNote} onOpenChange={(open) => {
        if (!open) {
          setEditingNote(null)
          resetForm()
        }
      }}>
        <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Note</DialogTitle>
            <DialogDescription>Update your note content and details.</DialogDescription>
          </DialogHeader>
          <NoteForm />
        </DialogContent>
      </Dialog>

      {/* Notes List */}
      <div className="space-y-4">
        {notes.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <BookOpen className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No notes yet. Start journaling to track your daily thoughts!</p>
          </div>
        ) : (
          notes.map((note) => (
            <Card key={note.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <CardTitle className="text-base">{note.title}</CardTitle>
                    {note.mood && <span>{getMoodEmoji(note.mood)}</span>}
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-muted-foreground">
                      {format(new Date(note.date), "MMM dd, yyyy")}
                    </span>
                    <Button variant="ghost" size="sm" onClick={() => handleEdit(note)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => {
                        if (confirm("Are you sure you want to delete this note?")) {
                          deleteNote(note.id)
                        }
                      }}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3 whitespace-pre-wrap line-clamp-3">
                  {note.content}
                </p>
                {note.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {note.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}