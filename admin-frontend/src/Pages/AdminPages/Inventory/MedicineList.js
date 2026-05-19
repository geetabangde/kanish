import React, { useState, useEffect } from 'react'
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
  CPagination,
  CPaginationItem,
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
  cilPen,
  cilTrash,
  cilZoom,
} from '@coreui/icons'
import avatar1 from 'src/assets/images/avatars/10.jpg'
import avatar2 from 'src/assets/images/avatars/10.jpg'
import avatar3 from 'src/assets/images/avatars/10.jpg'
import avatar4 from 'src/assets/images/avatars/10.jpg'
import avatar5 from 'src/assets/images/avatars/10.jpg'
import avatar6 from 'src/assets/images/avatars/10.jpg'
import AddMedicineList from './AddMedicineList'
import axios from 'axios'
import Loader from '../../../components/Loader/Loader'
import { ToastContainer, toast } from 'react-toastify'
const MedicineList = () => {
  const [tableData, setTableData] = useState([])
  const [modalVisible, setModalVisible] = useState(false)
  const [selectedItem, setSelectedItem] = useState(null)
  const [addOperatorVisible, setAddOperatorVisible] = useState(false)
  const [categoryList, setCategoryList] = useState([])
  const token = localStorage.getItem('token')
  const [selectedUser, setSelectedUser] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [skip, setSkip] = useState(0)
  const limit = 10
  const [hasMore, setHasMore] = useState(true)
  useEffect(() => {
    fetchData()
    CatfetchData()
  }, [skip])
  // const ITEMS_PER_PAGE = 25
  // const paginatedData = tableData.slice(
  //   (currentPage - 1) * ITEMS_PER_PAGE,
  //   currentPage * ITEMS_PER_PAGE,
  // )
  // const totalPages = Math.ceil(tableData.length / ITEMS_PER_PAGE)
  const CatfetchData = () => {
    axios
      .post(
        `${import.meta.env.REACT_APP_API_URL}/product-category/list`,

        { search_string: '' },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      )
      .then((res) => {
        const responseData = res.data.data

        setCategoryList(responseData)
      })
      .catch((error) => {
        console.error('Error fetching data:', error)
      })
  }

  const fetchData = () => {
    axios
      .post(
        `${import.meta.env.REACT_APP_API_URL}/product/list`,

        { search_string: '', limit: limit, skip: skip },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      )
      .then((res) => {
        const responseData = res.data.data
        setTableData(responseData)
        setLoading(false)

        if (responseData.length < limit) {
          setHasMore(false)
        } else {
          setHasMore(true)
        }
      })
      .catch((error) => {
        setLoading(false)
      })
  }

  const handleNext = () => {
    setSkip((prevSkip) => prevSkip + 1)
  }

  const handlePrevious = () => {
    setSkip((prevSkip) => Math.max(prevSkip - 1, 0))
  }
  const handleDelete = async (id) => {
    try {
      axios
        .post(
          `${import.meta.env.REACT_APP_API_URL}/product/delete`,
          { product_id: id },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        )
        .then(() => {
          toast.success('deleted Successfully')
          fetchData()
        })
    } catch (error) {
      toast.error('Something went wrong')
    }
  }

  const handleZoom = (item) => {
    setSelectedItem(item)
    setModalVisible(true)
  }
  const handleEdit = (user) => {
    setSelectedUser(user)
    setAddOperatorVisible(true)
  }

  const handleAddOperator = (newOperator) => {
    setTableData([...tableData, newOperator])
    setAddOperatorVisible(false)
    setSelectedUser(null)
  }
  const closeModal = () => {
    fetchData()
    setAddOperatorVisible(false)
    fetchData()
  }

  return (
    <>
      <ToastContainer />
      {loading ? (
        <Loader />
      ) : (
        <CRow>
          <CCol xs>
            <CCard className="mb-4">
              <CCardHeader>
                MedicineList
                <CButton
                  color="primary"
                  className="float-end"
                  onClick={() => setAddOperatorVisible(true)}
                >
                  Add Medicine
                </CButton>
              </CCardHeader>
              <CCardBody>
                <CTable align="middle" className="mb-0 border" hover responsive>
                  <CTableHead className="text-nowrap">
                    <CTableRow>
                      <CTableHeaderCell className="bg-body-tertiary">SI.No</CTableHeaderCell>
                      {/* <CTableHeaderCell className="bg-body-tertiary text-center">
                      Image
                    </CTableHeaderCell> */}
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Name
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Price
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Quantity
                      </CTableHeaderCell>

                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Description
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
                        {/* <CTableDataCell className="text-center">
                        <CAvatar size="md" src="" />
                      </CTableDataCell> */}
                        <CTableDataCell className="text-center">
                          <div>{item?.product_name}</div>
                          {/* <div className="small text-body-secondary text-nowrap">
                          <span>{item.user.new ? 'New' : 'Recurring'}</span> | Registered:{' '}
                          {item.user.registered}
                        </div> */}
                        </CTableDataCell>
                        <CTableDataCell className="text-center">
                          <div>₹{item?.price}</div>
                        </CTableDataCell>

                        <CTableDataCell className="text-center">
                          <div>{item?.quantity}</div>
                        </CTableDataCell>
                        <CTableDataCell className="text-center">
                          <div>{item?.description}</div>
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
                            onClick={() => handleDelete(item.product_id)}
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
      )}
      <AddMedicineList
        visible={addOperatorVisible}
        onClose={() => closeModal()}
        onAdd={handleAddOperator}
        categoryList={categoryList}
        data={selectedUser}
      />
      {selectedItem && (
        <CModal visible={modalVisible} onClose={() => setModalVisible(false)}>
          <CModalHeader onClose={() => setModalVisible(false)}>
            <CModalTitle>Medicine Details</CModalTitle>
          </CModalHeader>
          <CModalBody>
            {/* <p>
              <strong>SI.No:</strong> {selectedItem.user.Id}
            </p> */}
            <p>
              <strong>Name:</strong> {selectedItem.product_name}
            </p>
            <p>
              <strong>Price:</strong> {selectedItem.price}
            </p>
            <p>
              <strong>Quantity:</strong> {selectedItem.quantity}
            </p>
            <p>
              <strong>Description:</strong> {selectedItem.description}
            </p>
          </CModalBody>
        </CModal>
      )}
    </>
  )
}

export default MedicineList
