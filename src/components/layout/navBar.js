import React, { useEffect, useRef, useState } from "react"
import { Link } from "gatsby"
import * as styles from "./navBar.module.css"
import WebRing from "../webRing"

const primaryLinks = [
  { to: "/", title: "Home" },
  { to: "/enneagram", title: "Enneagram" },
]

const courseLinks = [
  { to: "/course", title: "Humanistic Architecture" },
  { to: "/techlead-course", title: "Tech Leadership" },
  { to: "/large-scale-course", title: "Design Large Scale System" },
  { to: "/upcoming-courses", title: "Upcoming Courses" },
  { to: "/otherCourses", title: "Other Courses" },
]

function NavLink({ to, children, onClick }) {
  return (
    <Link
      activeClassName={styles.navBarLinkActive}
      className={styles.navBarLink}
      to={to}
      onClick={onClick}
    >
      {children}
    </Link>
  )
}

function CoursesMenu({ mobile = false, courseActive, onNavigate }) {
  const menu = useRef(null)

  useEffect(() => {
    if (mobile) return
    const closeOutside = event => {
      if (!menu.current.contains(event.target)) menu.current.open = false
    }
    document.addEventListener("pointerdown", closeOutside)
    return () => document.removeEventListener("pointerdown", closeOutside)
  }, [mobile])

  return (
    <details
      ref={menu}
      className={styles.coursesMenu}
      open={mobile && courseActive}
      onBlur={event => {
        if (!mobile && !event.currentTarget.contains(event.relatedTarget)) {
          event.currentTarget.open = false
        }
      }}
      onKeyDown={event => {
        if (event.key !== "Escape" || !menu.current.open) return
        event.stopPropagation()
        menu.current.open = false
        menu.current.querySelector("summary").focus()
      }}
    >
      <summary
        className={`${styles.navBarLink} ${
          courseActive ? styles.navBarLinkActive : ""
        }`}
      >
        Courses
      </summary>
      <ul className={styles.courseLinks}>
        {courseLinks.map(({ to, title }) => (
          <li key={to}>
            <NavLink
              to={to}
              onClick={() => {
                menu.current.open = false
                if (onNavigate) onNavigate()
              }}
            >
              {title}
            </NavLink>
          </li>
        ))}
      </ul>
    </details>
  )
}

function NavigationLinks({ mobile, courseActive, onNavigate }) {
  return (
    <>
      {primaryLinks.map(({ to, title }) => (
        <li key={to}>
          <NavLink to={to} onClick={onNavigate}>
            {title}
          </NavLink>
        </li>
      ))}
      <li>
        <CoursesMenu
          mobile={mobile}
          courseActive={courseActive}
          onNavigate={onNavigate}
        />
      </li>
      <li>
        <NavLink to="/talks" onClick={onNavigate}>
          Talks
        </NavLink>
      </li>
    </>
  )
}

function HamburgerMenu({ courseActive }) {
  const [isOpen, setIsOpen] = useState(false)
  const toggle = useRef(null)
  const close = () => setIsOpen(false)

  return (
    <div
      className={styles.mobileNav}
      onKeyDown={event => {
        if (event.key === "Escape" && isOpen) {
          close()
          toggle.current.focus()
        }
      }}
    >
      <button
        ref={toggle}
        type="button"
        className={styles.menuToggle}
        aria-label={isOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        onClick={() => setIsOpen(open => !open)}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d={isOpen ? "M5 5l14 14M19 5L5 19" : "M3 6h18M3 12h18M3 18h18"}
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      </button>
      {isOpen && (
        <div className={styles.overlay} onClick={close} aria-hidden="true" />
      )}
      <div
        id="mobile-navigation"
        className={styles.mobilePanel}
        hidden={!isOpen}
      >
        {isOpen && (
          <ul className={styles.navBarMenus}>
            <NavigationLinks
              mobile
              courseActive={courseActive}
              onNavigate={close}
            />
          </ul>
        )}
      </div>
    </div>
  )
}

export default function NavBar({ pathname }) {
  const courseActive = courseLinks.some(
    ({ to }) => pathname.replace(/\/$/, "") === to
  )

  return (
    <nav className={styles.navBar} aria-label="Main navigation">
      <ul className={`${styles.navBarMenus} ${styles.desktopNav}`}>
        <NavigationLinks courseActive={courseActive} />
        <li>
          <WebRing />
        </li>
      </ul>
      <HamburgerMenu key={pathname} courseActive={courseActive} />
    </nav>
  )
}
