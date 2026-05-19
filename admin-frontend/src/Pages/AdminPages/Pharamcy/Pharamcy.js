import React, { useEffect, useState, useCallback } from 'react'
import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CModal,
  CModalBody,
  CModalHeader,
  CModalTitle,
  CRow,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CFormInput,
  CTableRow,
  CToast,
  CPagination,
  CPaginationItem,
  CToastBody,
  CToastClose,
} from '@coreui/react'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import CIcon from '@coreui/icons-react'
import axios from 'axios'
import AddPharmacy from './AddPharamcy'
import Loader from '../../../components/Loader/Loader'
import debounce from 'lodash.debounce'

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
const Pharmacy = () => {
  const [tableData, setTableData] = useState([])
  const [modalVisible, setModalVisible] = useState(false)
  const [selectedItem, setSelectedItem] = useState(null)
  const [addPharmacyVisible, setAddPharmacyVisible] = useState(false)

  const [selectedUser, setSelectedUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [searchTerm, setSearchTerm] = useState('')
  const token = localStorage.getItem('token')
  const [skip, setSkip] = useState(0)
  const [hasMore, setHasMore] = useState(true)


  const limit = 10

  // const handlePageChange = (page) => {
  //   setCurrentPage(page)
  // }

  // const paginatedData = tableData.slice(
  //   (currentPage - 1) * ITEMS_PER_PAGE,
  //   currentPage * ITEMS_PER_PAGE,
  // )
  // const totalPages = Math.ceil(tableData.length / ITEMS_PER_PAGE)
  const fetchData = (search = '') => {
    axios
      .post(
        `${import.meta.env.REACT_APP_API_URL}/users/list`,
        { role: 'pharmacist', search_string: search, limit: limit, skip: skip },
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

  const handleDelete = async (id) => {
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
    } catch (error) {
      toast.error('Something Went Wrong, try Again')
    }
  }

  const handleEdit = (user) => {
    setSelectedUser(user)
    setAddPharmacyVisible(true)
  }

  const handleZoom = (item) => {
    setSelectedItem(item)
    setModalVisible(true)
  }

  const handleAddPharmacy = (newPharmacy) => {
    setTableData([...tableData, newPharmacy])
    setAddPharmacyVisible(false)
    setSelectedUser(null) // Reset selectedUser after adding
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
              Pharmacy
              <div style={{ textAlign: 'right' }}>
                <CFormInput
                  className="w-25 float-end ms-3"
                  placeholder="Search by Phrama name, email, PhoneNo"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <CButton color="primary" onClick={() => setAddPharmacyVisible(true)}>
                  Add Pharmacy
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
                        Actions
                      </CTableHeaderCell>
                    </CTableRow>
                  </CTableHead>
                  <CTableBody>
                    {tableData.map((item, index) => (
                      <CTableRow key={index}>
                        <CTableDataCell className="text-center">{index + 1}</CTableDataCell>
                        <CTableDataCell className="text-center">
                          {item?.show_id || item?.user_id || '-'}
                        </CTableDataCell>

                        <CTableDataCell className="text-center">{item?.name}</CTableDataCell>
                        <CTableDataCell>{item?.email}</CTableDataCell>
                        <CTableDataCell className="text-center">{item?.phone}</CTableDataCell>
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
      <AddPharmacy
        visible={addPharmacyVisible}
        onClose={() => {
          setAddPharmacyVisible(false)
          setSelectedUser(null) // Reset selectedUser on close
        }}
        onAdd={handleAddPharmacy}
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

export default Pharmacy
