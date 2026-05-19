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
import Loader from '../../components/Loader/Loader'
const Finance = () => {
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

  const handleZoom = (item) => {
    setSelectedItem(item)
    setModalVisible(true)
  }

  useEffect(() => {
    fetchData()
  }, [skip])

  const fetchData = () => {
    axios
      .post(
        `${import.meta.env.REACT_APP_API_URL}/patients/enquiry/commission_list`,
        { limit: limit, skip: skip },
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
            <CCardHeader>Commission List</CCardHeader>

            <CCardBody>

              {loading ? (
                <Loader />
              ) : (
                <CTable align="middle" className="mb-0 border" hover responsive>
                  <CTableHead className="text-nowrap">
                    <CTableRow>
                      <CTableHeaderCell className="bg-body-tertiary">SI.No</CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Commission Id
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Doctor Name
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Patient Name
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Commission Percentage
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Commission Amount
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Total Amount
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        created At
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
                          {item?.commission_id}
                        </CTableDataCell>
                        <CTableDataCell className="text-center">{item?.user_name}</CTableDataCell>
                        <CTableDataCell className="text-center">
                          {item?.patient_name}
                        </CTableDataCell>
                        <CTableDataCell className="text-center">
                          {item?.commission_percentage}%
                        </CTableDataCell>
                        <CTableDataCell className="text-center">
                          ₹{item?.commission_amount}
                        </CTableDataCell>
                        <CTableDataCell className="text-center">
                          ₹{item?.total_amount}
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
            <CModalTitle>Commission Details</CModalTitle>
          </CModalHeader>
          <CModalBody>
            <p>
              <strong>Commision ID:</strong> {selectedItem.commission_id}
            </p>
            <p>
              <strong>Doctor Name(ID):</strong> {selectedItem?.user_name}(
              {selectedItem?.user_show_id || selectedItem?.user_id || '-'})
            </p>
            <p>
              <strong>Patient Name(ID):</strong> {selectedItem.patient_name}(
              {selectedItem?.patient_show_id || selectedItem?.patient_id || '-'})
            </p>
            <p>
              <strong>Case ID:</strong> {selectedItem?.case_id || selectedItem?.enquiry_id || '-'}
            </p>
            <p>
              <strong>Commision Percentage:</strong> {selectedItem?.commission_percentage}%
            </p>
            <p>
              <strong>Commision Amount:</strong> ₹{selectedItem?.commission_amount}
            </p>
            <p>
              <strong>Total Amount:</strong> ₹{selectedItem?.total_amount}
            </p>
          </CModalBody>
        </CModal>
      )}
    </>
  )
}

export default Finance
