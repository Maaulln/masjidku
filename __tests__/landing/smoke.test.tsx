import { render, screen } from "@testing-library/react"

function PlaceholderPage() {
  return <main><h1>MasjidKu</h1></main>
}

test("placeholder renders", () => {
  render(<PlaceholderPage />)
  expect(screen.getByText("MasjidKu")).toBeInTheDocument()
})
