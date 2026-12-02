import React from 'react'

function AdminDownloadPage({ isActive, onShowResult }) {
  const handleSubmit = (e) => {
    e.preventDefault()
    onShowResult()
  }

  return (
    <div id="download-page" className={`page ${isActive ? 'active' : ''}`}>
      <div className="download_main">
        <div className="title_page">
          <h1 className="title">Адаптация текста</h1>
          <p className="subtitle">Анализ сложности текста с выделением трудных слов и предложений</p>
        </div>
        <div className="form_load">
          <form className="form_load__form" onSubmit={handleSubmit}>
            <div className="form_load__text">
              <label htmlFor="text">Введите текст для анализа</label>
              <textarea
                className="form_load__text__ft"
                id="text"
                name="text"
                rows="5"
                placeholder="Вставьте текст здесь или загрузите файл ..."
              ></textarea>
            </div>
            <div className="form_load__or">
              <p>или</p>
            </div>
            <div className="form_load__file">
              <label htmlFor="file">Загрузить файл</label>
              <label htmlFor="file" className="file-upload-area">
                <div className="upload-icon"><img src="/img/load.svg" alt="" /></div>
                <div className="upload-text">Нажмите для выбора файла</div>
                <div className="upload-hint">Поддерживаются: TXT, DOC, DOCX, PDF</div>
              </label>
              <input type="file" id="file" name="file" accept=".txt, .doc, .docx, .pdf" />
            </div>
            <button type="submit" id="submit-btn" className="submit-btn">
              Адаптировать текст
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default AdminDownloadPage
