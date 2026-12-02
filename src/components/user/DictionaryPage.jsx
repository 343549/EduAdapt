import React, { useState } from 'react'

function DictionaryPage({ isActive }) {
  const [searchQuery, setSearchQuery] = useState('')

  const dictionaryData = [
    {
      word: 'Программа',
      meaning: 'Последовательность формализованных инструкций, предназначенная для компьютера',
      example: 'Использовать программу для редактирования изображения',
      synonyms: 'Алгоритм',
      otherMeanings: 'Содержание концертных, цирковых представлений, радио- и телепередач'
    }
  ]

  const filteredData = dictionaryData.filter(item =>
    item.word.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleSearch = (e) => {
    e.preventDefault()
    // Search logic is handled by filteredData
  }

  return (
    <div id="dictionary-page" className={`page ${isActive ? 'active' : ''}`}>
      <div className="user">
        <div className="_container">
          <h2 className="user__description">Словарь студента</h2>
          <search className="search">
            <p className="search__usage">Здесь можно найти все изученные слова</p>
            <form className="search__form" onSubmit={handleSearch}>
              <input
                type="search"
                className="search__field"
                id="user-search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button className="search__button" type="submit">Поиск</button>
            </form>
          </search>
          <section className="dictionary">
            <div className="dictionary__header">
              <div>Слово</div>
              <div>Значение</div>
              <div>Пример</div>
              <div>Синонимы</div>
              <div>Другие значения</div>
            </div>
            {filteredData.length > 0 ? (
              filteredData.map((item, idx) => (
                <div key={idx} className="dictionary__row">
                  <div className="dictionary__column">{item.word}</div>
                  <div className="dictionary__column">{item.meaning}</div>
                  <div className="dictionary__column">{item.example}</div>
                  <div className="dictionary__column">{item.synonyms}</div>
                  <div className="dictionary__column">{item.otherMeanings}</div>
                </div>
              ))
            ) : (
              <div className="dictionary__row no-results__row">
                <div className="dictionary__column no-results__column">
                  <div className="no-results__content">
                    <h3>Ничего не найдено</h3>
                    <p>Попробуйте изменить поисковый запрос</p>
                  </div>
                </div>
              </div>
            )}
            {Array.from({ length: 2 }).map((_, idx) => (
              <div key={`empty-${idx}`} className="dictionary__row">
                <div className="dictionary__column"></div>
                <div className="dictionary__column"></div>
                <div className="dictionary__column"></div>
                <div className="dictionary__column"></div>
                <div className="dictionary__column"></div>
              </div>
            ))}
          </section>
        </div>
      </div>
    </div>
  )
}

export default DictionaryPage
