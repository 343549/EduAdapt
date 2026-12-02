import React, { useEffect, useRef } from 'react'
import Header from '../components/Header'

function Welcome() {
  const sliderRef = useRef(null)

  useEffect(() => {
    // Wait for jQuery and Slick to load
    const initSlider = () => {
      if (window.$ && window.$.fn.slick && sliderRef.current) {
        // Destroy existing slider if any
        if ($(sliderRef.current).hasClass('slick-initialized')) {
          $(sliderRef.current).slick('unslick')
        }

        $(sliderRef.current).slick({
          slidesToShow: 1,
          slidesToScroll: 1,
          infinite: true,
          centerMode: true,
          centerPadding: '0px',
          autoplay: true,
          autoplaySpeed: 10000,
          dots: false,
          arrows: true,
          prevArrow: $('.slider-arrow-prev'),
          nextArrow: $('.slider-arrow-next')
        })
      }
    }

    // Try to initialize immediately
    initSlider()

    // Also try after a short delay in case scripts are still loading
    const timeout = setTimeout(initSlider, 100)

    return () => {
      clearTimeout(timeout)
      if (window.$ && sliderRef.current && $(sliderRef.current).hasClass('slick-initialized')) {
        $(sliderRef.current).slick('unslick')
      }
    }
  }, [])

  return (
    <>
      <Header />
      <main>
        <div className="welcome-container">
          <div className="logo_welc">
            <img src="/img/logo_welc.svg" alt="" />
          </div>
          <div className="info-block">
            <h2>Получай помощь</h2>
            <div className="info-cards-container">
              <div className="info-card">
                <div className="triangle-icon-1"></div>
                <p className="card-text">
                  Пользуйся словарями и переводами лекций и учебных материалов, от преподавателей
                </p>
              </div>
              <div className="info-card">
                <div className="triangle-icon-2"></div>
                <p className="card-text">
                  Тренируйся на карточках, словарях и тестах от других студентов
                </p>
              </div>
            </div>
          </div>

          <div className="info-block">
            <h2>Учиться стало проще</h2>
            <div className="info-flex">
              <div className="wrapper">
                <button className="slider-arrow slider-arrow-prev" aria-label="Предыдущий слайд">
                  <svg viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg>
                </button>
                <div className="slider" ref={sliderRef}>
                  <div className="slider__item">
                    <img src="/img/slide1.svg" alt="Картинка 1" />
                  </div>
                  <div className="slider__item">
                    <img src="/img/slide2.svg" alt="Картинка 2" />
                  </div>
                  <div className="slider__item">
                    <img src="/img/slide3.svg" alt="Картинка 3" />
                  </div>
                </div>
                <button className="slider-arrow slider-arrow-next" aria-label="Следующий слайд">
                  <svg viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>
                </button>
              </div>
            </div>
          </div>
          <div className="info-block">
            <h2>Отслеживай прогресс</h2>
            <div className="progress">
              <object data="/img/progress_check.svg" type="image+xml">
                <img src="/img/progress_check.svg" alt="" />
              </object>
              <p>Прогресс в обучении будет отображаться в твоем профиле. Занимайся без перерыва, учи новые слова и получай награды</p>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}

export default Welcome
