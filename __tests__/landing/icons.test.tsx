// __tests__/landing/icons.test.tsx
import { render } from "@testing-library/react"
import {
  MosqueIcon, StarIcon, PlusIcon, PlayIcon,
  ClockIcon, CheckIcon, MoneyIcon, QrisIcon,
  PrayerIcon, PeopleIcon, CalendarIcon, KeyIcon,
} from "@/components/landing/icons"

const ICONS = [
  MosqueIcon, StarIcon, PlusIcon, PlayIcon,
  ClockIcon, CheckIcon, MoneyIcon, QrisIcon,
  PrayerIcon, PeopleIcon, CalendarIcon, KeyIcon,
]

test.each(ICONS)("%s renders without error", (Icon) => {
  const { container } = render(<Icon />)
  expect(container.querySelector("svg")).toBeInTheDocument()
})
