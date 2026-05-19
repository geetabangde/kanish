import React, { useEffect, useState } from 'react'
import {
  CButton,
  CForm,
  CFormInput,
  CFormLabel,
  CModal,
  CModalBody,
  CModalHeader,
  CModalTitle,
  CFormSelect,
} from '@coreui/react'
import axios from 'axios'
// import { Toast } from '@coreui/coreui'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
const AddOperator = ({ visible, onClose, onAdd, data }) => {
  const token = localStorage.getItem('token')
  const [formData, setFormData] = useState({
    user_name: '',
    name: '',
    email: '',
    mobile: '',
    password: '',
    doctor_id: '',
    commission: '',
  })
  const [doctorData, setDoctorData] = useState([])
  const [doctor, setDoctor] = useState('')
  useEffect(() => {
    axios
      .post(
        `${import.meta.env.REACT_APP_API_URL}/users/list`,
        { role: 'doctor' },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      )
      .then((res) => {
        const responseData = res.data

        setDoctorData(responseData.data)
      })
  }, [])

  useEffect(() => {
    if (data) {
      setFormData({
        user_name: data.user_name || '',
        name: data.name || '',
        email: data.email || '',
        mobile: data.phone || '',
        doctor_id: data.doctor_id ? setDoctor(data.doctor_id) : '',
        password: '',
      })
    } else {
      setFormData({
        user_name: '',
        name: '',
        email: '',
        mobile: '',
        password: '',
        doctor_id: '',
      })
    }
  }, [data, doctorData])

  const handleChange = (e) => {
    const { name, value } = e.target
    // Optional validation to ensure value is within 0-100 (percentage range)
    if (value >= 0 && value <= 100) {
      setFormData({
        ...formData,
        [name]: value,
      })
    }

    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async () => {
    if (data) {
      const updatedData = {
        user_id: data.user_id,
        name: formData.name,
        email: formData.email,
        phone: formData.mobile,
        commission: formData.commission,
        doctor_id: formData.doctor_id,
      }
      axios
        .post(`${import.meta.env.REACT_APP_API_URL}/users/update`, updatedData, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then(() => {
          toast.success('Updated Successfully')
          onClose()
        })
        .catch((error) => {
          if (error.response && error.response.data && error.response.data.message) {
            toast.error(error.response.data.message)
          } else {
            toast.error('Something went wrong. Please try again.')
          }
        })
    } else {
      if (!doctor) {
        return alert('Please Select Doctor')
      }

      const newData = {
        user_name: formData.user_name,
        name: formData.name,
        email: formData.email,
        phone: formData.mobile,
        commission: formData.commission,
        password: formData.password,
        doctor_id: doctor,
        role: 'operator',
      }
      axios
        .post(`${import.meta.env.REACT_APP_API_URL}/users/create`, newData)
        .then((res) => {
          if (res.data.status === true) {
            toast.success('Created Successfully')
            onClose()
            onAdd(formData)
          } else {
            toast.error(res.data.message)
          }
        })
        .catch((error) => {
          if (error.response && error.response.data && error.response.data.message) {
            // Display the message from the API response in case of error
            toast.error(error.response.data.message)
          } else {
            // Fallback error message if no specific message is returned
            toast.error('Something went wrong. Please try again.')
          }
        })
    }
  }
  return (
    <>
      <ToastContainer />
      <CModal visible={visible} onClose={onClose}>
        <CModalHeader onClose={onClose}>
          <CModalTitle>{data ? 'Edit Operator' : 'Add Operator'}</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <CForm>
            <CFormLabel htmlFor="name">User Name</CFormLabel>
            <CFormInput
              id="user_name"
              name="user_name"
              autoComplete="off"
              disabled={data ? true : false}
              value={formData.user_name}
              onChange={handleChange}
            />
            <CFormLabel htmlFor="name">Name</CFormLabel>
            <CFormInput
              id="name"
              name="name"
              value={formData.name}
              autoComplete="off"
              onChange={handleChange}
            />

            <CFormLabel htmlFor="email">Address</CFormLabel>
            <CFormInput
              type="email"
              id="email"
              name="email"
              autoComplete="off"
              disabled={data ? true : false}
              value={formData.email}
              onChange={handleChange}
            />

            <CFormLabel htmlFor="mobile">Phone</CFormLabel>
            <CFormInput
              id="mobile"
              name="mobile"
              value={formData.mobile}
              pattern="^\d{10,}$"
              onChange={handleChange}
            />

            <CFormLabel htmlFor="commission">Commission (%)</CFormLabel>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <CFormInput
                id="commission"
                name="commission"
                type="number"
                value={formData.commission}
                onChange={handleChange}
                min="0"
                max="100"
                placeholder="Enter percentage"
              />
              <span style={{ marginLeft: '5px' }}>%</span>
            </div>
            {data ? null : (
              <>
                <CFormLabel htmlFor="password">Password</CFormLabel>
                <CFormInput
                  type="password"
                  id="password"
                  name="password"
                  autoComplete="off"
                  value={formData.password}
                  onChange={handleChange}
                />
              </>
            )}
            <CFormLabel htmlFor="doctor_id">Assign Doctor</CFormLabel>
            <CFormSelect id="category" value={doctor} onChange={(e) => setDoctor(e.target.value)}>
              {doctorData.map((e) => (
                <option value={e.user_id}>{e.name}</option>
              ))}
            </CFormSelect>
            <CButton className="mt-3" color="primary" onClick={handleSubmit}>
              {data ? 'Update' : 'Create'}
            </CButton>
          </CForm>
        </CModalBody>
      </CModal>
    </>
  )
}

export default AddOperator
