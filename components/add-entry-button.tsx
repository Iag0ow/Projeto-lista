"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { EntryFormModal } from "./entry-form-modal"
import type { MediaEntry } from "./collection-browser"

export function AddEntryButton() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleSave = (entry: MediaEntry) => {
    const existing = JSON.parse(localStorage.getItem("media-collection") || "[]")
    const updated = [...existing, entry]
    localStorage.setItem("media-collection", JSON.stringify(updated))

    // Trigger a storage event to update the collection browser
    window.dispatchEvent(new Event("storage"))
  }

  return (
    <>
      <Button onClick={() => setIsModalOpen(true)} className="gap-2">
        <Plus className="h-4 w-4" />
        Adicionar Item
      </Button>
      <EntryFormModal open={isModalOpen} onOpenChange={setIsModalOpen} onSave={handleSave} />
    </>
  )
}
