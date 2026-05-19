// import React from 'react'

// const UserAppointment = () => {
//   return (
//     <div>UserAppointment</div>
//   )
// }

// export default UserAppointment;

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
// import AddOperator from './AddOperator'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import axios from 'axios'
import Loader from '../../../components/Loader/Loader'

const UserAppointment = () => {
  const [searchString, setSearchString] = useState('')
  const [tableData, setTableData] = useState([])
  const token = localStorage.getItem('token')
  const [modalVisible, setModalVisible] = useState(false)
  const [docVisible, setDocVisible] = useState(false)
  const [loading, setLoading] = useState(true)
  const [addOperatorVisible, setAddOperatorVisible] = useState(false)
  const [selectedItem, setSelectedItem] = useState(null)
  const [selectedUser, setSelectedUser] = useState(null)
  const [doctorData, setDoctorData] = useState([])
  const [skip, setSkip] = useState(0)
  const [hasMore, setHasMore] = useState(true)
  const limit = 10

  console.log(tableData)

  const handleZoom = (item) => {
    setSelectedItem(item)
    setModalVisible(true)
  }

  // useEffect(() => {
  //   fetchData()
  // }, [skip])

  // const fetchData = async() => {
  //   const response = await axios.post(`${import.meta.env.REACT_APP_API_URL}/usersDisease/list`, {

  //   })
  //     .then((res) => {
  //       const responseData = res.data
  //       const userDataFromApi = responseData.data
  //       setTableData(userDataFromApi)
  //       console.log(userDataFromApi)
  //       setLoading(false)
  //       if (userDataFromApi.length < limit) {
  //         setHasMore(false)
  //       } else {
  //         setHasMore(true)
  //       }
  //     })
  //     .catch((err) => {
  //       setLoading(false)
  //       toast.error('Something Went Wrong, try Again')
  //     })
  // }

  const [transactions, setTransactions] = useState([])

  const fetchTransactions = async () => {
    setLoading(true)
    try {
      const res = await axios.post(
        `${import.meta.env.REACT_APP_API_URL}/usersTransaction/list`,
        {
          // Optional: Add filters, pagination params here
          limit: 10,
          skip: 0,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        },
      )

      console.log('📄 Transaction Data:', res.data.data)
      setTableData(res.data.data)
    } catch (error) {
      console.error('❌ Error fetching transactions:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTransactions()
  }, [])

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
            <CCardHeader>Appointment List</CCardHeader>

            <CCardBody>
              {loading ? (
                <Loader />
              ) : (
                <CTable align="middle" className="mb-0 border" hover responsive>
                  <CTableHead className="text-nowrap">
                    <CTableRow>
                      <CTableHeaderCell className="bg-body-tertiary">SI.No</CTableHeaderCell>
                      {/* <CTableHeaderCell className="bg-body-tertiary text-center">
                      Patient Name
                   </CTableHeaderCell> */}
                      {/* <CTableHeaderCell className="bg-body-tertiary text-center">
                        Email
                      </CTableHeaderCell> */}
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Patient Name
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Email{' '}
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Contact
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Total
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Status
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Report
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Date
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
                          {item?.patient_name}
                        </CTableDataCell>
                        <CTableDataCell className="text-center">
                          {item?.patient_email}
                        </CTableDataCell>
                        <CTableDataCell className="text-center">
                          {item?.patient_contact}
                        </CTableDataCell>
                        <CTableDataCell className="text-center">
                          <div>{item?.grand_total}</div>

                          {item?.grand_total === 499 && <div>[Basic Package ]</div>}

                          {item?.grand_total === 1199 && <div>[Premium Package]</div>}

                          {item?.grand_total === 1 && (
                            <div>[Basic Package]</div> // 1 also treated as 499 content
                          )}

                          {item?.grand_total === 500 && (
                            <div>[Basic Package]</div> // 500 also treated as 499 content
                          )}
                        </CTableDataCell>

                        <CTableDataCell className="text-center">
                          <div
                            style={{ color: item.payment_status === 'success' ? 'green' : 'red' }}
                          >
                            {item?.payment_status}
                          </div>
                        </CTableDataCell>

                        <CTableDataCell className="text-center">
                          {item.patient_report ? (
                            <a
                              href={`https://login.kanishkhomeopathy.com/${item.patient_report}`}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              View Report
                            </a>
                          ) : (
                            'No Report'
                          )}
                        </CTableDataCell>

                        <CTableDataCell className="text-center">
                          {new Date(item?.createdAt).toLocaleDateString()}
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
          <CButton color="primary" onClick={handleNext} disabled={!hasMore}>
            {' '}
            Next
          </CButton>
        </div>
      </CRow>

      {/* <AddOperator
        visible={addOperatorVisible}
        onClose={() => {
          setAddOperatorVisible(false)
          fetchData()
          setSelectedUser(null)
          fetchData()
        }}
        onAdd={handleAddOperator}
        data={selectedUser}
      /> */}

      {selectedItem && (
        <CModal visible={modalVisible} onClose={() => setModalVisible(false)}>
          <CModalHeader onClose={() => setModalVisible(false)}>
            <CModalTitle>Patient Details</CModalTitle>
          </CModalHeader>
          <CModalBody>
            {/* <p>
              <strong>Commision ID:</strong> {selectedItem.commission_id}
            </p> */}
            <p>
              <strong>Email:</strong> {selectedItem?.patient_email}
              {/* ( */}
              {/* {selectedItem?.user_show_id || selectedItem?.user_id || '-'}) */}
            </p>
            <p>
              <strong>Patient Name(ID):</strong> {selectedItem.patient_name}(
              {selectedItem?.patient_show_id || selectedItem?.patient_id || '-'})
            </p>
            <p>
              <strong>Contact:</strong> {selectedItem?.patient_contact}
            </p>
            <p>
              <strong>Price:</strong> {selectedItem?.grand_total}
            </p>
            <p>
              <strong>City</strong> {selectedItem?.patient_city}
            </p>
            <p></p>
          </CModalBody>
        </CModal>
      )}
    </>
  )
}

export default UserAppointment
