import { render, screen } from "@testing-library/react"
import { Footer } from "@/components/landing/Footer"

jest.mock("next/link", () => ({
  __esModule: true,
  default: ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  ),
}))

describe("Footer", () => {
  test("renders brand name", () => {
    render(<Footer />)
    expect(screen.getByText("MasjidKu")).toBeInTheDocument()
  })

  test("renders copyright", () => {
    render(<Footer />)
    expect(screen.getByText(/2025 MasjidKu/i)).toBeInTheDocument()
  })

  test("renders platform links", () => {
    render(<Footer />)
    expect(screen.getByText("Fitur")).toBeInTheDocument()
    expect(screen.getByText("Cara Kerja")).toBeInTheDocument()
  })
})
