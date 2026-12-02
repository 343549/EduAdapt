import React, { useState } from 'react'
import Header from '../components/Header'
import DownloadPage from '../components/user/DownloadPage'
import ResultPage from '../components/user/ResultPage'
import DictionaryPage from '../components/user/DictionaryPage'
import ExercisePage from '../components/user/ExercisePage'
import ProfilePage from '../components/user/ProfilePage'

function User() {
  const [currentPage, setCurrentPage] = useState('download-page')

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  return (
    <>
      <Header showNav={true} currentPage={currentPage} onPageChange={handlePageChange} />
      <main>
        <div className="_container">
          <DownloadPage
            isActive={currentPage === 'download-page'}
            onShowResult={() => handlePageChange('result-page')}
          />
          <ResultPage isActive={currentPage === 'result-page'} />
          <DictionaryPage isActive={currentPage === 'dictionary-page'} />
          <ExercisePage isActive={currentPage === 'exercise-page'} />
          <ProfilePage isActive={currentPage === 'profile-page'} />
        </div>
      </main>
    </>
  )
}

export default User
