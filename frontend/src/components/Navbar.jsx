<div className="navbar-nav ms-auto gap-3 align-items-center">
  <Link className="nav-link text-white" to="/">
    Home
  </Link>

  <Link className="nav-link text-white" to="/properties">
    Properties
  </Link>

  {user && (
    <>
      <Link className="nav-link text-white" to="/dashboard">
        Dashboard
      </Link>

      <Link className="nav-link text-white" to="/add-property">
        Add Property
      </Link>
    </>
  )}

  {user ? (
    <>
      <span className="text-white">
        Welcome, <span className="gold-text">{user.name}</span>
      </span>

      <button
        className="btn btn-sm luxury-btn"
        onClick={handleLogout}
      >
        Logout
      </button>
    </>
  ) : (
    <>
      <Link className="nav-link text-white" to="/login">
        Login
      </Link>

      <Link className="nav-link text-white" to="/register">
        Register
      </Link>
    </>
  )}
</div>