import React, { useState } from 'react'

function AdminDictionaryPage({ isActive }) {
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

  const handleSearch = (e) => {
    e.preventDefault()
  }

  const handleGenerate = (e) => {
    e.preventDefault()
  }

  return (
    <div id="dictionary-page" className={`page ${isActive ? 'active' : ''}`}>
      <div className="admin">
        <div className="_container">
          <h2 className="admin__description">ФИО "Название дицсиплины"</h2>
          <div className="generate">
            <search>
              <form className="generate__form" onSubmit={handleGenerate}>
                <input
                  type="text"
                  className="generate__field"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button className="generate__button" type="submit">Сгенерировать</button>
              </form>
            </search>
            <button className="generate__button generate__button-dictionary">
              Создать словарь
            </button>
          </div>
          <section className="dictionary">
            <div className="dictionary__header">
              <div>Слово</div>
              <div>Значение</div>
              <div>Пример</div>
              <div>Синонимы</div>
              <div>Другие значения</div>
            </div>
            {dictionaryData.map((item, idx) => (
              <div key={idx} className="dictionary__row">
                <div className="dictionary__column">{item.word}</div>
                <div className="dictionary__column">{item.meaning}</div>
                <div className="dictionary__column">{item.example}</div>
                <div className="dictionary__column">{item.synonyms}</div>
                <div className="dictionary__column">{item.otherMeanings}</div>
              </div>
            ))}
          </section>
          <div className="generate__block">
            <button className="generate__button generate__button-dictionary">
              Добавить
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDictionaryPage
