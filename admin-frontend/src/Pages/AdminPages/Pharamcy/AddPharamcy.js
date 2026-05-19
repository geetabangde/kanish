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
} from '@coreui/react'
import axios from 'axios'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const AddPharmacy = ({ visible, onClose, onAdd, data }) => {
  const token = localStorage.getItem('token')

  const [formData, setFormData] = useState({
    user_name: '',
    name: '',
    email: '',
    mobile: '',
    password: '',
  })
  const [toastz, setToast] = useState(false)

  useEffect(() => {
    if (data) {
      setFormData({
        user_name: data.user_name || '',
        name: data.name || '',
        email: data.email || '',
        mobile: data.phone || '',
        password: '',
      })
    } else {
      setFormData({
        user_name: '',
        name: '',
        email: '',
        mobile: '',
        password: '',
      })
    }
  }, [data])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async () => {
    if (data) {
      const updatedData = {
        user_id: data.user_id,
        name: formData.name,
        // email: formData.email,
        phone: formData.mobile,
      }
      await axios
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
      const newData = {
        user_name: formData.user_name,
        name: formData.name,
        email: formData.email,
        phone: formData.mobile,
        password: formData.password,
        role: 'pharmacist',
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
            toast.error(error.response.data.message)
          } else {
            toast.error('Something went wrong. Please try again.')
          }
        })
    }
  }

  return (
    <>
      {/* <CToast
        autohide={() => setToast(false)}
        visible={toastz}
        color="primary"
        className="text-white align-items-center"
      >
        <div
          className="d-flex"
          style={{ backgroundColor: 'green', display: 'flex', float: 'inline-end' }}
        >
          <CToastBody>{data ? 'Updated Successfully' : 'Created Successfully'}</CToastBody>
          <CToastClose className="me-2 m-auto" white />
        </div>
      </CToast> */}
      <>
        <ToastContainer />
        <CModal visible={visible} onClose={onClose}>
          <CModalHeader onClose={onClose}>
            <CModalTitle>{data ? 'Edit Pharmacy' : 'Add Pharmacy'}</CModalTitle>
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

              <CFormLabel htmlFor="email">Email</CFormLabel>
              <CFormInput
                type="email"
                id="email"
                name="email"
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
              <CButton className="mt-3" color="primary" onClick={handleSubmit}>
                {data ? 'Update' : 'Create'}
              </CButton>
            </CForm>
          </CModalBody>
        </CModal>
      </>
    </>
  )
}

export default AddPharmacy

