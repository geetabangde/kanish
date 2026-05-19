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
import debounce from 'lodash.debounce'
import { ToastContainer, toast } from 'react-toastify'
import Loader from '../../../components/Loader/Loader'
const AllCases = () => {
  const [tableData, setTableData] = useState([])
  const [modalVisible, setModalVisible] = useState(false)
  const [selectedItem, setSelectedItem] = useState(null)
  const token = localStorage.getItem('token')
  const [visible, setVisible] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [skip, setSkip] = useState(0)
  const [hasMore, setHasMore] = useState(true)

  const limit = 10
  const handleDelete = (id) => {
    setTableData(tableData.filter((item) => item.user.Id !== id))
  }

  const handleZoom = (item) => {
    setSelectedItem(item)
    setModalVisible(true)
  }

  useEffect(() => {
    fetchData()
  }, [skip])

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
      .catch((error) => {
        setLoading(false)
        toast.error('Something Went Wrong, try Again')
      })
  }
  const debouncedFetchData = useCallback(
    debounce((search) => {
      fetchData(search)
    }, 800),
    [],
  )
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
              {/* Add the search input */}
              <CFormInput
                className="w-25 float-end" // Styling to place the search bar on the right
                placeholder="Search by patient name, CaseID"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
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
                        Operator Name
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Status
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        view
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
                              <div>{item?.operator_name}</div>
                            </CTableDataCell>
                            <CTableDataCell className="text-center">
                              <div>{item.status}</div>
                            </CTableDataCell>
                            <CTableDataCell className="text-center">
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
                      <span style={{ textAlign: 'center' }}>Data Not Found</span>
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
              <strong>Case_id:</strong> {selectedItem.enquiry_id}
            </p>
            <p>
              <strong>Patient Name:</strong> {selectedItem.patient_name}
            </p>
            <p>
              <strong>Operator Name:</strong> {selectedItem.operator_name}
            </p>
            <p>
              <strong>DoctorName:</strong> {selectedItem.doctor_name}
            </p>
            <p>
              <strong>Status:</strong> {selectedItem.status}
            </p>
            <p>
              <strong>Drugs:</strong>

              <ul>
                {selectedItem.drugs.map((drug, index) => (
                  <li key={drug._id || index}>
                    <strong>Name:</strong> {drug.product_name} <strong></strong>{' '}
                    {drug.quantity}
                  </li>
                ))}
              </ul>
            </p>

            <p>
              <strong>Symptoms:</strong>
            </p>
            <ul>
              {Object.entries(selectedItem.symptoms).map(([key, value]) => {
                if (!value || (Array.isArray(value) && value.length === 0)) {
                  // Skip rendering if the value is empty or undefined
                  return null
                }
                if (typeof value === 'object' && !Array.isArray(value)) {
                  // Handle nested objects
                  const nestedItems = Object.entries(value).filter(
                    ([, subValue]) => Array.isArray(subValue) && subValue.length > 0,
                  )
                  if (nestedItems.length === 0) return null // Skip empty nested objects
                  return (
                    <li key={key}>
                      <strong>{key}:</strong>
                      <ul>
                        {nestedItems.map(([subKey, subValue]) => (
                          <li key={subKey}>
                            <strong>{subKey}:</strong> {subValue.join(', ')}
                          </li>
                        ))}
                      </ul>
                    </li>
                  )
                }
                return (
                  <li key={key}>
                    <strong>{key}:</strong> {Array.isArray(value) ? value.join(', ') : value}
                  </li>
                )
              })}
            </ul>
          </CModalBody>
        </CModal>
      )}
    </>
  )
}

export default AllCases
