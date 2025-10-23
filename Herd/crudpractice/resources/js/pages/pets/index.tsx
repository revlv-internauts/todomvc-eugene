import { Sidebarr } from '@/components/app-sidebar'
import { PetTable } from '@/components/pets-table'
import { useState } from 'react'

type Pet = Record<string, unknown>

interface Props {
  pets: Pet[]
}

export default function PetIndex({ pets }: Props) {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebarr />
      <main className="flex-1 p-6 overflow-y-auto">
        <h1 className="text-2xl font-semibold mb-6 text-gray-800">
          Pets
        </h1>
        <PetTable pets={pets} />
      </main>
    </div>
  )
}
