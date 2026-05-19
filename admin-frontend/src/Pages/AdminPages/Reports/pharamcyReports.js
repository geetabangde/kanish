import React, { useState, useEffect, useCallback } from 'react'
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
  CFormInput,
  CModalBody,
  CModalHeader,
  CModalTitle,
  CPaginationItem,
  CPagination,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilTrash, cilZoom } from '@coreui/icons'
import axios from 'axios'
import debounce from 'lodash.debounce'
import Loader from '../../../components/Loader/Loader'

const PharamcyReport = () => {
  const token = localStorage.getItem('token')
  const [tableData, setTableData] = useState([])
  const [modalVisible, setModalVisible] = useState(false)
  const [selectedItem, setSelectedItem] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [skip, setSkip] = useState(0)
  const [hasMore, setHasMore] = useState(true)
  const limit = 10

  const handleDelete = (id) => {
    setTableData(tableData.filter((item) => item.enquiry_id !== id))
  }

  const handleZoom = (item) => {
    setSelectedItem(item)
    setModalVisible(true)
  }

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
        console.error(err)
      })
  }

  const debouncedFetchData = useCallback(
    debounce((search) => {
      fetchData(search)
    }, 800),
    [],
  )

  useEffect(() => {
    setLoading(true)
    fetchData()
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

  // const handlePageChange = (page) => {
  //   setCurrentPage(page)
  // }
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
      <CRow>
        <CCol xs>
          <CCard className="mb-4">
            <CCardHeader>
              Pharamcy Reports
              <div style={{ textAlign: 'right' }}>
                <CFormInput
                  className="w-25 float-end ms-3"
                  placeholder="Search by Phrama name, email, PhoneNo"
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
                      <CTableHeaderCell className="bg-body-tertiary">Case ID</CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Patient Name
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary">Prescription</CTableHeaderCell>
                      {/* <CTableHeaderCell className="bg-body-tertiary text-center">
                        Delivery{' '}
                      </CTableHeaderCell> */}
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Pharamcy Status
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Created At
                      </CTableHeaderCell>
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
                            <CTableDataCell>
                              <ul>
                                {item.drugs.map((prescription) => (
                                  <li key={prescription.product_id}>
                                    {prescription.product_name} -(
                                    {prescription.quantity})
                                  </li>
                                ))}
                              </ul>
                            </CTableDataCell>

                            <CTableDataCell className="text-center">
                              <div>{item?.pharmacy_status}</div>
                            </CTableDataCell>
                            <CTableDataCell className="text-center">
                              {new Date(item?.createdAt).toLocaleDateString()}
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

      {selectedItem && (
        <CModal visible={modalVisible} onClose={() => setModalVisible(false)}>
          <CModalHeader onClose={() => setModalVisible(false)}>
            <CModalTitle>User Details</CModalTitle>
          </CModalHeader>
          <CModalBody>
            <p>
              <strong>SI.No:</strong> {'1'}
            </p>
            <p>
              <strong>Case ID:</strong> {selectedItem.enquiry_id}
            </p>
            <p>
              <strong>Patient Name:</strong> {selectedItem.patient_name}
            </p>
            <p>
              <strong>Prescription:</strong>
              <ul>
                {selectedItem.drugs.map((prescription) => (
                  <li key={prescription.product_id}>
                    {prescription.product_name} ({prescription.period})({prescription.quantity})
                  </li>
                ))}
              </ul>
            </p>
            <p>
              <strong>Doctor:</strong> {selectedItem.doctor_name}
            </p>
            {/* <p>
              <strong>Delivery:</strong> {}
            </p> */}
          </CModalBody>
        </CModal>
      )}
    </>
  )
}

export default PharamcyReport
