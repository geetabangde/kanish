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
  })
  const [doctorData, setDoctorData] = useState([])
  const [doctor, setDoctor] = useState([])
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
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async () => {
    try {
      if (data) {
        const updatedData = {
          user_id: data.user_id,
          name: formData.name,
          email: formData.email,
          phone: formData.mobile,
          doctor_id: formData.doctor_id,
        }
        axios
          .post(`${import.meta.env.REACT_APP_API_URL}/users/update`, {
            headers: {
              Authorization: `Bearer ${token}`,
              data: updatedData,
              role: 'operator',
            },
          })
          .then(() => {
            toast.success('Updated Successfully')
          })
      } else {
        const newData = {
          user_name: formData.user_name,
          name: formData.name,
          email: formData.email,
          phone: formData.mobile,
          password: formData.password,
          doctor_id: doctor,
          role: 'operator',
        }
        axios.post(`${import.meta.env.REACT_APP_API_URL}/users/create`, newData).then(() => {
          toast.success('Created Successfully')
        })
      }
      onAdd(formData)
      onClose()
    } catch (error) {
      toast.error('Something Went Wrong')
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
            <CFormInput id="name" name="name" value={formData.name} onChange={handleChange} />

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
