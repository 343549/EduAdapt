import React from 'react'
import { Link, useLocation } from 'react-router-dom'

function Header({ showNav = false, currentPage = null, onPageChange = null }) {
  const location = useLocation()
  const isAdmin = location.pathname === '/admin'
  const basePath = isAdmin ? '/admin' : '/user'

  const handleNavClick = (e, page) => {
    e.preventDefault()
    if (onPageChange) {
      onPageChange(page)
    }
  }

  return (
    <header className="site-header">
      <div className="logo">
        <object data="/img/eduadapt_logo.svg" type="image/svg+xml">
          <img src="/img/eduadapt_logo.svg" alt="" />
        </object>
      </div>
      {showNav && (
        <nav className="navigation">
          <a
            href="#"
            className={`navigation__link ${currentPage === 'download-page' ? 'active' : ''}`}
            data-page="download-page"
            onClick={(e) => handleNavClick(e, 'download-page')}
          >
            Главная
          </a>
          <a
            href="#"
            className={`navigation__link ${currentPage === 'dictionary-page' ? 'active' : ''}`}
            data-page="dictionary-page"
            onClick={(e) => handleNavClick(e, 'dictionary-page')}
          >
            Словарь
          </a>
          <a
            href="#"
            className={`navigation__link ${currentPage === 'exercise-page' ? 'active' : ''}`}
            data-page="exercise-page"
            onClick={(e) => handleNavClick(e, 'exercise-page')}
          >
            Упражнения
          </a>
          <a
            href="#"
            className={`navigation__link ${currentPage === 'profile-page' ? 'active' : ''}`}
            data-page="profile-page"
            onClick={(e) => handleNavClick(e, 'profile-page')}
          >
            Профиль
          </a>
          <div className="navigation__button">
            <Link to="/authorization" className="navigation__link">
              Выход
            </Link>
            <object data="/img/logout.svg" type="image/svg+xml">
              <img src="/img/logout.svg" alt="" />
            </object>
          </div>
        </nav>
      )}
      {!showNav && (
        <nav className="main-nav">
          <Link className="main-nav__link" to="/authorization">
            Вход и регистрация
          </Link>
        </nav>
      )}
    </header>
  )
}

export default Header
