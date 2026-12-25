import React, { useState } from 'react'
import {
  CForm,
  CFormLabel,
  CFormInput,
  CFormTextarea,
  CRow,
  CCol,
  CButton,
} from '@coreui/react'
import { trackClickToWhatsApp, trackFormSubmit } from '../utils/analytics'
// Global form styles (.form-label / .form-control) shared with the old appointment form
import '../scss/Admin/operator/addoperator.scss'
import { PHONE_DIGITS } from "../config/site";

const WHATSAPP_NUMBER = PHONE_DIGITS

const initialForm = { name: '', age: '', message: '' }

// Simple appointment request: Name, Age and Message.
// On submit the details open in WhatsApp, pre-filled for the clinic's number
// (same channel the header, footer and blog CTAs already use).
const AppointmentRequestForm = () => {
  const [formData, setFormData] = useState(initialForm)
  const [error, setError] = useState('')
  // Set after submit so the user can re-open WhatsApp if the new tab was blocked or closed
  const [waUrl, setWaUrl] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setWaUrl('')
    setError('')
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const name = formData.name.trim()
    const message = formData.message.trim()
    const age = parseInt(formData.age, 10)

    if (!name || !message) {
      setError('Please enter your name and message.')
      return
    }
    if (Number.isNaN(age) || age < 1 || age > 100) {
      setError('Please enter an age between 1 and 100.')
      return
    }

    const text = [
      'Hello Dr. Kapil, I would like to request a consultation at Kanishk Homeopathy.',
      '',
      `Name: ${name}`,
      `Age: ${age}`,
      `Message: ${message}`,
    ].join('\n')

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`

    trackFormSubmit('appointment_form')
    trackClickToWhatsApp('appointment_form', `+91${WHATSAPP_NUMBER}`)
    window.open(url, '_blank', 'noopener,noreferrer')

    setFormData(initialForm)
    setWaUrl(url)
  }

  return (
    <div className="container" id="appointment-form">
      <CForm className="p-4 shadow rounded bg-white mt-5" onSubmit={handleSubmit}>
        <CRow className="mb-3">
          <CCol md={6} className="mb-3">
            <CFormLabel htmlFor="appointment-name">Name</CFormLabel>
            <CFormInput
              type="text"
              id="appointment-name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              maxLength={80}
              autoComplete="name"
              required
            />
          </CCol>
          <CCol md={6} className="mb-3">
            <CFormLabel htmlFor="appointment-age">Age</CFormLabel>
            <CFormInput
              type="number"
              id="appointment-age"
              name="age"
              value={formData.age}
              onChange={handleChange}
              min="1"
              max="100"
              required
            />
          </CCol>
        </CRow>

        <CRow className="mb-3">
          <CCol xs={12}>
            <CFormLabel htmlFor="appointment-message">Message</CFormLabel>
            <CFormTextarea
              id="appointment-message"
              name="message"
              rows={4}
              value={formData.message}
              onChange={handleChange}
              maxLength={500}
              required
            />
          </CCol>
        </CRow>

        {error && (
          <div className="alert alert-danger py-2" role="alert">
            {error}
          </div>
        )}
        {waUrl && (
          <div className="alert alert-success py-2" role="status">
            WhatsApp has opened with your details. Please tap Send there so we receive your message.{' '}
            <a href={waUrl} target="_blank" rel="noopener noreferrer" className="alert-link">
              Didn't open? Tap here.
            </a>
          </div>
        )}

        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
          <small className="text-muted">
            Your message opens in WhatsApp so our team can reply to you directly.
          </small>
          <CButton type="submit" style={{ backgroundColor: '#258D78', color: '#fff' }}>
            Send Message
          </CButton>
        </div>
      </CForm>
    </div>
  )
}

export default AppointmentRequestForm
