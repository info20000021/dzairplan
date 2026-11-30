import Navbar from './Navbar'
import Footer from './Footer'

// App chrome: sticky navbar on top, scrolling main content, footer at the end.
// Uses logical properties throughout so RTL needs no special-casing.
export default function Layout({ currentPath, children }) {
  return (
    <div className="app-shell">
      <Navbar currentPath={currentPath} />
      <main className="app-shell__main">{children}</main>
      <Footer />
    </div>
  )
}
