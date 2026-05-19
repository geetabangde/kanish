import React, { useEffect, useState } from 'react'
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
  const [skip, setSkip] = useState(0)
  const [hasMore, setHasMore] = useState(true)

  const limit = 10
  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  const handleDelete = (id) => {
    // setTableData(tableData.filter((item) => item.user.Id !== id))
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
        {},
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
  useEffect(() => {
    fetchData()
  }, [skip])

  const fetchData = () => {
    axios
      .post(
        `${import.meta.env.REACT_APP_API_URL}/users/list`,
        { role: 'operator', limit: limit, skip: skip },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      )
      .then((res) => {
        const responseData = res.data
        const userDataFromApi = responseData.data
        // const Data = userDataFromApi.filter((e) => e.role === 'operator')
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
              Operators
              {/* <div style={{ textAlign: 'right' }}>
                <CButton color="primary" onClick={() => setAddOperatorVisible(true)}>
                  Add Operator
                </CButton>
              </div> */}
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
                        Name
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Email
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        PH.No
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
                        <CTableDataCell className="text-center">{item?.name}</CTableDataCell>
                        <CTableDataCell className="text-center">{item?.email}</CTableDataCell>
                        <CTableDataCell className="text-center">{item?.phone}</CTableDataCell>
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
              <strong>UserName:</strong> {selectedItem.user_name}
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
