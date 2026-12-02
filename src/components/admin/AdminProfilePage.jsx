import React from 'react'

function AdminProfilePage({ isActive }) {
  return (
    <div id="profile-page" className={`page ${isActive ? 'active' : ''}`}>
      <div className="profile__container">
        <div className="profile__block">
          <h2>Профиль преподавателя</h2>
          <form>
            <div className="profile__card">
              <div className="card">
                <div className="card__form">
                  <label htmlFor="info-FIO">ФИО</label>
                  <input type="text" id="info-FIO" className="profile__input" />
                </div>
                <div className="card__form">
                  <label htmlFor="info-ISU">ИСУ</label>
                  <input type="text" id="info-ISU" className="profile__input" />
                </div>
              </div>
              <div className="profile__avatar">
                <object data="/img/avatar.svg" type="image+xml">
                  <img src="/img/avatar.svg" alt="Аватар" />
                </object>
              </div>
            </div>
            <div className="profile__form">
              <label htmlFor="info-email">Электронная почта</label>
              <input type="email" id="info-email" className="profile__input" />
            </div>
            <div className="profile__form">
              <label htmlFor="info-faculty">Факультет</label>
              <input type="text" id="info-faculty" className="profile__input" />
            </div>
            <div className="profile__form">
              <label htmlFor="info-group">Предмет</label>
              <input type="text" id="info-group" className="profile__input" />
            </div>
            <div className="profile__form">
              <label htmlFor="info-langLevel">Должность</label>
              <input type="text" id="info-langLevel" className="profile__input" />
            </div>
            <button type="button" className="profile__button" id="change-btn">
              Редактировать
            </button>
          </form>
        </div>
        <div className="progress-card">
          <div className="progress-card__container">
            <div className="progress-card__streak">
              <object data="/img/streak.svg" type="image+xml">
                <img src="/img/streak.svg" alt="Огонёк" width="170" height="265" />
              </object>
            </div>
            <div className="progress-card__box progress-card__box-resize">
              <h3>Блестяще!</h3>
              <p className="progress-card__text progress-card__text-resize">
                Вы усердно занимаетесь уже
              </p>
              <p className="progress-card__count progress-card__count-resize">
                33
              </p>
              <p className="progress-card__text progress-card__text-resize">
                дней без перерыва
              </p>
            </div>
          </div>
          <div className="progress-card__container">
            <div className="progress-card__cloud">
              <object data="/img/cloud.svg" type="">
                <img src="/img/cloud.svg" alt="Облачко" width="215" height="184" />
              </object>
              <p className="progress-card__count progress-card__count-cloud">
                17
              </p>
            </div>
            <div className="progress-card__box">
              <h3>Хорошая работа!</h3>
              <p className="progress-card__text">
                Вот, сколько слов Вы выучили за это время!
              </p>
              <p className="progress-card__text">
                Продолжайте в том же духе!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminProfilePage
