import React, { useEffect, useState, useCallback } from 'react'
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
  CFormInput,
  CPagination,
  CPaginationItem,
  CModalHeader,
  CModalTitle,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilPen, cilTrash, cilZoom } from '@coreui/icons'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import axios from 'axios'
import debounce from 'lodash.debounce'
import Loader from '../../../components/Loader/Loader'

const OperatorReport = () => {
  const token = localStorage.getItem('token')

  const [tableData, setTableData] = useState([])
  const [modalVisible, setModalVisible] = useState(false)
  const [addOperatorVisible, setAddOperatorVisible] = useState(false)
  const [selectedItem, setSelectedItem] = useState(null)
  const [selectedUser, setSelectedUser] = useState(null)

  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [hasMore, setHasMore] = useState(true)

  const [skip, setSkip] = useState(0)
  const limit = 10
  const handleDelete = (id) => {
    // setTableData(tableData.filter((item) => item.user.Id !== id))
    const confirmed = window.confirm('Are you sure you want to Delete this?')
    if (confirmed) {
      try {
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
      } catch {
        toast.error('Something Went Wrong, try Again')
      }
    } else {
    }
  }

  const handleEdit = (user) => {
    setSelectedUser(user)
    setAddOperatorVisible(true)
  }

  const handleZoom = (item) => {
    setSelectedItem(item)
    setModalVisible(true)
  }

  // useEffect(() => {
  //   fetchData()
  // }, [])

  // const fetchData = () => {
  //   axios

  //     .post(
  //       `${import.meta.env.REACT_APP_API_URL}/patients/list`,
  //       {},
  //       {
  //         headers: {
  //           Authorization: `Bearer ${token}`,
  //         },
  //       },
  //     )
  //     .then((res) => {
  //       const responseData = res.data
  //       const userDataFromApi = responseData.data
  //       // const Data = userDataFromApi.filter((e) => e.role === 'operator')
  //       setTableData(userDataFromApi)
  //     })
  // }

  const fetchData = (search = '') => {
    axios
      .post(
        `${import.meta.env.REACT_APP_API_URL}/patients/list`,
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
      })
  }

  const handleNext = () => {
    setSkip((prevSkip) => prevSkip + 1)
  }

  const handlePrevious = () => {
    setSkip((prevSkip) => Math.max(prevSkip - 1, 0))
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
  return (
    <>
      <ToastContainer />
      <CRow>
        <CCol xs>
          <CCard className="mb-4">
            <CCardHeader>
              Patients Report List
              <div style={{ textAlign: 'right' }}>
                <CFormInput
                  className="w-25 float-end ms-3"
                  placeholder="Search by Patient name, email, PhoneNo"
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
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        SI.No
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Patient Name
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Email
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        PH.No
                      </CTableHeaderCell>
                      {/* <CTableHeaderCell className="bg-body-tertiary text-center">
                        Status
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Gender
                      </CTableHeaderCell> */}
                      {/* <CTableHeaderCell className="bg-body-tertiary text-center">
                        DOB
                      </CTableHeaderCell> */}
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Address
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Disease
                      </CTableHeaderCell>
                      {/* <CTableHeaderCell className="bg-body-tertiary text-center">
                        Doctor Name
                      </CTableHeaderCell> */}
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Operator Name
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
                    {tableData.map((item, index) => (
                      <CTableRow key={item.patient_id}>
                        <CTableDataCell className="text-center">{index + 1}</CTableDataCell>
                        <CTableDataCell className="text-center">{item?.name}</CTableDataCell>
                        <CTableDataCell className="text-center">{item?.email}</CTableDataCell>
                        <CTableDataCell className="text-center">{item?.phone}</CTableDataCell>
                        {/* <CTableDataCell className="text-center">{item.status}</CTableDataCell>
                        <CTableDataCell className="text-center">{item.gender}</CTableDataCell> */}
                        {/* <CTableDataCell className="text-center">
                          {new Date(item.dob).toLocaleDateString()}
                        </CTableDataCell> */}
                        <CTableDataCell className="text-center">{item?.address}</CTableDataCell>
                        <CTableDataCell className="text-center">{item?.allergies}</CTableDataCell>
                        {/* <CTableDataCell className="text-center">
                          <div>{item?.doctor_name}</div>
                        </CTableDataCell> */}
                        <CTableDataCell className="text-center">
                          {item?.operator_name}
                        </CTableDataCell>
                        <CTableDataCell className="text-center">
                          {new Date(item?.createdAt).toLocaleDateString()}
                        </CTableDataCell>
                        {/* <CTableDataCell className="text-center">{item.createdAt}</CTableDataCell> */}
                        <CTableDataCell className="text-center">
                          {/* <CIcon
                          icon={cilPen}
                          className="me-2"
                          style={{ cursor: 'pointer' }}
                          onClick={() => handleEdit(item)}
                        /> */}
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
              <strong>UserName:</strong> {selectedItem.patient_id}
            </p>
            <p>
              <strong>Name:</strong> {selectedItem.name}
            </p>
            <p>
              <strong>Email:</strong> {selectedItem.email}
            </p>
            <p>
              <strong>PH.No:</strong> {selectedItem.phone}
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
              <strong>Operator Name:</strong> {selectedItem.operator_name}
            </p>
            <p>
              <strong>createdAt:</strong> {selectedItem.createdAt}
            </p>
          </CModalBody>
        </CModal>
      )}
    </>
  )
}

export default OperatorReport
