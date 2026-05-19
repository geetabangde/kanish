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
  CInputGroup,
  CFormTextarea,
  CFormSelect,
} from '@coreui/react'
import axios from 'axios'
import { ToastContainer, toast } from 'react-toastify'

const AddInvoice = ({ visible, onClose, onAdd, proList, data, fetchData }) => {
  const token = localStorage.getItem('token')
  const [vendorName, setvendorName] = useState('')
  const [category, setCategory] = useState('')
  const [items, setItems] = useState([])
  const [price, setPrice] = useState('')
  const [description, setDescription] = useState('')
  const [image, setImage] = useState(null)
  const [productSelections, setProductSelections] = useState([{ product_id: '', quantity: '' }])

  useEffect(() => {
    if (data) {
      setvendorName(data.vendor_name || '')
      //   setCategory(data.product_category_name || '')
      setDescription(data.description || '')
      setItems(data.items || '')
      setCategory('')
      setPrice(data.total_amount || '')
    } else {
      setvendorName('')
      setDescription('')
      setItems('')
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
          vendor_name: vendorName,
          items: productSelections,
          description: description,
          total_amount: price,
        }
        axios
          .post(`${import.meta.env.REACT_APP_API_URL}/invoice/create`, Data, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          })
          .then(() => {
            toast.success('Created Successfully')
            onClose()
          })
      }

      // onAdd(formData)
      onClose()
    } catch (error) {
      toast.error('Something went wrong')
    }
  }

  const handleclose = () => {
    setvendorName('')
    setDescription('')
    setItems([])
    setCategory('')
    setPrice('')
    onClose()
  }

  // Handle product change
  const handleProductChange = (index, value) => {
    const updatedSelections = [...productSelections]
    updatedSelections[index].product_id = value
    setProductSelections(updatedSelections)
  }

  // Handle quantity change
  const handleQuantityChange = (index, value) => {
    const updatedSelections = [...productSelections]
    updatedSelections[index].quantity = value
    setProductSelections(updatedSelections)
  }

  // Add new product selection
  const handleAddProduct = () => {
    setProductSelections([...productSelections, { product_id: '', quantity: '' }])
  }

  // Remove product selection
  const handleRemoveProduct = (index) => {
    const updatedSelections = productSelections.filter((_, i) => i !== index)
    setProductSelections(updatedSelections)
  }
  return (
    <>
      <ToastContainer />
      <CModal visible={visible} onClose={handleclose}>
        <CModalHeader onClose={handleclose}>
          <CModalTitle>{data ? 'Edit Invoice' : 'Add Invoice'}</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <CForm>
            <div className="mb-3">
              <CFormLabel htmlFor="name">Vendor Name</CFormLabel>
              <CFormInput
                id="name"
                value={vendorName}
                onChange={(e) => setvendorName(e.target.value)}
              />
            </div>
            <div>
              {productSelections.map((selection, index) => (
                <div key={index} className="mb-3">
                  <CFormLabel htmlFor={`category-${index}`}>Product Item {index + 1}</CFormLabel>
                  <CFormSelect
                    id={`category-${index}`}
                    value={selection.product_id}
                    onChange={(e) => handleProductChange(index, e.target.value)}
                  >
                    <option value="">Select a product</option>
                    {proList.map((e) => (
                      <option key={e.product_id} value={e.product_id}>
                        {e.product_name}
                      </option>
                    ))}
                  </CFormSelect>

                  <CFormLabel htmlFor={`quantity-${index}`} className="mt-2">
                    Quantity
                  </CFormLabel>
                  <CFormInput
                    id={`quantity-${index}`}
                    type="number"
                    value={selection.quantity}
                    onChange={(e) => handleQuantityChange(index, e.target.value)}
                    placeholder="Enter quantity"
                  />

                  {productSelections.length > 1 && (
                    <CButton
                      color="danger"
                      className="mt-2"
                      onClick={() => handleRemoveProduct(index)}
                    >
                      Remove
                    </CButton>
                  )}
                </div>
              ))}

              <CButton color="primary" onClick={handleAddProduct}>
                Add Product
              </CButton>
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
              <CFormLabel htmlFor="category">Total Price</CFormLabel>
              <CFormInput id="price" value={price} onChange={(e) => setPrice(e.target.value)} />
            </div>
            <div className="mb-3">
              <CFormLabel htmlFor="description">Description</CFormLabel>
              <CFormTextarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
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

export default AddInvoice
