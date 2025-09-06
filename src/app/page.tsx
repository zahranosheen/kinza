import { Header } from "@/app/components/header"
import { Hero } from "@/app/components/hero"
import { Features } from "@/app/components/features"
import { Footer } from "@/app/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Features />
      <Footer />
    </main>
  )
}