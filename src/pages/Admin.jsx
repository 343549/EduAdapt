import React, { useState } from 'react'
import Header from '../components/Header'
import AdminDownloadPage from '../components/admin/AdminDownloadPage'
import AdminResultPage from '../components/admin/AdminResultPage'
import AdminDictionaryPage from '../components/admin/AdminDictionaryPage'
import AdminExercisePage from '../components/admin/AdminExercisePage'
import AdminProfilePage from '../components/admin/AdminProfilePage'

function Admin() {
  const [currentPage, setCurrentPage] = useState('download-page')

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  return (
    <>
      <Header showNav={true} currentPage={currentPage} onPageChange={handlePageChange} />
      <main>
        <div className="_container">
          <AdminDownloadPage
            isActive={currentPage === 'download-page'}
            onShowResult={() => handlePageChange('result-page')}
          />
          <AdminResultPage isActive={currentPage === 'result-page'} />
          <AdminDictionaryPage isActive={currentPage === 'dictionary-page'} />
          <AdminExercisePage isActive={currentPage === 'exercise-page'} />
          <AdminProfilePage isActive={currentPage === 'profile-page'} />
        </div>
      </main>
    </>
  )
}

export default Admin
