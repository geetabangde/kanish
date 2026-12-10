import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import AppointmentHeader from '../Component/AppointmentHeader'
import HomePage from '../Component/HomePage/HomePage'
import InstaReelSection from '../Component/InstaReelSection'
import AppointmentRequestForm from '../Component/AppointmentRequestForm'

const Home = () => {
  const location = useLocation()

  // Other pages navigate here with state={{ scrollTo: "appointment-form" }}
  useEffect(() => {
    if (location.state?.scrollTo) {
      const target = document.getElementById(location.state.scrollTo)
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth' })
        }, 100) // delay to ensure DOM is rendered
      }
    }
  }, [location])

  return (
    <div className="container-fluid p-2 mt-3 mb-5 ">
      <AppointmentHeader />

      <InstaReelSection />

      <AppointmentRequestForm />

      <HomePage />
    </div>
  )
}

export default Home
