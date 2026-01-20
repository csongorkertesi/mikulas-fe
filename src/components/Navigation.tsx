import { Link, useLocation } from 'react-router-dom'

function Navigation() {
  const location = useLocation()

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">
          Mikulás App
        </Link>
        <div className="navbar-nav ms-auto d-flex flex-row gap-2">
          <Link
            className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
            to="/"
          >
            Gyerekek
          </Link>
          <Link
            className={`nav-link ${location.pathname === '/toys' ? 'active' : ''}`}
            to="/toys"
          >
            Játékok
          </Link>
          <Link
            className={`nav-link ${location.pathname === '/children/new' ? 'active' : ''}`}
            to="/children/new"
          >
            Gyerek hozzáadása (debug)
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navigation

