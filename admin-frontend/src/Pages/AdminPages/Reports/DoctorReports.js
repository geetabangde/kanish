import React, { useState, useEffect, useCallback } from 'react'
import axios from 'axios'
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
  CPaginationItem,
  CPagination,
  CModalHeader,
  CFormInput,
  CModalFooter,
  CModalTitle,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilTrash, cilZoom } from '@coreui/icons'
import { useNavigate } from 'react-router-dom'
import debounce from 'lodash.debounce'
import Loader from '../../../components/Loader/Loader'
import { ToastContainer, toast } from 'react-toastify'

const DoctorReport = () => {
  const token = localStorage.getItem('token')
  const [tableData, setTableData] = useState([])
  const [modalVisible, setModalVisible] = useState(false)
  const [visible, setVisible] = useState(false)
  const [selectedItem, setSelectedItem] = useState(null)
  const [hasMore, setHasMore] = useState(true)

  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [skip, setSkip] = useState(0)
  const limit = 10
  // useEffect(() => {
  //   fetchData()
  // }, [])

  // const fetchData = () => {
  //   axios
  //     .post(
  //       `${import.meta.env.REACT_APP_API_URL}/patients/enquiry/list`,
  //       { search_string: '' },
  //       {
  //         headers: {
  //           Authorization: `Bearer ${token}`,
  //         },
  //       },
  //     )
  //     .then((res) => {
  //       const responseData = res.data
  //       const userDataFromApi = responseData.data
  //       console.log('userDataFromApizz', userDataFromApi)
  //       setTableData(userDataFromApi)
  //     })
  //     .catch((error) => {
  //       console.error('Error fetching data:', error)
  //     })
  // }
  const fetchData = (search = '') => {
    axios
      .post(
        `${import.meta.env.REACT_APP_API_URL}/patients/enquiry/list`,
        { search_string: search, limit: limit, skip: skip },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      )
      .then((res) => {
        const responseData = res.data
        const userDataFromApi = responseData.data
        setTableData(userDataFromApi)
        setLoading(false)

        if (userDataFromApi.length < limit) {
          setHasMore(false)
        } else {
          setHasMore(true)
        }
      })
      .catch((err) => {
        setLoading(false)
        toast.error('Something Went Wrong, try Again')
      })
  }

  // Debounced search function
  const debouncedFetchData = useCallback(
    debounce((search) => {
      fetchData(search)
    }, 500),
    [],
  )

  // Fetch all data initially when component mounts
  useEffect(() => {
    setLoading(true)
    fetchData() // Initial fetch without searchTerm
  }, [skip])

  useEffect(() => {
    if (searchTerm) {
      debouncedFetchData(searchTerm)
    } else {
      setLoading(true)
      fetchData()
    }

    return () => {
      debouncedFetchData.cancel()
    }
  }, [searchTerm])
  const handleDelete = (id) => {
    setTableData(tableData.filter((item) => item.enquiry_id !== id))
    toast.success('Enquiry deleted Successfully')
  }

  const navigate = useNavigate()
  const handleZoom = (item) => {
    setSelectedItem(item)
    setModalVisible(true)
  }

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  // const paginatedData = tableData.slice(
  //   (currentPage - 1) * ITEMS_PER_PAGE,
  //   currentPage * ITEMS_PER_PAGE,
  // )
  // const totalPages = Math.ceil(tableData.length / ITEMS_PER_PAGE)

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
              Cases
              <div style={{ textAlign: 'right' }}>
                <CFormInput
                  className="w-25 float-end ms-3"
                  placeholder="Search by Doctor name, email, PhoneNo"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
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
                        Case ID
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Patient Name
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Doctor Name
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Operator Name
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Created At
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Status
                      </CTableHeaderCell>
                      {/* <CTableHeaderCell className="bg-body-tertiary text-center">
                      Start Case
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
                          <CTableRow key={index}>
                            <CTableDataCell className="text-center">
                              <div>{index + 1}</div>
                            </CTableDataCell>
                            <CTableDataCell className="text-center">
                              <div>{item?.case_id || item?.enquiry_id || '-'}</div>
                            </CTableDataCell>
                            <CTableDataCell className="text-center">
                              <div>{item?.patient_name}</div>
                            </CTableDataCell>
                            <CTableDataCell className="text-center">
                              <div>{item?.doctor_name}</div>
                            </CTableDataCell>
                            <CTableDataCell className="text-center">
                              <div>{item?.operator_name}</div>
                            </CTableDataCell>
                            <CTableDataCell className="text-center">
                              {new Date(item?.createdAt).toLocaleDateString()}
                            </CTableDataCell>
                            <CTableDataCell className="text-center">
                              <div>{item?.status}</div>
                            </CTableDataCell>
                            <CTableDataCell className="text-center">
                              {/* <CIcon icon={cilPen} className="me-2" style={{ cursor: 'pointer' }} /> */}
                              <CIcon
                                icon={cilTrash}
                                className="me-2"
                                style={{ cursor: 'pointer' }}
                                onClick={() => handleDelete(item.enquiry_id)}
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

      {selectedItem && (
        <CModal visible={modalVisible} onClose={() => setModalVisible(false)}>
          <CModalHeader onClose={() => setModalVisible(false)}>
            <CModalTitle>User Details</CModalTitle>
          </CModalHeader>
          <CModalBody>
            <p>
              <strong>Case Id:</strong> {selectedItem.enquiry_id}
            </p>
            <p>
              <strong>Patient Name:</strong> {selectedItem.patient_name}
            </p>
            <p>
              <strong>Doctor Name:</strong> {selectedItem.doctor_name}
            </p>
            <p>
              <strong>Operator Name:</strong> {selectedItem.operator_name}
            </p>
            <p>
              <strong>Status:</strong> {selectedItem.status}
            </p>
          </CModalBody>
        </CModal>
      )}
    </>
  )
}

export default DoctorReport
