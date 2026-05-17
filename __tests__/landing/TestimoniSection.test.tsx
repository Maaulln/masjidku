import { render, screen } from "@testing-library/react"
import { TestimoniSection } from "@/components/landing/TestimoniSection"

describe("TestimoniSection", () => {
  test("renders section heading", () => {
    render(<TestimoniSection />)
    expect(screen.getByText(/Kata Pengurus Masjid/i)).toBeInTheDocument()
  })

  test("renders all 3 testimonials", () => {
    render(<TestimoniSection />)
    expect(screen.getByText("Ust. Ahmad Fauzi")).toBeInTheDocument()
    expect(screen.getByText("Pak Rudi Santoso")).toBeInTheDocument()
    expect(screen.getByText("Ibu Siti Rahayu")).toBeInTheDocument()
  })

  test("renders star ratings", () => {
    render(<TestimoniSection />)
    const ratings = screen.getAllByText("★★★★★")
    expect(ratings).toHaveLength(3)
  })
})
