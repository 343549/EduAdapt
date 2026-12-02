import React, { useState, useEffect } from 'react'

function ExercisePage({ isActive }) {
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [correctAnswers, setCorrectAnswers] = useState(0)
  const [totalAttempts, setTotalAttempts] = useState(0)
  const [remainingAttempts, setRemainingAttempts] = useState(2)
  const [showResults, setShowResults] = useState(false)

  const questions = [
    {
      word: '"Алгоритм"',
      question: 'Выберите правильное определение:',
      answers: [
        { text: 'Последовательность команд, которые должен выполнить компьютер', correct: true },
        { text: 'Устройство для вывода данных в компьютер', correct: false }
      ]
    },
    {
      word: '"Программа"',
      question: 'Выберите правильное определение:',
      answers: [
        { text: 'Устройство ввода информации', correct: false },
        { text: 'Набор инструкций для выполнения компьютером', correct: true }
      ]
    },
    {
      word: '"Жесткий диск"',
      question: 'Выберите правильное определение:',
      answers: [
        { text: 'Устройство для хранения данных в компьютере', correct: true },
        { text: 'Программа для создания документов', correct: false }
      ]
    }
  ]

  const currentQ = questions[currentQuestion]
  const progress = (correctAnswers / questions.length) * 100

  const handleAnswerSelect = (index) => {
    setSelectedAnswer(index)
  }

  const handleCheckAnswer = () => {
    if (selectedAnswer === null) return

    const correctIndex = currentQ.answers.findIndex(a => a.correct)
    const isCorrect = selectedAnswer === correctIndex

    if (isCorrect) {
      setCorrectAnswers(correctAnswers + 1)
      setTimeout(() => {
        nextQuestion()
      }, 1000)
    } else {
      setTotalAttempts(totalAttempts + 1)
      setRemainingAttempts(remainingAttempts - 1)
      setTimeout(() => {
        if (remainingAttempts > 1) {
          setSelectedAnswer(null)
        } else {
          showResultsPage()
        }
      }, 1500)
    }
  }

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
      setRemainingAttempts(2)
    } else {
      showResultsPage()
    }
  }

  const showResultsPage = () => {
    setShowResults(true)
  }

  const restartExercise = () => {
    setCurrentQuestion(0)
    setCorrectAnswers(0)
    setTotalAttempts(0)
    setRemainingAttempts(2)
    setSelectedAnswer(null)
    setShowResults(false)
  }

  if (!isActive) return null

  return (
    <div id="exercise-page" className={`page ${isActive ? 'active' : ''}`}>
      <section className="exercise">
        {!showResults ? (
          <>
            <div className="exercise__header">
              <h2 className="exercise__heading">Упражнения</h2>
              <h3 className="exercise__task">Выберите правильное определение для этого слова</h3>
              <div className="exercise__status">
                <div className="exercise__block">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="9" cy="9" r="9" fill="#8ACE78" />
                  </svg>
                  <p>Правильно: <output id="status-correct">{correctAnswers}</output></p>
                </div>
                <div className="exercise__block">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="9" cy="9" r="9" fill="#DB7B53" />
                  </svg>
                  <p>Всего попыток: <output id="status-attempts">{totalAttempts}</output></p>
                </div>
                <div className="exercise__block">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="9" cy="9" r="9" fill="#4384ED" />
                  </svg>
                  <p>Осталось: <output id="status-remaining">{remainingAttempts}</output></p>
                </div>
              </div>
              <div className="exercise__progress">
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${progress}%` }}></div>
                </div>
              </div>
            </div>
            <div className="exercise__container" id="exercise-content">
              <p className="exercise__word">{currentQ.word}</p>
              <p className="exercise__question">{currentQ.question}</p>
              <form className="exercise__form">
                <div className="exercise__answers answers">
                  {currentQ.answers.map((answer, idx) => (
                    <label
                      key={idx}
                      className={`answers__answer ${selectedAnswer === idx ? 'selected' : ''}`}
                      onClick={() => handleAnswerSelect(idx)}
                    >
                      <input
                        type="radio"
                        name="definition"
                        value={idx + 1}
                        className="answers__radio"
                        checked={selectedAnswer === idx}
                        onChange={() => handleAnswerSelect(idx)}
                      />
                      <span className="answers__bullet">{String.fromCharCode(65 + idx)}</span>
                      <p>{answer.text}</p>
                    </label>
                  ))}
                </div>
                <button
                  className="exercise__submit"
                  type="button"
                  onClick={handleCheckAnswer}
                >
                  Проверить
                </button>
              </form>
            </div>
          </>
        ) : (
          <div className="exercise__results visible">
            <div className="exercise__content">
              <object data="/img/cup.svg" type="image+xml">
                <img src="/img/cup.svg" alt="#" />
              </object>
              <h2>Поздравляю!</h2>
              <h3>Вы выполнили все упражнения.</h3>
              <div className="exercise__stats">
                <p className="exercise__quantity">
                  Результат: <span id="results-correct">{correctAnswers}</span> из <span id="results-total">{questions.length}</span>
                </p>
                <p className="exercise__accuracy">
                  Точность: <span id="results-percentage">{Math.round((correctAnswers / questions.length) * 100)}%</span>
                </p>
              </div>
              <button className="exercise__restart" onClick={restartExercise}>
                Начать заново
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  )
}

export default ExercisePage
