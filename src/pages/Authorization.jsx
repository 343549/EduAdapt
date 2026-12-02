import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'

function Authorization() {
  const [isLogin, setIsLogin] = useState(true)
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    navigate('/user')
  }

  return (
    <>
      <Header />
      <main className="log_reg">
        <div className="auth-container">
          <p>Демонстрационный режим. Используйте только вымышленные данные.</p>
          <button type="button" className="btn btn-secondary" onClick={() => navigate('/admin')}>
            Открыть демонстрацию кабинета администратора
          </button>
          {isLogin ? (
            <div id="login-form">
              <div className="auth-form-card">
                <h1>Вход</h1>
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label htmlFor="login-email">Электронная почта</label>
                    <input type="email" id="login-email" className="form-control" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="login-password">Пароль</label>
                    <input type="password" id="login-password" className="form-control" required />
                  </div>
                  <button type="submit" className="btn btn-primary" id="submit-btn">
                    Подтвердить
                  </button>
                </form>
              </div>
              <button
                type="button"
                onClick={() => setIsLogin(false)}
                className="btn btn-secondary"
              >
                Зарегистрироваться
              </button>
            </div>
          ) : (
            <div id="register-form">
              <div className="auth-form-card">
                <h1>Регистрация</h1>
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label htmlFor="register-name">ФИО</label>
                    <input type="text" id="register-name" className="form-control" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="register-post">Должность</label>
                    <input type="text" id="register-post" className="form-control" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="register-email">Электронная почта</label>
                    <input type="email" id="register-email" className="form-control" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="register-password">Пароль</label>
                    <input type="password" id="register-password" className="form-control" required />
                  </div>
                  <button type="submit" className="btn btn-primary" id="submit-btn">
                    Подтвердить
                  </button>
                </form>
              </div>
              <button
                type="button"
                onClick={() => setIsLogin(true)}
                className="btn btn-secondary"
              >
                Войти в уже существующий аккаунт
              </button>
            </div>
          )}
        </div>
      </main>
    </>
  )
}

export default Authorization
