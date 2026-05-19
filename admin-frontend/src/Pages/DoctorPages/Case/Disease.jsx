import React, { useEffect, useState } from 'react'
import CIcon from '@coreui/icons-react'
import {
  CAvatar,
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CRow,
  CTable,
  CFormCheck,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
  CModal,
  CModalBody,
  CPaginationItem,
  CPagination,
  CContainer,
  CFormLabel,
  CModalHeader,
  CModalFooter,
  CModalTitle,
} from '@coreui/react'
import { cilZoom } from '@coreui/icons'
import axios from 'axios'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import './../../../scss/Admin/operator/addoperator'
import { useLocation, useNavigate } from 'react-router-dom'
const Disease = () => {
  const state = useLocation()
  const token = localStorage.getItem('token')
  const [disease, setDisease] = useState('')
  const [tableData, setTable] = useState('')
  const navigate = useNavigate()
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedItem, setSelectedItem] = useState(null)
  const [modalVisible, setModalVisible] = useState(false)

  const ITEMS_PER_PAGE = 10
  console.log(`https://login.kanishkhomeopathy.com/${state.state.patient_report}`);


  const handleZoom = (item) => {
    setSelectedItem(item)
    setModalVisible(true)
  }
  //   useEffect(() => {
  //     const fetchData = async () => {
  //       try {
  //         const res = await axios.post(
  //           `${import.meta.env.REACT_APP_API_URL}/disease/miscellaneous`,
  //           {},
  //           {
  //             headers: {
  //               Authorization: `Bearer ${token}`,
  //             },
  //           },
  //         )

  //         setALLERGICData(res.data.data.FOR_ALLERGIC_RHINITIS.Page_1)
  //         setALLERGICData2(res.data.data.FOR_ALLERGIC_RHINITIS.Page_2)
  //         setALLERGICData3(res.data.data.FOR_ALLERGIC_RHINITIS.Page_3)
  //         console.log('res.data.data.LEUCORRHEA.page_1 :>> ', res.data.data.LEUCORRHEA.page_1)
  //         setLEUCORRHEAData(res.data.data.LEUCORRHEA.page_1)
  //         setLEUCORRHEAData2(res.data.data.LEUCORRHEA.Page_2)
  //         setLEUCORRHEAData3(res.data.data.LEUCORRHEA.page_3)
  //       } catch (error) {
  //         setError(error)
  //       } finally {
  //         setLoading(false)
  //       }
  //     }

  //     fetchData()
  //   }, [token])

  useEffect(() => {
    axios
      .post(
        `${import.meta.env.REACT_APP_API_URL}/patients/enquiry/list`,
        { patient_id: state.state.patient_id },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      )
      .then((res) => {
        const responseData = res.data
        const userDataFromApi = responseData.data

        // Make sure to return the condition inside the filter function
        const filteredvalue = userDataFromApi.filter((e) => e.status === 'completed')

        setTable(filteredvalue)
      })
      .catch((error) => {})
  }, [state])

  const allDisease = [
    'FOR ALLERGIC RHINITIS',
    'LEUCORRHEA',
    'MIGRAINE',
    'PILES OR FISTULA OR FISSURES',
    'OTHER',

  ]

  const handleChangez = (e) => {
    if (e.target.checked) {
      setDisease(e.target.value)
      const value = e.target.value

      navigate('/doctor/addDisease', { state: { value: value, enquiryId: state.state.enquiry_id } })
    } else {
      setDisease('')
    }
  }

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  const paginatedData = tableData.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  )

  const totalPages = Math.ceil(tableData.length / ITEMS_PER_PAGE)
  return (
    <div className="mx-2 py-5">
      <CContainer>
        <CRow>
          <CCol xs>
            <CCard className="mb-4">
              <CCardHeader> Previous History</CCardHeader>
              <CCardBody>
                <CTable align="middle" className="mb-0 border" hover responsive>
                  <CTableHead className="text-nowrap">
                    <CTableRow>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Vist No:
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Last visiting Date
                      </CTableHeaderCell>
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
                      {/* <CTableHeaderCell className="bg-body-tertiary text-center">
                      Edit
                    </CTableHeaderCell> */}
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        View
                      </CTableHeaderCell>
                    </CTableRow>
                  </CTableHead>
                  <CTableBody>
                    {paginatedData && paginatedData.length > 0 ? (
                      <>
                        {paginatedData.map((item, index) => (
                          <CTableRow key={index}>
                            <CTableDataCell className="text-center">
                              <div>{index + 1}</div>
                            </CTableDataCell>
                            <CTableDataCell className="text-center">
                              <div>
                                {new Date(item.createdAt).toLocaleDateString('en-US', {
                                  year: 'numeric',
                                  month: 'long',
                                  day: 'numeric',
                                })}
                              </div>
                            </CTableDataCell>
                            <CTableDataCell className="text-center">
                              <div>{item.enquiry_id}</div>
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
                        <div>{item.user.mobile}</div>
                      </CTableDataCell>  */}
                            {/* <CTableDataCell className="text-center">
                            <CButton
                              color="primary"
                              onClick={() => {
                                navigate('/doctor/Disease', { state: item.enquiry_id })
                              }}
                            >
                              Edit
                            </CButton>
                          </CTableDataCell> */}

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
              </CCardBody>
            </CCard>
          </CCol>
          <CPagination aria-label="Page navigation example">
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
          </CPagination>
        </CRow>

        <CRow>
          <CCol md={12}>
            <div
              style={{
                textAlign: 'center',
                marginBottom: '20px',
                border: '1px solid black',
                width: '60%',
              }}
            >
              <img
                style={{ width: '100%' }}
                // src={state.state.patient_report}
                src={`https://login.kanishkhomeopathy.com/${state.state.patient_report}`}
                alt="Patient Report"
              />
            </div>
          </CCol>
        </CRow>
        <CRow className="mt-4">
          <CCol md={12}>
            <CFormLabel className="Cform_Title">
              <span className="Cform_Title">Select Disease:</span>
            </CFormLabel>
          </CCol>
          <CCol md={12}>
            {allDisease.map((d) => (
              <CFormCheck
                key={d}
                inline
                value={d}
                checked={disease === d}
                onChange={handleChangez}
                label={d}
              />
            ))}
          </CCol>
        </CRow>
      </CContainer>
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
              <strong>Email:</strong> {selectedItem.operator_id}
            </p>
            <p>
              <strong>PH.No:</strong> {selectedItem.patient_id}
            </p>
            <p>
              <strong>Status:</strong> {selectedItem.status}
            </p>
            <p>
              <strong>Drugs:</strong>

              <ul>
                {selectedItem.drugs.map((drug, index) => (
                  <li key={drug._id || index}>
                    <strong>Name:</strong> {drug.product_name}, <strong>Quantity:</strong>{' '}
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
    </div>
  )
}

export default Disease
