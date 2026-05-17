import { render, screen } from "@testing-library/react"
import { HowItWorksSection } from "@/components/landing/HowItWorksSection"

describe("HowItWorksSection", () => {
  test("renders section heading", () => {
    render(<HowItWorksSection />)
    expect(screen.getByText(/3 Langkah Mudah/i)).toBeInTheDocument()
  })

  test("renders all 3 steps", () => {
    render(<HowItWorksSection />)
    expect(screen.getByText("Daftarkan Masjid")).toBeInTheDocument()
    expect(screen.getByText("Setup & Sesuaikan")).toBeInTheDocument()
    expect(screen.getByText("Mulai Kelola")).toBeInTheDocument()
  })
})
