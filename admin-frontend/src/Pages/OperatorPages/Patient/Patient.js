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
  CPaginationItem,
  CPagination,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilPen, cilTrash, cilZoom } from '@coreui/icons'
import MultiStepForm from './AddNew'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import Loader from '../../../components/Loader/Loader'

const Patient = () => {
  const token = localStorage.getItem('token')

  const [tableData, setTableData] = useState([])
  const [selectedItem, setSelectedItem] = useState(null)
  const [modalVisible, setModalVisible] = useState(false)
  const [error, setError] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [hasMore, setHasMore] = useState(true)

  const [skip, setSkip] = useState(0)
  const limit = 10
  const handleDelete = (id) => {
    const confirmed = window.confirm('Are you sure you want to Delete this?')
    if (confirmed) {
      axios
        .post(
          `${import.meta.env.REACT_APP_API_URL}/patients/delete`,
          { patient_id: id },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        )
        .then(() => {
          toast.success('User Deleted Successfully')

          fetchData()
        })
        .catch((error) => {
          toast.error('Something Went Wrong, try Again')
        })
    }
  }
  const navigate = useNavigate()
  const handleZoom = (item) => {
    setSelectedItem(item)
    setModalVisible(true)
  }

  // const handleAddOperator = (newOperator) => {
  //   setTableData([...tableData, newOperator])
  // }
  useEffect(() => {
    fetchData()
  }, [skip])

  const fetchData = () => {
    try {
      axios

        .post(
          `${import.meta.env.REACT_APP_API_URL}/patients/list`,
          { limit: limit, skip: skip },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        )
        .then((res) => {
          const responseData = res.data
          const patientDataFromApi = responseData.data
          // const Data = userDataFromApi.filter((e) => e.role === 'operator')
          setTableData(patientDataFromApi)
          setLoading(false)
          if (patientDataFromApi.length < limit) {
            setHasMore(false)
          } else {
            setHasMore(true)
          }
        })
    } catch (error) {
      console.log('Something Went Wrong', error.message)
    } finally {
      setLoading(false)
    }
  }
  const handleEdit = (user) => {
    navigate('/operator/addNewpatient', { state: { user } }) // Pass the selected user as state
  }

  const handleNext = () => {
    setSkip((prevSkip) => prevSkip + 1)
  }

  const handlePrevious = () => {
    setSkip((prevSkip) => Math.max(prevSkip - 1, 0))
  }
  return (
    <>
      <ToastContainer />

      <CRow>
        <CCol xs>
          <CCard className="mb-4">
            <CCardHeader>
              Patients List
              {/* () => setFormVisible(true) */}
              <CButton
                style={{ float: 'right' }}
                color="primary"
                onClick={() => {
                  navigate('/operator/addNewpatient')
                }}
              >
                Add Paintent
              </CButton>
            </CCardHeader>
            <CCardBody>
              {loading ? (
                <Loader />
              ) : (
                <CTable align="middle" className="mb-0 border" hover responsive>
                  <CTableHead className="text-nowrap">
                    <CTableRow>
                      <CTableHeaderCell className="bg-body-tertiary">SI.No</CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Patient Name
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Email
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary">Contact</CTableHeaderCell>

                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Gender
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        DOB
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Address
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Disease
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        City
                      </CTableHeaderCell>
                      {/* <CTableHeaderCell className="bg-body-tertiary text-center">
                      {' '}
                      payment
                    </CTableHeaderCell> */}
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Actions
                      </CTableHeaderCell>
                    </CTableRow>
                  </CTableHead>
                  <CTableBody>
                    {tableData && tableData.length > 0 ? (
                      <>
                        {tableData.map((item, index) => (
                          <CTableRow key={index.patient_id}>
                            <CTableDataCell className="text-center">
                              <div>{index + 1}</div>
                            </CTableDataCell>
                            <CTableDataCell className="text-center">
                              <div>{item.name}</div>
                            </CTableDataCell>
                            <CTableDataCell className="text-center">
                              <div>{item.email}</div>
                            </CTableDataCell>
                            <CTableDataCell className="text-center">
                              <div>{item.phone}</div>
                            </CTableDataCell>
                            {/* <CTableDataCell>
                        {' '}
                        <div>{item.age}</div>
                      </CTableDataCell> */}

                            <CTableDataCell className="text-center">
                              <div>{item.gender}</div>
                            </CTableDataCell>
                            <CTableDataCell className="text-center">
                              <div>{new Date(item.dob).toLocaleDateString()}</div>
                            </CTableDataCell>
                            <CTableDataCell className="text-center">
                              <div>{item.address}</div>
                            </CTableDataCell>
                            <CTableDataCell className="text-center">
                              <div>{item.allergies}</div>
                            </CTableDataCell>
                            <CTableDataCell className="text-center">
                              <div>{item.city}</div>
                            </CTableDataCell>
                            {/* <CTableDataCell className="text-center">
                        {' '}
                        <div>{item.payment}</div>
                      </CTableDataCell> */}
                            <CTableDataCell className="text-center">
                              <CIcon
                                icon={cilPen}
                                className="me-2"
                                style={{ cursor: 'pointer' }}
                                onClick={() => {
                                  handleEdit(item)
                                }}
                              />
                              <CIcon
                                icon={cilTrash}
                                className="me-2"
                                style={{ cursor: 'pointer' }}
                                onClick={() => handleDelete(item.patient_id)}
                              />
                              <CIcon
                                icon={cilZoom}
                                style={{ cursor: 'pointer' }}
                                onClick={() => handleZoom(item)}
                              />
                            </CTableDataCell>
                          </CTableRow>
                        ))}
                      </>
                    ) : (
                      <CTableRow>
                        <CTableDataCell>
                          <span style={{ textAlign: 'center' }}>Data Not Found</span>
                        </CTableDataCell>
                      </CTableRow>
                    )}
                  </CTableBody>
                </CTable>
              )}
            </CCardBody>
          </CCard>
        </CCol>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <CButton color="primary" onClick={handlePrevious} disabled={skip === 0}>
            Previous
          </CButton>
          <CButton color="primary" onClick={handleNext} disabled={!hasMore}>
            Next
          </CButton>
        </div>
      </CRow>
      {/* <MultiStepForm visible={formVisible} onClose={() => setFormVisible(false)} /> */}
      {selectedItem && (
        <CModal visible={modalVisible} onClose={() => setModalVisible(false)}>
          <CModalHeader onClose={() => setModalVisible(false)}>
            <CModalTitle>User Details</CModalTitle>
          </CModalHeader>
          <CModalBody>
            <p>
              <strong>User Id:</strong> {selectedItem.show_id || selectedItem.patient_id || ''}
            </p>
            <p>
              <strong>Name:</strong> {selectedItem.name}
            </p>
            <p>
              <strong>Email:</strong> {selectedItem.email}
            </p>
            <p>
              <strong>Phone No:</strong> {selectedItem.phone}
            </p>

            <p>
              <strong>Gender:</strong> {selectedItem.gender}
            </p>
            <p>
              <strong>DOB:</strong> {new Date(selectedItem.dob).toLocaleDateString()}
            </p>
            <p>
              <strong>Address:</strong> {selectedItem.address}
            </p>
            <p>
              <strong>Allergies:</strong> {selectedItem.allergies}
            </p>
            <p>
              <strong>City:</strong> {selectedItem.city}
            </p>
            {/* <p>
              <strong>Payment:</strong> {selectedItem.payment}
            </p> */}
          </CModalBody>
        </CModal>
      )}
    </>
  )
}

export default Patient
