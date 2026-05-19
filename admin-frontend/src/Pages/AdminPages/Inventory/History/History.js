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
import 'react-toastify/dist/ReactToastify.css'
// import AddMedicineList from './AddInvoice'
import axios from 'axios'
import Loader from '../../../../components/Loader/Loader'
const InvoiceList = () => {
  const [tableData, setTableData] = useState([])
  const [modalVisible, setModalVisible] = useState(false)
  const [selectedItem, setSelectedItem] = useState([])
  const [addOperatorVisible, setAddOperatorVisible] = useState(false)
  const token = localStorage.getItem('token')
  const [selectedUser, setSelectedUser] = useState(null)
  const [proList, setProList] = useState([])
  const [currentPage, setCurrentPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [skip, setSkip] = useState(0)
  const limit = 10
  useEffect(() => {
    fetchData()
    // productData()
  }, [skip])

  const fetchData = () => {
    axios
      .post(
        `${import.meta.env.REACT_APP_API_URL}/invoice/inventory/list`,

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
        setLoading(false)
      })
      .catch((error) => {
        setLoading(false)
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

  return (
    <>
      <CRow>
        <CCol xs>
          <CCard className="mb-4">
            <CCardHeader>
              {/* All History
              <CButton
                color="primary"
                className="float-end"
                onClick={() => setAddOperatorVisible(true)}
              >
                Add Invoice
              </CButton> */}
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

                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        inventory_id
                      </CTableHeaderCell>

                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        inventory_type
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
                          <div>{item?.invoice_id}</div>
                        </CTableDataCell>

                        <CTableDataCell className="text-center">
                          <div>{item?._id}</div>
                        </CTableDataCell>

                        <CTableDataCell className="text-center">
                          <div>
                            {item?.inventory_type == 'increase' ? (
                              <span
                                style={{
                                  background: 'green',
                                  color: 'white',
                                  borderRadius: '46%',
                                  padding: '5px',
                                }}
                              >
                                +
                              </span>
                            ) : (
                              <span
                                style={{
                                  background: 'red',
                                  color: 'white',
                                  borderRadius: '46%',
                                  padding: ' 5px ',
                                }}
                              >
                                -
                              </span>
                            )}
                          </div>
                        </CTableDataCell>

                        <CTableDataCell className="text-center">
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
        </CCol>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <CButton color="primary" onClick={handlePrevious} disabled={skip === 0}>
            Previous
          </CButton>
          <CButton color="primary" onClick={handleNext}>
            Next
          </CButton>
        </div>
      </CRow>
      {/* <AddMedicineList
        visible={addOperatorVisible}
        onClose={() => setAddOperatorVisible(false)}
        onAdd={handleAddOperator}
        proList={proList}
        data={selectedUser}
      /> */}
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
              <strong>inventory Id:</strong> {selectedItem._id}
            </p>
            <p>
              <strong>Invoice Id:</strong> {selectedItem.invoice_id}
            </p>
            <div>
              <strong>inventory List:</strong>
              {selectedItem.inventory_list && selectedItem.inventory_list.length > 0 ? (
                <ul>
                  {selectedItem.inventory_list.map((item, index) => (
                    <li key={item._id}>
                      Product Name: {item.product_name} - {item.quantity} QTY -{' '}
                      <b>₹{item.product_price}</b>
                    </li>
                  ))}
                </ul>
              ) : (
                <span>No products available.</span>
              )}
            </div>
          </CModalBody>
        </CModal>
      )}
    </>
  )
}

export default InvoiceList
