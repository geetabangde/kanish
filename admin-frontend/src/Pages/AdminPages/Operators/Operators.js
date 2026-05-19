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
  CPagination,
  CPaginationItem,
  CFormInput,
  CModalHeader,
  CModalTitle,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilPen, cilTrash, cilZoom } from '@coreui/icons'
import AddOperator from './AddOperator'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import axios from 'axios'
import Loader from '../../../components/Loader/Loader'
import debounce from 'lodash.debounce'

const Operators = () => {
  const [tableData, setTableData] = useState([])
  const token = localStorage.getItem('token')
  const [modalVisible, setModalVisible] = useState(false)
  const [docVisible, setDocVisible] = useState(false)
  const [addOperatorVisible, setAddOperatorVisible] = useState(false)
  const [selectedItem, setSelectedItem] = useState(null)
  const [selectedUser, setSelectedUser] = useState(null)
  const [doctorData, setDoctorData] = useState([])
  const [currentPage, setCurrentPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [skip, setSkip] = useState(0)
  const [hasMore, setHasMore] = useState(true)
  const limit = 10
  const handleDelete = (id) => {
    try {
      axios
        .post(
          `${import.meta.env.REACT_APP_API_URL}/users/delete`,
          { user_id: id },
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
  }
  const DoctorView = (value) => {
    axios
      .post(
        `${import.meta.env.REACT_APP_API_URL}/users/list`,
        { role: 'doctor' },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      )
      .then((res) => {
        const responseData = res.data
        const userDataFromApi = responseData.data
        const DoctorData = userDataFromApi.find((e) => e.user_id == value)

        setDoctorData(DoctorData)
        setDocVisible(true)
      })
  }
  const handleEdit = (user) => {
    setSelectedUser(user)
    setAddOperatorVisible(true)
  }

  const handleZoom = (item) => {
    setSelectedItem(item)
    setModalVisible(true)
  }

  const handleAddOperator = (newOperator) => {
    setTableData([...tableData, newOperator])
    setAddOperatorVisible(false)
    setSelectedUser(null)
    fetchData()
  }

  const handleNext = () => {
    setSkip((prevSkip) => prevSkip + 1)
  }

  const handlePrevious = () => {
    setSkip((prevSkip) => Math.max(prevSkip - 1, 0))
  }
  const fetchData = (search = '') => {
    axios
      .post(
        `${import.meta.env.REACT_APP_API_URL}/users/list`,
        { role: 'operator', search_string: search, limit: limit, skip: skip },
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
              Operators
              <div style={{ textAlign: 'right' }}>
                <CFormInput
                  className="w-25 float-end ms-3"
                  placeholder="Search by Operator name, PhoneNo , email"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <CButton color="primary" onClick={() => setAddOperatorVisible(true)}>
                  Add Operator
                </CButton>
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
                        ID
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Name
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Address
                      </CTableHeaderCell>

                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        PH.No
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Commission
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Doctor
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Actions
                      </CTableHeaderCell>
                    </CTableRow>
                  </CTableHead>
                  <CTableBody>
                    {tableData.map((item, index) => (
                      <CTableRow key={item.user_id}>
                        <CTableDataCell className="text-center">{index + 1}</CTableDataCell>
                        <CTableDataCell className="text-center">
                          {item?.show_id || item?.user_id || '-'}
                        </CTableDataCell>
                        <CTableDataCell className="text-center">{item?.name}</CTableDataCell>
                        <CTableDataCell className="text-center">{item?.email}</CTableDataCell>
                        <CTableDataCell className="text-center">{item?.phone}</CTableDataCell>
                        <CTableDataCell className="text-center">
                          <div>
                            {item && item.commission !== undefined ? item.commission : '0'}%
                          </div>
                        </CTableDataCell>
                        <CTableDataCell className="text-center">
                          <a
                            style={{ cursor: 'pointer' }}
                            onClick={() => DoctorView(item?.doctor_id)}
                          >
                            {item?.doctor_name}
                          </a>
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
                            onClick={() => handleDelete(item.user_id)}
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

      <AddOperator
        visible={addOperatorVisible}
        onClose={() => {
          setAddOperatorVisible(false)
          fetchData()
          setSelectedUser(null)
          fetchData()
        }}
        onAdd={handleAddOperator}
        data={selectedUser}
      />

      {selectedItem && (
        <CModal visible={modalVisible} onClose={() => setModalVisible(false)}>
          <CModalHeader onClose={() => setModalVisible(false)}>
            <CModalTitle>User Details</CModalTitle>
          </CModalHeader>
          <CModalBody>
            <p>
              <strong>UserName:</strong> {selectedItem?.user_name}
            </p>
            <p>
              <strong>Name:</strong> {selectedItem?.name}
            </p>
            <p>
              <strong>Address:</strong> {selectedItem?.email}
            </p>
            <p>
              <strong>PH.No:</strong> {selectedItem?.phone}
            </p>
            <p>
              <strong>Assigned Doctor(Id):</strong> {selectedItem?.doctor_name || null}(
              {selectedItem?.doctor_id || null})
            </p>
          </CModalBody>
        </CModal>
      )}

      <CModal visible={docVisible} onClose={() => setDocVisible(false)}>
        <CModalHeader onClose={() => setDocVisible(false)}>
          <CModalTitle>Doctor Details</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <p>
            <strong>Name:</strong> {doctorData?.name}
          </p>
          <p>
            <strong>Email:</strong> {doctorData?.email}
          </p>
          <p>
            <strong>PH.No:</strong>
            {doctorData?.phone}
          </p>
        </CModalBody>
      </CModal>
    </>
  )
}

export default Operators
