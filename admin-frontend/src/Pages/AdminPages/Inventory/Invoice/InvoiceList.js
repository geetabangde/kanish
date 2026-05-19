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
  CPagination,
  CPaginationItem,
  CModalBody,
  CModalHeader,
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
import AddMedicineList from './AddInvoice'
import axios from 'axios'
import { ToastContainer, toast } from 'react-toastify'

import Loader from '../../../../components/Loader/Loader'
const InvoiceList = () => {
  const [tableData, setTableData] = useState([])
  const [modalVisible, setModalVisible] = useState(false)
  const [selectedItem, setSelectedItem] = useState(null)
  const [addOperatorVisible, setAddOperatorVisible] = useState(false)
  const token = localStorage.getItem('token')
  const [selectedUser, setSelectedUser] = useState(null)
  const [proList, setProList] = useState([])
  const [currentPage, setCurrentPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [skip, setSkip] = useState(0)
  const [hasMore, setHasMore] = useState(true)
  const limit = 10
  // const ITEMS_PER_PAGE = 25

  // const paginatedData = tableData.slice(
  //   (currentPage - 1) * ITEMS_PER_PAGE,
  //   currentPage * ITEMS_PER_PAGE,
  // )

  // const totalPages = Math.ceil(tableData.length / ITEMS_PER_PAGE)
  useEffect(() => {
    fetchData()
    productData()
  }, [skip])

  const fetchData = () => {
    axios
      .post(
        `${import.meta.env.REACT_APP_API_URL}/invoice/list`,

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

  const productData = () => {
    axios
      .post(
        `${import.meta.env.REACT_APP_API_URL}/product/list`,

        { search_string: '' },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      )
      .then((res) => {
        const responseData = res.data.data
        setProList(responseData)
      })
      .catch((error) => {
        toast.error('Something Went Wrong, try Again')
      })
  }

  //   const handleDelete = async (id) => {
  //     try {
  //       axios
  //         .post(
  //           `${import.meta.env.REACT_APP_API_URL}/product/delete`,
  //           { product_id: id },
  //           {
  //             headers: {
  //               Authorization: `Bearer ${token}`,
  //             },
  //           },
  //         )
  //         .then(() => {
  //           alert('User Deleted Successfully')
  //           fetchData()
  //         })
  //     } catch (error) {
  //       alert('Something Went Wrong')
  //       console.error('Error deleting user:', error)
  //     }
  //   }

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
  const handleClose = () => {
    setAddOperatorVisible(false)
    fetchData()
  }

  return (
    <>
      <ToastContainer />
      <CRow>
        <CCol xs>
          <CCard className="mb-4">
            <CCardHeader>
              Invoice
              <CButton
                color="primary"
                className="float-end"
                onClick={() => setAddOperatorVisible(true)}
              >
                Add Invoice
              </CButton>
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
                        Invoice Id
                      </CTableHeaderCell>
                      {/* <CTableHeaderCell className="bg-body-tertiary text-center">
                      Image
                    </CTableHeaderCell> */}
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        vendor Name
                      </CTableHeaderCell>
                      {/* <CTableHeaderCell className="bg-body-tertiary">Price</CTableHeaderCell>
                    <CTableHeaderCell className="bg-body-tertiary">Quantity</CTableHeaderCell> */}

                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Description
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Total Amount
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
                          <div>{item.invoice_id}</div>
                        </CTableDataCell>
                        {/* <CTableDataCell className="text-center">
                        <CAvatar size="md" src="" />
                      </CTableDataCell> */}
                        <CTableDataCell className="text-center">
                          <div>{item.vendor_name}</div>
                          {/* <div className="small text-body-secondary text-nowrap">
                          <span>{item.user.new ? 'New' : 'Recurring'}</span> | Registered:{' '}
                          {item.user.registered}
                        </div> */}
                        </CTableDataCell>
                        {/* <CTableDataCell>
                        <div>{item.price}</div>
                      </CTableDataCell> */}
                        <CTableDataCell className="text-center">
                          <div>{item.description}</div>
                        </CTableDataCell>
                        <CTableDataCell className="text-center">
                          <div> ₹{item.total_amount}</div>
                        </CTableDataCell>

                        <CTableDataCell className="text-center">
                          {/* <CIcon
                          icon={cilPen}
                          className="me-2"
                          style={{ cursor: 'pointer' }}
                          onClick={() => handleEdit(item)}
                        /> */}
                          {/* <CIcon
                          icon={cilTrash}
                          className="me-2"
                          style={{ cursor: 'pointer' }}
                          onClick={() => handleDelete(item.product_id)}
                        /> */}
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
      <AddMedicineList
        visible={addOperatorVisible}
        onClose={() => handleClose()}
        onAdd={handleAddOperator}
        proList={proList}
        data={selectedUser}
      />
      {selectedItem && (
        <CModal visible={modalVisible} onClose={() => setModalVisible(false)}>
          <CModalHeader onClose={() => setModalVisible(false)}>
            <CModalTitle>Invoice Details</CModalTitle>
          </CModalHeader>
          <CModalBody>
            {/* <p>
              <strong>SI.No:</strong> {selectedItem.user.Id}
            </p> */}
            <p>
              <strong>VendorName:</strong> {selectedItem.vendor_name}
            </p>
            <p>
              <strong>Price:</strong> {selectedItem.total_amount}
            </p>
            <p>
              <strong>Invoice Id:</strong> {selectedItem.invoice_id}
            </p>
            <p>
              <strong>Description:</strong> {selectedItem.description}
            </p>
            <p>
              <strong>product List:</strong>{' '}
              {selectedItem.items && selectedItem.items.length > 0 ? (
                <ul>
                  {selectedItem.items.map((item, index) => (
                    <li key={item._id}>
                      Product ID: {item.product_id} - {item.quantity} QTY
                    </li>
                  ))}
                </ul>
              ) : (
                <span>No products available.</span>
              )}
            </p>
          </CModalBody>
        </CModal>
      )}
    </>
  )
}

export default InvoiceList
