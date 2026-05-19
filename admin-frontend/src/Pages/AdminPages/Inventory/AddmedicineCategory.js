import React, { useState, useEffect } from 'react'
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

const AddmedicineCategory = ({ visible, onClose, onAdd, data }) => {
  const token = localStorage.getItem('token')

  const [formData, setFormData] = useState({
    user_name: '',
    name: '',
    email: '',
    mobile: '',
    password: '',
  })
  useEffect(() => {
    if (data) {
      setFormData({
        description: data.description || '',
        name: data.product_category_name || '',
      })
    } else {
      setFormData({
        description: '',
        name: '',
      })
    }
  }, [data])
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async () => {
    try {
      let response

      if (data) {
        const updatedData = {
          product_category_id: data.product_category_id,
          product_category_name: formData.name,
          description: formData.description,
        }
        await axios
          .post(`${import.meta.env.REACT_APP_API_URL}/product-category/update`, updatedData, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          })
          .then(() => {
            toast.success('Updated Successfully')
          })
      } else {
        const newData = {
          product_category_name: formData.name,
          description: formData.description,
        }
        axios
          .post(`${import.meta.env.REACT_APP_API_URL}/product-category/create`, newData, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          })
          .then(() => {
            toast.success('Created Successfully')
          })
      }

      onAdd(formData)
      onClose()
    } catch (error) {
      toast.error('Something went wrong')
    }
  }

  return (
    <>
      <ToastContainer />

      <CModal visible={visible} onClose={onClose}>
        <CModalHeader onClose={onClose}>
          <CModalTitle>{data ? 'Edit Category' : 'Add Category'}</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <CForm>
            <CFormLabel htmlFor="name"> Category Name</CFormLabel>
            <CFormInput id="name" name="name" value={formData.name} onChange={handleChange} />
            <CFormLabel htmlFor="description">Description</CFormLabel>
            <CFormInput
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
            />

            <CButton className="mt-3" color="primary" onClick={handleSubmit}>
              {data ? 'Update' : 'Create'}
            </CButton>
          </CForm>
        </CModalBody>
      </CModal>
    </>
  )
}

export default AddmedicineCategory
