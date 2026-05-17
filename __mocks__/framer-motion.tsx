import React from "react"

type AnyProps = Record<string, unknown>

const stripMotionProps = ({
  initial, animate, exit, variants, transition,
  whileHover, whileInView, whileTap, viewport,
  ...rest
}: AnyProps) => rest

const createMotionComponent = (tag: string) =>
  React.forwardRef(({ children, ...props }: AnyProps, ref: React.Ref<unknown>) => {
    const cleaned = stripMotionProps(props)
    return React.createElement(tag, { ...cleaned, ref }, children)
  })

export const motion = new Proxy({} as Record<string, ReturnType<typeof createMotionComponent>>, {
  get: (_, key: string) => createMotionComponent(key),
})

export const AnimatePresence = ({ children }: { children: React.ReactNode }) => <>{children}</>
export const useAnimation = () => ({ start: jest.fn(), stop: jest.fn() })
export const useInView = () => true
export const useMotionValue = (initial: number) => ({ get: () => initial, set: jest.fn() })
