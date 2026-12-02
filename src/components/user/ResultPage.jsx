import React, { useState, useEffect } from 'react'

function ResultPage({ isActive }) {
  const [tooltip, setTooltip] = useState(null)
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 })

  const tooltips = {
    interface: {
      title: 'интерфейс',
      definition: 'Средство взаимодействия пользователя с системой',
      synonyms: ['оболочка', 'среда взаимодействия']
    },
    reliability: {
      title: 'достоверность',
      definition: 'Свойство информации, вызывающее уверенность в ее истинности',
      synonyms: ['надежность', 'правдивость']
    },
    optimize: {
      title: 'оптимизировать',
      definition: 'Изменять систему для улучшения ее эффективности',
      synonyms: ['улучшить', 'рационализировать']
    }
  }

  const handleMouseOver = (e, key) => {
    const tooltipData = tooltips[key]
    if (tooltipData) {
      const rect = e.target.getBoundingClientRect()
      setTooltipPosition({
        x: rect.left,
        y: rect.bottom + window.scrollY + 8
      })
      setTooltip(tooltipData)
    }
  }

  const handleMouseOut = () => {
    setTooltip(null)
  }

  return (
    <div id="result-page" className={`page ${isActive ? 'active' : ''}`}>
      <div className="result">
        <h1 className="result__main-title">Результат анализа</h1>
        <div className="result__howuse">
          <div className="info-icon">i</div>
          <div className="info-content">
            <h2>Как пользоваться</h2>
            <p>
              Сложные слова выделены желтым цветом. Наведите курсор на слово, чтобы увидеть определение и синонимы.
            </p>
          </div>
        </div>

        <div className="result__text">
          <p>
            Ирина, Максим и Сергей представляют три ключевых сегмента пользователей платформы аренды яхт: клиента, сотрудника и подрядчика.
            Их опыт взаимодействия и ожидания показывают, как можно улучшить сервис, чтобы он стал удобным, прозрачным и эффективным для всех сторон процесса.
            Ирина (Клиент) — ценит удобство и прозрачность бронирования. Ее главное ожидание - возможность быстро выбрать и оплатить яхту онлайн без долгих звонков и разъяснений.
            Для нее важны доверие к компании, интуитивно понятный{' '}
            <span
              className="highlight"
              data-tooltip="interface"
              onMouseOver={(e) => handleMouseOver(e, 'interface')}
              onMouseOut={handleMouseOut}
            >
              интерфейс
            </span>{' '}
            и визуальная{' '}
            <span
              className="highlight"
              data-tooltip="reliability"
              onMouseOver={(e) => handleMouseOver(e, 'reliability')}
              onMouseOut={handleMouseOut}
            >
              достоверность
            </span>{' '}
            контента (фотографии, отзывы и рейтинги).
            Максим (сотрудник компании) — стремится{' '}
            <span
              className="highlight"
              data-tooltip="optimize"
              onMouseOver={(e) => handleMouseOver(e, 'optimize')}
              onMouseOut={handleMouseOut}
            >
              оптимизировать
            </span>{' '}
            рабочий процесс.
          </p>
        </div>

        <hr className="result__line" />

        <div className="result__statistic">
          <h2 className="result__stats-title">Статистика анализа</h2>
          <div className="stats-cards-container">
            <div className="stat-card">
              <div className="stat-card__value">3</div>
              <div className="stat-card__label">Сложных слов</div>
            </div>
            <div className="stat-card">
              <div className="stat-card__value">C1</div>
              <div className="stat-card__label">Уровень сложности</div>
            </div>
            <div className="stat-card">
              <div className="stat-card__value">85%</div>
              <div className="stat-card__label">Понятность</div>
            </div>
          </div>
        </div>
      </div>
      {tooltip && (
        <div
          className="custom-tooltip visible"
          style={{
            left: `${tooltipPosition.x}px`,
            top: `${tooltipPosition.y}px`
          }}
        >
          <div className="tooltip-title">{tooltip.title}</div>
          <div className="tooltip-definition">{tooltip.definition}</div>
          <div className="tooltip-synonyms-container">
            <span className="synonyms-label">Синонимы:</span>
            {tooltip.synonyms.map((syn, idx) => (
              <span key={idx} className="tooltip-synonym">{syn}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default ResultPage
