import React, { useState } from 'react'
import ExercisePage from '../user/ExercisePage'

function AdminExercisePage({ isActive }) {
  // Admin uses the same exercise page as user
  return <ExercisePage isActive={isActive} />
}

export default AdminExercisePage
