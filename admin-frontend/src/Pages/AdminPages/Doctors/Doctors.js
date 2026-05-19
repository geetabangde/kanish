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
  CFormInput,
  CPaginationItem,
  CModalHeader,
  CModalTitle,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilPen, cilTrash, cilZoom } from '@coreui/icons'
import axios from 'axios'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import AddDoctors from './AddDoctors'
import Loader from '../../../components/Loader/Loader'
import debounce from 'lodash.debounce'
const Doctors = () => {
  const [tableData, setTableData] = useState([])
  const token = localStorage.getItem('token')
  const [modalVisible, setModalVisible] = useState(false)
  const [selectedItem, setSelectedItem] = useState(null)
  const [addDoctorVisible, setAddDoctorVisible] = useState(false)
  const [selectedUser, setSelectedUser] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [searchTerm, setSearchTerm] = useState('')
  const [hasMore, setHasMore] = useState(true)
  const [loading, setLoading] = useState(true)
  const [skip, setSkip] = useState(0)
  const limit = 10
  // const handlePageChange = (page) => {
  //   setCurrentPage(page)
  // }

  // const paginatedData = tableData.slice(
  //   (currentPage - 1) * ITEMS_PER_PAGE,
  //   currentPage * ITEMS_PER_PAGE,
  // )

  const handleNext = () => {
    setSkip((prevSkip) => prevSkip + 1)
  }

  const handlePrevious = () => {
    setSkip((prevSkip) => Math.max(prevSkip - 1, 0))
  }
  // const totalPages = Math.ceil(tableData.length / ITEMS_PER_PAGE)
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

  const handleEdit = (user) => {
    setSelectedUser(user)
    setAddDoctorVisible(true)
  }

  const handleZoom = (item) => {
    setSelectedItem(item)
    setModalVisible(true)
  }

  const handleAddDoctor = (newDoctor) => {
    setTableData([...tableData, newDoctor])
    setAddDoctorVisible(false)
    setSelectedUser(null)
  }
  const fetchData = (search = '') => {
    axios
      .post(
        `${import.meta.env.REACT_APP_API_URL}/users/list`,
        { role: 'doctor', search_string: search, limit: limit, skip: skip },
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
              Doctors{' '}
              <div style={{ textAlign: 'right' }}>
                <CFormInput
                  className="w-25 float-end ms-3"
                  placeholder="Search by doctor name"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <CButton color="primary" onClick={() => setAddDoctorVisible(true)}>
                  Add Doctor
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
                      <CTableHeaderCell className="bg-body-tertiary">Email</CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        PH.No
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Commission
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Actions
                      </CTableHeaderCell>
                    </CTableRow>
                  </CTableHead>
                  <CTableBody>
                    {tableData.map((item, index) => (
                      <CTableRow key={index}>
                        <CTableDataCell className="text-center">
                          <div>{index + 1}</div>
                        </CTableDataCell>
                        <CTableDataCell className="text-center">
                          {item?.show_id || item?.user_id || '-'}
                        </CTableDataCell>

                        <CTableDataCell className="text-center">
                          <div>{item?.name}</div>
                        </CTableDataCell>
                        <CTableDataCell>
                          <div>{item?.email}</div>
                        </CTableDataCell>
                        <CTableDataCell className="text-center">
                          <div>{item?.phone}</div>
                        </CTableDataCell>
                        <CTableDataCell className="text-center">
                          <div>
                            {item && item.commission !== undefined ? item.commission : '0'}%
                          </div>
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
              {' '}
              Next
            </CButton>
          </div>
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
      </CRow>
      <AddDoctors
        visible={addDoctorVisible}
        onClose={() => {
          setAddDoctorVisible(false)
          setSelectedUser(null)
        }}
        onAdd={handleAddDoctor}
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
    </>
  )
}

export default Doctors
