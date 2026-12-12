import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <h1 className="text-2xl font-semibold">Portfólio — Anderson</h1>
    </main>
  )
}
