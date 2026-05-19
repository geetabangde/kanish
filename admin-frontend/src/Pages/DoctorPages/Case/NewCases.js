import React, { useState, useEffect } from 'react'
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
  CModalFooter,
  CModalTitle,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilPen, cilTrash, cilZoom } from '@coreui/icons'
import { ToastContainer, toast } from 'react-toastify'

import { useNavigate } from 'react-router-dom'
import Loader from '../../../components/Loader/Loader'
const NewCases = () => {
  const [tableData, setTableData] = useState([])
  const [table, setTable] = useState([])

  const [modalVisible, setModalVisible] = useState(false)
  const [visible, setVisible] = useState(false)
  const [selectedItem, setSelectedItem] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const token = localStorage.getItem('token')
  const [loading, setLoading] = useState(true)
  const [hasMore, setHasMore] = useState(true)

  const [skip, setSkip] = useState(0)
  const limit = 10

  useEffect(() => {
    fetchData()
    fetchData1()
  }, [skip])

  const fetchData = () => {
    axios
      .post(
        `${import.meta.env.REACT_APP_API_URL}/patients/enquiry/list`,
        { search_string: '', case_status: 'waiting', limit: limit, skip: skip },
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
  const fetchData1 = () => {
    axios
      .post(
        `${import.meta.env.REACT_APP_API_URL}/patients/enquiry/list`,
        { case_status: tableData.patient_id },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      )
      .then((res) => {
        const responseData = res.data
        const userDataFromApi = responseData.data
        setTable(userDataFromApi)
        setLoading(false)
      })
      .catch((error) => {
        setLoading(false)
        console.error('Error fetching data:', error)
      })
  }
  const handleDelete = (id) => {
    setTableData(tableData.filter((item) => item.enquiry_id !== id))
    toast.success('Enquiry deleted Successfully')
  }

  const navigate = useNavigate()
  const handleZoom = (item) => {
    setSelectedItem(item)
    setModalVisible(true)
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
            <CCardHeader>Cases </CCardHeader>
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
                        Start Case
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
                              <div>{item.patient_name}</div>
                            </CTableDataCell>
                            <CTableDataCell className="text-center">
                              <div>{item.operator_name}</div>
                            </CTableDataCell>
                            <CTableDataCell className="text-center">
                              <div>{item.status}</div>
                            </CTableDataCell>
                            {/* <CTableDataCell className="text-center">
                              {item.patient_report ? (
                                <img
                                  src={item.patient_report}
                                  alt="Patient Report"
                                  style={{ width: 100, height: 100, objectFit: 'cover' }}
                                />
                              ) : (
                                <span>No Report</span>
                              )}
                            </CTableDataCell> */}
                            {/* <CTableDataCell className="text-center">
                        <div>{item.user.mobile}</div>
                      </CTableDataCell>  */}
                            <CTableDataCell className="text-center">
                              <CButton
                                color="primary"
                                onClick={() => {
                                  navigate('/doctor/Disease', { state: item })
                                }}
                              >
                                Click Here
                              </CButton>
                            </CTableDataCell>

                            <CTableDataCell className="text-center">
                              {/* <CIcon icon={cilPen} className="me-2" style={{ cursor: 'pointer' }} /> */}
                              {/* <CIcon
                                icon={cilTrash}
                                className="me-2"
                                style={{ cursor: 'pointer' }}
                                onClick={() => handleDelete(item.enquiry_id)}
                              /> */}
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
          </CModalBody>
        </CModal>
      )}
    </>
  )
}

export default NewCases
