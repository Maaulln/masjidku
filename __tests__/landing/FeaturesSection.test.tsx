import { render, screen } from "@testing-library/react"
import { FeaturesSection } from "@/components/landing/FeaturesSection"

describe("FeaturesSection", () => {
  test("renders section heading", () => {
    render(<FeaturesSection />)
    expect(screen.getByText(/Semua yang Dibutuhkan/i)).toBeInTheDocument()
  })

  test("renders all 6 feature titles", () => {
    render(<FeaturesSection />)
    expect(screen.getByText("Manajemen Keuangan")).toBeInTheDocument()
    expect(screen.getByText("Donasi Online")).toBeInTheDocument()
    expect(screen.getByText("Jadwal Sholat Otomatis")).toBeInTheDocument()
    expect(screen.getByText("Manajemen Jamaah")).toBeInTheDocument()
    expect(screen.getByText("Kegiatan & Event")).toBeInTheDocument()
    expect(screen.getByText("Booking Fasilitas")).toBeInTheDocument()
  })
})
