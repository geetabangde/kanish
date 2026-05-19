import React, { useState, useEffect } from 'react'
import {
  CButton,
  CModal,
  CModalBody,
  CModalFooter,
  CModalHeader,
  CModalTitle,
  CForm,
  CFormLabel,
  CFormInput,
  CFormTextarea,
  CFormSelect,
} from '@coreui/react'
import { ToastContainer, toast } from 'react-toastify'
import axios from 'axios'
const AddMedicineList = ({ visible, onClose, onAdd, categoryList, data }) => {
  const token = localStorage.getItem('token')
  const [name, setName] = useState('')
  const [category, setCategory] = useState('')
  const [quantity, setQuantity] = useState('')
  const [price, setPrice] = useState('')
  const [description, setDescription] = useState('')
  const [image, setImage] = useState(null)
  const handlePriceChange = (e) => {
    const value = e.target.value

    if (/^\d*\.?\d*$/.test(value)) {
      setPrice(value)
    }
  }
  useEffect(() => {
    if (data) {
      setName(data.product_name || '')
      setCategory(data.product_category_name || '')
      setDescription(data.description || '')
      setQuantity(data.quantity || '')
      setCategory('')
      setPrice(data.price || '')
    } else {
      setName('')
      setDescription('')
      setQuantity('')
      setCategory('')
      setPrice('')
    }
  }, [data])
  const handleSubmit = async () => {
    try {
      if (data) {
        const updatedData = {
          product_id: data.product_id,
          product_category_id: category ? category : data.product_category_id,
          product_name: name ? name : data.product_name,
          description: description ? description : data.description,
          quantity: quantity ? quantity : data.quantity,
          price: price ? price : data.price,
        }
        await axios
          .post(`${import.meta.env.REACT_APP_API_URL}/product/update`, updatedData, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          })
          .then(() => {
            toast.success('Updated Successfully')
          })
      } else {
        const Data = {
          product_name: name,
          price: price,
          quantity: quantity,
          description: description,
          product_category_id: category,
        }
        axios
          .post(`${import.meta.env.REACT_APP_API_URL}/product/create`, Data, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          })
          .then(() => {
            toast.success('Created Successfully')
          })
      }

      // onAdd(formData)
      onClose()
    } catch (error) {
      toast.error('Something went wrong')
    }
  }

  const handleclose = () => {
    setName('')
    setDescription('')
    setQuantity('')
    setCategory('')
    setPrice('')
    onClose()
  }

  return (
    <>
      <ToastContainer />

      <CModal visible={visible} onClose={handleclose}>
        <CModalHeader onClose={handleclose}>
          <CModalTitle>{data ? 'Edit Medicine' : 'Add Medicine'}</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <CForm>
            <div className="mb-3">
              <CFormLabel htmlFor="name">Name</CFormLabel>
              <CFormInput id="name" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="mb-3">
              <CFormLabel htmlFor="category">Category</CFormLabel>
              <CFormSelect
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {categoryList.map((e) => (
                  <option value={e.product_category_id}>{e.product_category_name}</option>
                ))}
              </CFormSelect>
            </div>
            {/* <div className="mb-3">
            <CFormLabel htmlFor="category">Quantity</CFormLabel>
            <CFormInput
              id="quantity"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
            />
          </div> */}
            <div className="mb-3">
              <CFormLabel htmlFor="category">Price</CFormLabel>
              <CFormInput
                id="price"
                value={price}
                placeholder="Enter price (e.g., 1.50, 100.10)"
                onChange={(e) => handlePriceChange(e)}
              />
            </div>
            <div className="mb-3">
              <CFormLabel htmlFor="description">Description</CFormLabel>
              <CFormTextarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
            {/* <div className="mb-3">
            <CFormLabel htmlFor="image">Image</CFormLabel>
            <input type="file" id="image" onChange={(e) => setImage(e.target.files[0])} />
          </div> */}
          </CForm>
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={handleclose}>
            Cancel
          </CButton>
          <CButton color="primary" onClick={handleSubmit}>
            {data ? 'Update' : 'Create'}
          </CButton>
        </CModalFooter>
      </CModal>
    </>
  )
}

export default AddMedicineList
