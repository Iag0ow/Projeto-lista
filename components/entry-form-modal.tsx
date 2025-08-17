"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { X, Plus } from "lucide-react"
import type { MediaEntry } from "./collection-browser"

interface EntryFormModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  entry?: MediaEntry
  onSave: (entry: MediaEntry) => void
}

export function EntryFormModal({ open, onOpenChange, entry, onSave }: EntryFormModalProps) {
  const [formData, setFormData] = useState<Partial<MediaEntry>>({
    title: "",
    type: "anime",
    status: "plan-to-watch",
    rating: "not-rated", // Changed default to not-rated
    progress: "",
    totalEpisodes: "",
    genre: [],
    imageUrl: "",
    notes: "",
  })
  const [newGenre, setNewGenre] = useState("")

  useEffect(() => {
    if (entry) {
      setFormData(entry)
    } else {
      setFormData({
        title: "",
        type: "anime",
        status: "plan-to-watch",
        rating: "not-rated", // Default to "not-rated"
        progress: "",
        totalEpisodes: "",
        genre: [],
        imageUrl: "",
        notes: "",
      })
    }
  }, [entry, open])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.title) return

    const newEntry: MediaEntry = {
      id: entry?.id || Date.now().toString(),
      title: formData.title!,
      type: formData.type as MediaEntry["type"],
      status: formData.status as MediaEntry["status"],
      rating: formData.rating || "not-rated", // Default to "not-rated"
      progress: formData.progress || "",
      totalEpisodes: formData.totalEpisodes,
      genre: formData.genre || [],
      imageUrl: formData.imageUrl,
      notes: formData.notes,
    }

    onSave(newEntry)
    onOpenChange(false)
  }

  const addGenre = () => {
    if (newGenre.trim() && !formData.genre?.includes(newGenre.trim())) {
      setFormData((prev) => ({
        ...prev,
        genre: [...(prev.genre || []), newGenre.trim()],
      }))
      setNewGenre("")
    }
  }

  const removeGenre = (genreToRemove: string) => {
    setFormData((prev) => ({
      ...prev,
      genre: prev.genre?.filter((g) => g !== genreToRemove) || [],
    }))
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{entry ? "Editar Item" : "Adicionar Novo Item"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">Título *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                placeholder="Digite o título..."
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="type">Tipo</Label>
              <Select
                value={formData.type}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, type: value as MediaEntry["type"] }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="anime">Anime</SelectItem>
                  <SelectItem value="manga">Manga</SelectItem>
                  <SelectItem value="manhwa">Manhwa</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select
                value={formData.status}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, status: value as MediaEntry["status"] }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="watching">Assistindo</SelectItem>
                  <SelectItem value="completed">Concluído</SelectItem>
                  <SelectItem value="plan-to-watch">Pretendo Assistir</SelectItem>
                  <SelectItem value="on-hold">Pausado</SelectItem>
                  <SelectItem value="dropped">Abandonado</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="rating">Avaliação</Label>
              <Select
                value={formData.rating as string}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, rating: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="not-rated">⚪ Não avaliado</SelectItem>
                  <SelectItem value="loved">💚 Amei</SelectItem>
                  <SelectItem value="liked">👍 Gostei</SelectItem>
                  <SelectItem value="disliked">👎 Não Gostei</SelectItem>
                  <SelectItem value="dropped">💀 Abandonei</SelectItem>
                  <SelectItem value="favorited">⭐ Favorito</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="progress">Progresso</Label>
              <Input
                id="progress"
                value={formData.progress}
                onChange={(e) => setFormData((prev) => ({ ...prev, progress: e.target.value }))}
                placeholder="ex: 12/24 ou 150/em andamento"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="totalEpisodes">Total de Episódios/Capítulos</Label>
              <Input
                id="totalEpisodes"
                value={formData.totalEpisodes}
                onChange={(e) => setFormData((prev) => ({ ...prev, totalEpisodes: e.target.value }))}
                placeholder="ex: 24 ou em andamento"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="imageUrl">URL da Imagem de Capa</Label>
            <Input
              id="imageUrl"
              value={formData.imageUrl}
              onChange={(e) => setFormData((prev) => ({ ...prev, imageUrl: e.target.value }))}
              placeholder="https://exemplo.com/imagem.jpg"
            />
          </div>

          <div className="space-y-2">
            <Label>Gêneros</Label>
            <div className="flex gap-2 mb-2">
              <Input
                value={newGenre}
                onChange={(e) => setNewGenre(e.target.value)}
                placeholder="Adicionar gênero..."
                onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addGenre())}
              />
              <Button type="button" onClick={addGenre} size="sm">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.genre?.map((genre) => (
                <Badge key={genre} variant="secondary" className="gap-1">
                  {genre}
                  <button
                    type="button"
                    onClick={() => removeGenre(genre)}
                    className="hover:bg-destructive/20 rounded-full p-0.5"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Anotações</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData((prev) => ({ ...prev, notes: e.target.value }))}
              placeholder="Anotações pessoais, pensamentos, recomendações..."
              rows={3}
            />
          </div>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit">{entry ? "Atualizar Item" : "Adicionar Item"}</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
