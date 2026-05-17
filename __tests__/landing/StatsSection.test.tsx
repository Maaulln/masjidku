import { render, screen } from "@testing-library/react"
import { StatsSection } from "@/components/landing/StatsSection"

describe("StatsSection", () => {
  test("renders all 4 statistics", () => {
    render(<StatsSection />)
    expect(screen.getByText("500+")).toBeInTheDocument()
    expect(screen.getByText("Rp 2M+")).toBeInTheDocument()
    expect(screen.getByText("10.000+")).toBeInTheDocument()
    expect(screen.getByText("34")).toBeInTheDocument()
  })

  test("renders stat labels", () => {
    render(<StatsSection />)
    expect(screen.getByText("Masjid Terdaftar")).toBeInTheDocument()
    expect(screen.getByText("Donasi Tersalur")).toBeInTheDocument()
    expect(screen.getByText("Jamaah Aktif")).toBeInTheDocument()
    expect(screen.getByText("Provinsi")).toBeInTheDocument()
  })
})
