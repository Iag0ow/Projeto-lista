"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Search, Edit, Trash2 } from "lucide-react"
import { EntryFormModal } from "./entry-form-modal"

export interface MediaEntry {
  id: string
  title: string
  type: "anime" | "manga" | "manhwa"
  status: "watching" | "completed" | "plan-to-watch" | "dropped" | "on-hold"
  rating: "loved" | "liked" | "disliked" | "dropped" | "favorited" | "not-rated" // Added not-rated option
  progress: string
  totalEpisodes?: string
  genre: string[]
  imageUrl?: string
  notes?: string
}

const sampleData: MediaEntry[] = [
  {
    id: "1",
    title: "Attack on Titan",
    type: "anime",
    status: "completed",
    rating: "loved",
    progress: "87/87",
    totalEpisodes: "87",
    genre: ["Action", "Drama", "Fantasy"],
    imageUrl: "/anime-poster.png",
  },
  {
    id: "2",
    title: "Solo Leveling",
    type: "manhwa",
    status: "watching",
    rating: "favorited",
    progress: "150/200",
    genre: ["Action", "Fantasy", "Adventure"],
    imageUrl: "/solo-leveling-inspired-cover.png",
  },
  {
    id: "3",
    title: "One Piece",
    type: "manga",
    status: "watching",
    rating: "loved",
    progress: "1095/ongoing",
    genre: ["Adventure", "Comedy", "Action"],
    imageUrl: "/one-piece-manga-cover.png",
  },
]

export function CollectionBrowser() {
  const [entries, setEntries] = useState<MediaEntry[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState<string>("all")
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [filterRating, setFilterRating] = useState<string>("all") // Added rating filter state
  const [editingEntry, setEditingEntry] = useState<MediaEntry | undefined>()
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)

  useEffect(() => {
    const loadEntries = () => {
      const stored = localStorage.getItem("media-collection")
      if (stored) {
        setEntries(JSON.parse(stored))
      } else {
        setEntries(sampleData)
        localStorage.setItem("media-collection", JSON.stringify(sampleData))
      }
    }

    loadEntries()

    const handleStorageChange = () => {
      loadEntries()
    }

    window.addEventListener("storage", handleStorageChange)
    return () => window.removeEventListener("storage", handleStorageChange)
  }, [])

  const filteredEntries = entries.filter((entry) => {
    const matchesSearch = entry.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === "all" || entry.type === filterType
    const matchesStatus = filterStatus === "all" || entry.status === filterStatus
    const matchesRating = filterRating === "all" || entry.rating === filterRating // Added rating filter logic
    return matchesSearch && matchesType && matchesStatus && matchesRating
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
      case "watching":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
      case "plan-to-watch":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
      case "dropped":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
      case "on-hold":
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "anime":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300"
      case "manga":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300"
      case "manhwa":
        return "bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-300"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const handleEdit = (entry: MediaEntry) => {
    setEditingEntry(entry)
    setIsEditModalOpen(true)
  }

  const handleSave = (updatedEntry: MediaEntry) => {
    const updated = entries.map((entry) => (entry.id === updatedEntry.id ? updatedEntry : entry))
    setEntries(updated)
    localStorage.setItem("media-collection", JSON.stringify(updated))
  }

  const handleDelete = (entryId: string) => {
    if (confirm("Tem certeza que deseja excluir este item?")) {
      const updated = entries.filter((entry) => entry.id !== entryId)
      setEntries(updated)
      localStorage.setItem("media-collection", JSON.stringify(updated))
    }
  }

  const getRatingDisplay = (rating: string) => {
    switch (rating) {
      case "not-rated": // Added not-rated case
        return { emoji: "⚪", label: "Não avaliado" }
      case "loved":
        return { emoji: "💚", label: "Amei" }
      case "liked":
        return { emoji: "👍", label: "Gostei" }
      case "disliked":
        return { emoji: "👎", label: "Não Gostei" }
      case "dropped":
        return { emoji: "💀", label: "Abandonei" }
      case "favorited":
        return { emoji: "⭐", label: "Favorito" }
      default:
        return { emoji: "⚪", label: "Não avaliado" } // Changed default to not-rated
    }
  }

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Pesquisar sua coleção..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue placeholder="Tipo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos os Tipos</SelectItem>
            <SelectItem value="anime">Anime</SelectItem>
            <SelectItem value="manga">Mangá</SelectItem>
            <SelectItem value="manhwa">Manhwa</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos os Status</SelectItem>
            <SelectItem value="watching">Assistindo</SelectItem>
            <SelectItem value="completed">Concluído</SelectItem>
            <SelectItem value="plan-to-watch">Pretendo Assistir</SelectItem>
            <SelectItem value="on-hold">Pausado</SelectItem>
            <SelectItem value="dropped">Abandonado</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filterRating} onValueChange={setFilterRating}>
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue placeholder="Avaliação" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas as Avaliações</SelectItem>
            <SelectItem value="not-rated">⚪ Não avaliado</SelectItem> {/* Added not-rated filter option */}
            <SelectItem value="loved">💚 Amei</SelectItem>
            <SelectItem value="liked">👍 Gostei</SelectItem>
            <SelectItem value="disliked">👎 Não Gostei</SelectItem>
            <SelectItem value="dropped">💀 Abandonei</SelectItem>
            <SelectItem value="favorited">⭐ Favorito</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Collection Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredEntries.map((entry) => {
          const ratingDisplay = getRatingDisplay(entry.rating)
          return (
            <Card key={entry.id} className="overflow-hidden hover:shadow-lg transition-shadow group">
              <div className="aspect-[3/4] relative overflow-hidden">
                <img
                  src={entry.imageUrl || "/placeholder.svg"}
                  alt={entry.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                  <Button size="sm" variant="secondary" onClick={() => handleEdit(entry)} className="h-8 w-8 p-0">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => handleDelete(entry.id)}
                    className="h-8 w-8 p-0"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-lg leading-tight line-clamp-2">{entry.title}</CardTitle>
                  <div className="flex items-center gap-1 shrink-0">
                    <span className="text-lg">{ratingDisplay.emoji}</span>
                    <span className="text-sm font-medium">{ratingDisplay.label}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0 space-y-3">
                <div className="flex gap-2">
                  <Badge className={getTypeColor(entry.type)} variant="secondary">
                    {entry.type === "anime" ? "Anime" : entry.type === "manga" ? "Mangá" : "Manhwa"}
                  </Badge>
                  <Badge className={getStatusColor(entry.status)} variant="secondary">
                    {entry.status === "watching"
                      ? "Assistindo"
                      : entry.status === "completed"
                        ? "Concluído"
                        : entry.status === "plan-to-watch"
                          ? "Pretendo Assistir"
                          : entry.status === "on-hold"
                            ? "Pausado"
                            : entry.status === "dropped"
                              ? "Abandonado"
                              : entry.status}
                  </Badge>
                </div>
                <div className="text-sm text-muted-foreground">Progresso: {entry.progress}</div>
                <div className="flex flex-wrap gap-1">
                  {entry.genre.slice(0, 3).map((g) => (
                    <Badge key={g} variant="outline" className="text-xs">
                      {g}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {filteredEntries.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Nenhum item encontrado com os critérios selecionados.</p>
        </div>
      )}

      {/* Edit Modal */}
      <EntryFormModal
        open={isEditModalOpen}
        onOpenChange={setIsEditModalOpen}
        entry={editingEntry}
        onSave={handleSave}
      />
    </div>
  )
}
