import React, { useState, useEffect } from 'react'
import {
  CAvatar,
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CRow,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
  CModal,
  CModalBody,
  CModalHeader,
  CModalTitle,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import {
  cibCcAmex,
  cibCcApplePay,
  cibCcMastercard,
  cibCcPaypal,
  cibCcStripe,
  cibCcVisa,
  cifBr,
  cifEs,
  cifFr,
  cifIn,
  cifPl,
  cifUs,
  cilPeople,
  cilPen,
  cilTrash,
  cilZoom,
} from '@coreui/icons'
import axios from 'axios'

import avatar1 from 'src/assets/images/avatars/1.jpg'
import avatar2 from 'src/assets/images/avatars/2.jpg'
import avatar3 from 'src/assets/images/avatars/3.jpg'
import avatar4 from 'src/assets/images/avatars/4.jpg'
import avatar5 from 'src/assets/images/avatars/5.jpg'
import avatar6 from 'src/assets/images/avatars/6.jpg'
import AddmedicineCategory from './AddmedicineCategory'
import Loader from '../../../components/Loader/Loader'
import { toast, ToastContainer } from 'react-toastify'
const MedicineCategory = () => {
  const token = localStorage.getItem('token')

  const [tableData, setTableData] = useState([])
  const [modalVisible, setModalVisible] = useState(false)
  const [selectedItem, setSelectedItem] = useState(null)
  const [selectedUser, setSelectedUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [hasMore, setHasMore] = useState(true)
  const [addMedicineCategoryVisible, setMedicineCategoryVisible] = useState(false)
  const [skip, setSkip] = useState(0)
  const limit = 10
  useEffect(() => {
    fetchData()
  }, [skip])

  const fetchData = () => {
    axios
      .post(
        `${import.meta.env.REACT_APP_API_URL}/product-category/list`,

        { search_string: '', limit: limit, skip: skip },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      )
      .then((res) => {
        const responseData = res.data.data
        setTableData(responseData)
        setLoading(false)
        if (responseData.length < limit) {
          setHasMore(false)
        } else {
          setHasMore(true)
        }
      })
      .catch((error) => {
        setLoading(false)
        toast.error('Something Went Wrong, try Again')
      })
  }
  const handleNext = () => {
    setSkip((prevSkip) => prevSkip + 1)
  }

  const handlePrevious = () => {
    setSkip((prevSkip) => Math.max(prevSkip - 1, 0))
  }
  const handleDelete = async (id) => {
    try {
      axios
        .post(
          `${import.meta.env.REACT_APP_API_URL}/product-category/delete`,
          { product_category_id: id },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        )
        .then(() => {
          toast.success(' Deleted Successfully')
          fetchData()
        })
    } catch (error) {
      toast.error('Something went wrong')
    }
  }

  const handleEdit = (user) => {
    setSelectedUser(user)
    setMedicineCategoryVisible(true)
  }

  const handleZoom = (item) => {
    setSelectedItem(item)
    setModalVisible(true)
  }

  const closeModal = () => {
    fetchData()
    setMedicineCategoryVisible(false)
    setSelectedUser(null)
    fetchData()
  }

  const handleAddMedicineCategory = (newMedicineCategorynewMedicineCategory) => {
    setTableData([...tableData, newMedicineCategorynewMedicineCategory])
    setMedicineCategoryVisible(false)
    setSelectedUser(null)
  }

  return (
    <>
      <ToastContainer />
      <CRow>
        <CCol xs>
          <CCard className="mb-4">
            <CCardHeader>
              Medicine Category
              <div style={{ textAlign: 'right' }}>
                <CButton color="primary" onClick={() => setMedicineCategoryVisible(true)}>
                  Add Category
                </CButton>
              </div>
            </CCardHeader>
            {loading ? (
              <Loader />
            ) : (
              <CCardBody>
                <CTable align="middle" className="mb-0 border" hover responsive>
                  <CTableHead className="text-nowrap">
                    <CTableRow>
                      <CTableHeaderCell className="bg-body-tertiary">SI.No</CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Category Name
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Description
                      </CTableHeaderCell>

                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Actions
                      </CTableHeaderCell>
                    </CTableRow>
                  </CTableHead>
                  <CTableBody>
                    {tableData.map((item, index) => (
                      <CTableRow key={index}>
                        <CTableDataCell className="text-center">
                          <div>{index + 1}</div>
                        </CTableDataCell>
                        <CTableDataCell className="text-center">
                          <div>{item.product_category_name}</div>
                          {/* <div className="small text-body-secondary text-nowrap">
                          <span>{item.user.new ? 'New' : 'Recurring'}</span> | Registered:{' '}
                          {item.user.registered}
                        </div> */}
                        </CTableDataCell>
                        <CTableDataCell className="text-center">
                          <div>{item.description}</div>
                        </CTableDataCell>

                        <CTableDataCell className="text-center">
                          <CIcon
                            icon={cilPen}
                            className="me-2"
                            style={{ cursor: 'pointer' }}
                            onClick={() => handleEdit(item)}
                          />
                          <CIcon
                            icon={cilTrash}
                            className="me-2"
                            style={{ cursor: 'pointer' }}
                            onClick={() => handleDelete(item.product_category_id)}
                          />
                          <CIcon
                            icon={cilZoom}
                            style={{ cursor: 'pointer' }}
                            onClick={() => handleZoom(item)}
                          />
                        </CTableDataCell>
                      </CTableRow>
                    ))}
                  </CTableBody>
                </CTable>
              </CCardBody>
            )}
          </CCard>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <CButton color="primary" onClick={handlePrevious} disabled={skip === 0}>
              Previous
            </CButton>
            <CButton color="primary" onClick={handleNext} disabled={!hasMore}>
              Next
            </CButton>
          </div>
        </CCol>
      </CRow>
      <AddmedicineCategory
        visible={addMedicineCategoryVisible}
        onClose={() => {
          closeModal()
        }}
        onAdd={handleAddMedicineCategory}
        data={selectedUser}
      />

      {selectedItem && (
        <CModal visible={modalVisible} onClose={() => setModalVisible(false)}>
          <CModalHeader onClose={() => setModalVisible(false)}>
            <CModalTitle>Medicine Details</CModalTitle>
          </CModalHeader>
          <CModalBody>
            <p>
              <strong>SI.No:</strong> {selectedItem.product_category_id}
            </p>
            <p>
              <strong>Name:</strong> {selectedItem.product_category_name}
            </p>
            <p>
              <strong>Email:</strong> {selectedItem.description}
            </p>
          </CModalBody>
        </CModal>
      )}
    </>
  )
}

export default MedicineCategory
