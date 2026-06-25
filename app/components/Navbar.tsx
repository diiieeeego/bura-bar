import NavMenu from './NavMenu'

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-blue-800 h-16 flex items-center justify-between px-5">
      <div className="flex items-center gap-2.5">
        <svg
          className="w-7 h-7 text-blue-200"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M21.17 2.06A13.1 13.1 0 0 0 19 1.87a12.94 12.94 0 0 0-7 2.05 12.78 12.78 0 0 0-4.4 4.7L3.81 12l3.79 3.38a12.78 12.78 0 0 0 4.4 4.7 12.94 12.94 0 0 0 7 2.05 13.1 13.1 0 0 0 2.17-.19A1 1 0 0 0 22 21V3a1 1 0 0 0-.83-.94zM20 19.21a11 11 0 0 1-5.4-1.81A10.81 10.81 0 0 1 11 13H9a2 2 0 0 0 0 4H8a9.37 9.37 0 0 1-2.4-1.93L3.42 12l2.18-3.07A9.37 9.37 0 0 1 8 7h1a2 2 0 0 0 0 4h2a10.81 10.81 0 0 1 3.6-4.4A11 11 0 0 1 20 4.79z" />
        </svg>
        <span className="text-white text-xl font-bold tracking-tight">
          Srdela Bar
        </span>
      </div>
      <NavMenu />
    </nav>
  )
}
