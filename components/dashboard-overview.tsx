"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { BookOpen, Play, Clock, Star, TrendingUp, Calendar } from "lucide-react"
import type { MediaEntry } from "./collection-browser"

export function DashboardOverview() {
  const [entries, setEntries] = useState<MediaEntry[]>([])
  const [isLoaded, setIsLoaded] = useState(false) // Novo estado

  useEffect(() => {
    const loadEntries = () => {
      const stored = localStorage.getItem("media-collection")
      if (stored) {
        setEntries(JSON.parse(stored))
      }
      setIsLoaded(true) // Marca como carregado
    }

    loadEntries()

    const handleStorageChange = () => {
      loadEntries()
    }

    window.addEventListener("storage", handleStorageChange)
    return () => window.removeEventListener("storage", handleStorageChange)
  }, [])

  // Calculate statistics
  const totalEntries = entries.length
  const animeCount = entries.filter((e) => e.type === "anime").length
  const mangaCount = entries.filter((e) => e.type === "manga").length
  const manhwaCount = entries.filter((e) => e.type === "manhwa").length

  const watchingCount = entries.filter((e) => e.status === "watching").length
  const completedCount = entries.filter((e) => e.status === "completed").length
  const planToWatchCount = entries.filter((e) => e.status === "plan-to-watch").length
  const onHoldCount = entries.filter((e) => e.status === "on-hold").length
  const droppedCount = entries.filter((e) => e.status === "dropped").length

  const getRatingPoints = (rating: string) => {
    switch (rating) {
      case "favorited":
        return 10
      case "loved":
        return 8
      case "liked":
        return 6
      case "disliked":
        return 3
      case "dropped":
        return 1
      case "not-rated": // Added not-rated case that returns null to exclude from average
        return null
      default:
        return null
    }
  }

  const ratedEntries = entries.filter((entry) => getRatingPoints(entry.rating) !== null)
  const averageRating =
    ratedEntries.length > 0
      ? (
          ratedEntries.reduce((sum, entry) => sum + (getRatingPoints(entry.rating) || 0), 0) / ratedEntries.length
        ).toFixed(1)
      : "0.0"

  const completionRate = totalEntries > 0 ? Math.round((completedCount / totalEntries) * 100) : 0

  // Recent entries (last 5 added, simulated by highest IDs)
 const recentEntries = [...entries].sort((a, b) => Number.parseInt(b.id) - Number.parseInt(a.id)).slice(0, 3)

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

  const lovedCount = entries.filter((e) => e.rating === "loved").length
  const likedCount = entries.filter((e) => e.rating === "liked").length
  const dislikedCount = entries.filter((e) => e.rating === "disliked").length
  const favoritedCount = entries.filter((e) => e.rating === "favorited").length
  const ratingDroppedCount = entries.filter((e) => e.rating === "dropped").length
  const notRatedCount = entries.filter((e) => e.rating === "not-rated").length // Added not-rated count

  if (!isLoaded) {
    return (
      <Card className="mb-8">
        <CardContent className="flex items-center justify-center py-12">
          <div className="text-center">
            <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Carregando...</h3>
            <p className="text-muted-foreground">
              Aguarde enquanto os dados são carregados.
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (totalEntries === 0) {
    return (
      <Card className="mb-8">
        <CardContent className="flex items-center justify-center py-12">
          <div className="text-center">
            <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Comece Sua Coleção</h3>
            <p className="text-muted-foreground">
              Adicione seu primeiro anime, mangá ou manhwa para ver as estatísticas do painel.
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6 mb-8">
      {/* Main Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Itens</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalEntries}</div>
            <div className="flex gap-2 mt-2">
              <Badge variant="outline" className="text-xs">
                {animeCount} Animes
              </Badge>
              <Badge variant="outline" className="text-xs">
                {mangaCount} Mangás
              </Badge>
              <Badge variant="outline" className="text-xs">
                {manhwaCount} Manhwas
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Assistindo Atualmente</CardTitle>
            <Play className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{watchingCount}</div>
            <p className="text-xs text-muted-foreground">
              {planToWatchCount} planejados • {onHoldCount} pausados
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Taxa de Conclusão</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completionRate}%</div>
            <Progress value={completionRate} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-1">
              {completedCount} de {totalEntries} concluídos
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avaliação Média</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{averageRating}</div>
            <div className="flex items-center gap-1 mt-1 text-sm">
              <span>⭐{favoritedCount}</span>
              <span>💚{lovedCount}</span>
              <span>👍{likedCount}</span>
              <span>👎{dislikedCount}</span>
              <span>💀{ratingDroppedCount}</span>
              {notRatedCount > 0 && <span>⚪{notRatedCount}</span>} {/* Added not-rated count display */}
            </div>
            <span className="text-xs text-muted-foreground">
              de 10 pontos • {ratedEntries.length} avaliados {/* Show count of rated entries */}
            </span>
          </CardContent>
        </Card>
      </div>

      {/* Status Breakdown and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Divisão por Status
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Badge className={getStatusColor("watching")} variant="secondary">
                  Assistindo
                </Badge>
                <span className="font-medium">{watchingCount}</span>
              </div>
              <div className="flex items-center justify-between">
                <Badge className={getStatusColor("completed")} variant="secondary">
                  Concluído
                </Badge>
                <span className="font-medium">{completedCount}</span>
              </div>
              <div className="flex items-center justify-between">
                <Badge className={getStatusColor("plan-to-watch")} variant="secondary">
                  Pretendo Assistir
                </Badge>
                <span className="font-medium">{planToWatchCount}</span>
              </div>
              <div className="flex items-center justify-between">
                <Badge className={getStatusColor("on-hold")} variant="secondary">
                  Pausado
                </Badge>
                <span className="font-medium">{onHoldCount}</span>
              </div>
              <div className="flex items-center justify-between">
                <Badge className={getStatusColor("dropped")} variant="secondary">
                  Abandonado
                </Badge>
                <span className="font-medium">{droppedCount}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Atividade Recente
            </CardTitle>
          </CardHeader>
          <CardContent>
            {recentEntries.length > 0 ? (
              <div className="space-y-3">
                {recentEntries.map((entry) => {
                  const getRatingDisplay = (rating: string) => {
                    switch (rating) {
                      case "not-rated": // Added not-rated case
                        return "⚪"
                      case "loved":
                        return "💚"
                      case "liked":
                        return "👍"
                      case "disliked":
                        return "👎"
                      case "dropped":
                        return "💀"
                      case "favorited":
                        return "⭐"
                      default:
                        return "⚪" // Changed default to not-rated emoji
                    }
                  }

                  return (
                    <div key={entry.id} className="flex items-center gap-3 p-2 rounded-lg bg-muted/50">
                      <img
                        src={entry.imageUrl || "/placeholder.svg"}
                        alt={entry.title}
                        className="w-10 h-14 object-cover rounded"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{entry.title}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge className={getTypeColor(entry.type)} variant="secondary" className="text-xs">
                            {entry.type === "anime" ? "Anime" : entry.type === "manga" ? "Mangá" : "Manhwa"}
                          </Badge>
                          <Badge className={getStatusColor(entry.status)} variant="secondary" className="text-xs">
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
                      </div>
                      <div className="text-lg">{getRatingDisplay(entry.rating)}</div>
                    </div>
                  )
                })}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-4">Nenhuma atividade recente</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
