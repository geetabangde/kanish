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
  CModalBody,
  CModalHeader,
  CModalTitle,
  CPaginationItem,
  CPagination,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilPen, cilTrash, cilZoom } from '@coreui/icons'
import axios from 'axios'
import debounce from 'lodash.debounce'
import Loader from '../../../components/Loader/Loader'
import { ToastContainer, toast } from 'react-toastify'

const UserActivity = () => {
  const token = localStorage.getItem('token')

  const [tableData, setTableData] = useState([])
  const [modalVisible, setModalVisible] = useState(false)
  const [selectedItem, setSelectedItem] = useState(null)
  const [hasMore, setHasMore] = useState(true)
  const [skip, setSkip] = useState(0)
  const [loading, setLoading] = useState(true)

  const limit = 10
  const handleDelete = (id) => {
    setTableData(tableData.filter((item) => item.enquiry_id !== id))
  }

  const handleZoom = (item) => {
    setSelectedItem(item)
    setModalVisible(true)
  }
  const debouncedFetchData = useCallback(
    debounce((search) => {
      fetchData(search)
    }, 500),
    [],
  )
  useEffect(() => {
    setLoading(true)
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
      .catch((err) => {
        setLoading(false)
        toast.error('Something Went Wrong, try Again')
      })
  }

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
      <ToastContainer />
      <CRow>
        <CCol xs>
          <CCard className="mb-4">
            <CCardHeader>UserActivity</CCardHeader>
            <CCardBody>
              {loading ? (
                <Loader />
              ) : (
                <CTable align="middle" className="mb-0 border" hover responsive>
                  <CTableHead className="text-nowrap">
                    <CTableRow>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        SI.No
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Case ID
                      </CTableHeaderCell>

                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Patient Name
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary">Prescription</CTableHeaderCell>
                      {/* <CTableHeaderCell className="bg-body-tertiary text-center">
                      Delivery
                    </CTableHeaderCell> */}
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Doctor
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Operator
                      </CTableHeaderCell>
                      {/* <CTableHeaderCell className="bg-body-tertiary text-center">
                      Pharamcy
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
                              <div>{item?.enquiry_id}</div>
                            </CTableDataCell>
                            <CTableDataCell className="text-center">
                              <div>{item?.patient_name}</div>
                            </CTableDataCell>
                            <CTableDataCell>
                              <ul>
                                {item.drugs.map((prescription) => (
                                  <li key={prescription.product_id}>
                                    {prescription?.product_name}({prescription?.quantity})
                                  </li>
                                ))}
                              </ul>
                            </CTableDataCell>
                            {/* <CTableDataCell className="text-center">
                            {/* <div>{item.user.Delivery}</div> */}
                            {/* </CTableDataCell> */}
                            <CTableDataCell className="text-center">
                              {<div>{item?.doctor_name}</div>}
                            </CTableDataCell>
                            <CTableDataCell className="text-center">
                              <div>{item?.operator_name}</div>
                            </CTableDataCell>
                            {/* <CTableDataCell className="text-center">
                        <div>{item.user.Pharmacy}</div>
                      </CTableDataCell> */}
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
        </CCol>
        {/* <CPagination aria-label="Page navigation example">
          <CPaginationItem
            aria-label="Previous"
            onClick={() => handlePageChange(Math.max(currentPage - 1, 1))}
            disabled={currentPage === 1}
          >
            <span aria-hidden="true">&laquo;</span>
          </CPaginationItem>
          {Array.from({ length: totalPages }, (_, i) => (
            <CPaginationItem
              key={i}
              active={i + 1 === currentPage}
              onClick={() => handlePageChange(i + 1)}
            >
              {i + 1}
            </CPaginationItem>
          ))}
          <CPaginationItem
            aria-label="Next"
            onClick={() => handlePageChange(Math.min(currentPage + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            <span aria-hidden="true">&raquo;</span>
          </CPaginationItem>
        </CPagination> */}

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
              <strong>SI.No: </strong> {}
            </p>
            <p>
              <strong>Case Id: </strong> {selectedItem.enquiry_id}
            </p>
            <p>
              <strong>Patient Name: </strong> {selectedItem.patient_name}
            </p>
            <p>
              <strong>Prescription: </strong>
              <ul>
                {selectedItem.drugs.map((prescription) => (
                  <li key={prescription.product_id}>
                    {prescription.product_name} ({prescription.period}) ({prescription.quantity})
                  </li>
                ))}
              </ul>
            </p>

            <p>
              <strong>Doctor Name: </strong> {selectedItem.doctor_name}
            </p>
            <p>
              <strong>Operator Name: </strong> {selectedItem.operator_name}
            </p>
          </CModalBody>
        </CModal>
      )}
    </>
  )
}

export default UserActivity
