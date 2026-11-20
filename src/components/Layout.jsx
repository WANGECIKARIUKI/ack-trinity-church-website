import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { Menu, X, Facebook, Instagram, Youtube } from 'lucide-react'

const links = [
  ['Our story', '/about'],
  ['Ministries', '/ministries'],
  ['Our people', '/people'],
  ['Sermons', '/sermons'],
  ['What’s on', '/events'],
  ['Community', '/community']
]

export function Layout() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <div className="notice-bar"><span>A COMMUNITY OF FAITH, FELLOWSHIP & SERVICE</span><span className="notice-right">WELCOME — YOU BELONG HERE</span></div>
      <header className="site-header">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">T</span>
          <span><strong>ACK TRINITY</strong><small>CHURCH · A PROPOSED CONCEPT</small></span>
        </Link>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X /> : <Menu />}</button>
        <nav className={open ? 'main-nav is-open' : 'main-nav'}>
          {links.map(([label, path]) => <NavLink key={path} to={path} onClick={() => setOpen(false)}>{label}</NavLink>)}
          <Link to="/visit" className="nav-visit" onClick={() => setOpen(false)}>Plan a visit</Link>
        </nav>
      </header>
      <main><Outlet /></main>
      <footer className="footer">
        <div className="footer-top">
          <div><div className="footer-brand">ACK TRINITY<span>.</span></div><p>A place to worship, belong and serve.<br/>Growing together in faith and community.</p></div>
          <div className="footer-links"><strong>EXPLORE</strong><Link to="/about">Our story</Link><Link to="/people">Our people</Link><Link to="/sermons">Sermon library</Link><Link to="/events">Events</Link><Link to="/visit">Plan a visit</Link></div>
          <div className="footer-links"><strong>CONNECT</strong><span>Church contact details to be confirmed</span><span>Service information to be confirmed</span><div className="socials"><Facebook/><Instagram/><Youtube/></div></div>
        </div>
        <div className="footer-bottom"><span>© 2026 ACK Trinity Church — concept demonstration</span><Link to="/admin">Demo administration</Link><span>Illustrative content · Not an official church website</span></div>
      </footer>
    </>
  )
}
