"use client"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useEffect } from "react"

// A nav link with its keyboard shortcut hint. It is highlighted while its
// route is the current page, or a parent of it (/blog stays lit on a post).
function NavLink({
  href,
  shortcut,
  label,
  prefetch,
}: {
  href: string
  shortcut: string
  label: string
  prefetch?: boolean
}) {
  const pathname = usePathname()
  const active =
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`)

  return (
    <Link
      href={href}
      prefetch={prefetch}
      aria-current={active ? "page" : undefined}
      className={`transition-colors duration-200 py-2 px-1.5 sm:px-0 sm:py-0 ${
        active ? "text-accent" : "hover:text-accent"
      }`}
    >
      <span className="hidden sm:inline">[{shortcut}] </span>
      {label}
    </Link>
  )
}

export function Navbar() {
  const router = useRouter()

  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      // Don't trigger if any input elements are focused or if event target is an input
      if (
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "TEXTAREA" ||
        event.target instanceof HTMLInputElement
      ) {
        return
      }

      if (event.metaKey || event.ctrlKey || event.altKey) {
        return
      }

      const key = event.key.toLowerCase()

      switch (key) {
        case "h":
          router.push("/")
          break
        case "b":
          router.push("/blog")
          break
        case "p":
          router.push("/projects")
          break
        case "w":
          router.push("/work")
          break
        default:
          if (event.code === "KeyW") {
            router.push("/work")
          }
          break
      }
    }

    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [router])

  return (
    <nav className="flex items-center justify-between mb-12 text-sm">
      <div className="flex space-x-1 sm:space-x-4">
        <NavLink href="/" shortcut="h" label="home" />
        <NavLink href="/blog" shortcut="b" label="blog" prefetch />
        <NavLink href="/work" shortcut="w" label="work" />
        <NavLink href="/projects" shortcut="p" label="projects" />
      </div>
    </nav>
  )
}
