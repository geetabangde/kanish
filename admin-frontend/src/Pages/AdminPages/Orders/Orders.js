import React, { useState } from 'react'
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
  cilPeople,
  cilPen,
  cilTrash,
  cilZoom,
} from '@coreui/icons'

import avatar1 from 'src/assets/images/avatars/1.jpg'
import avatar2 from 'src/assets/images/avatars/2.jpg'
import avatar3 from 'src/assets/images/avatars/3.jpg'
import avatar4 from 'src/assets/images/avatars/4.jpg'
import avatar5 from 'src/assets/images/avatars/5.jpg'
import avatar6 from 'src/assets/images/avatars/6.jpg'

const Orders = () => {
  const [tableData, setTableData] = useState([
    {
      avatar: { src: avatar4, status: 'secondary' },
      user: {
        Id: 1,
        name: 'Enéas Kwadwo',
        new: true,
        registered: 'Jan 1, 2023',
        email: 'test4@gmail.com',
        mobile: '987456789',
        prescriptions: [
          { id: 1, name: 'Prescription A', date: '2023-06-20' },
          { id: 2, name: 'Prescription B', date: '2023-07-01' },
        ],
      },
      country: { name: 'France', flag: cifFr },
      usage: {
        value: 98,
        period: 'Jun 11, 2023 - Jul 10, 2023',
        color: 'danger',
      },
      payment: { name: 'PayPal', icon: cibCcPaypal },
      activity: 'Last month',
    },
    {
      avatar: { src: avatar5, status: 'success' },
      user: {
        Id: 2,
        name: 'Agapetus Tadeáš',
        new: true,
        registered: 'Jan 1, 2023',
        email: 'test5@gmail.com',
        mobile: '890456789',
        prescriptions: [{ id: 1, name: 'Prescription C', date: '2023-06-25' }],
      },
      country: { name: 'Spain', flag: cifEs },
      usage: {
        value: 22,
        period: 'Jun 11, 2023 - Jul 10, 2023',
        color: 'primary',
      },
      payment: { name: 'Google Wallet', icon: cibCcApplePay },
      activity: 'Last week',
    },
  ])

  const [modalVisible, setModalVisible] = useState(false)
  const [selectedItem, setSelectedItem] = useState(null)

  const handleDelete = (id) => {
    setTableData(tableData.filter((item) => item.user.Id !== id))
  }

  const handleZoom = (item) => {
    setSelectedItem(item)
    setModalVisible(true)
  }

  return (
    <>
      <CRow>
        <CCol xs>
          <CCard className="mb-4">
            <CCardHeader>Orders</CCardHeader>
            <CCardBody>
              <CTable align="middle" className="mb-0 border" hover responsive>
                <CTableHead className="text-nowrap">
                  <CTableRow>
                    <CTableHeaderCell className="bg-body-tertiary">SI.No</CTableHeaderCell>
                    <CTableHeaderCell className="bg-body-tertiary text-center">
                      Patient Name
                    </CTableHeaderCell>
                    <CTableHeaderCell className="bg-body-tertiary">Prescription</CTableHeaderCell>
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
                    <CTableRow key={index}>
                      <CTableDataCell className="text-center">
                        <div>{item.user.Id}</div>
                      </CTableDataCell>
                      <CTableDataCell className="text-center">
                        <div>{item.user.name}</div>
                        <div className="small text-body-secondary text-nowrap">
                          <span>{item.user.new ? 'New' : 'Recurring'}</span> | Registered:{' '}
                          {item.user.registered}
                        </div>
                      </CTableDataCell>
                      <CTableDataCell >
                        <ul>
                          {item.user.prescriptions.map((prescription) => (
                            <li key={prescription.id} >
                              {prescription.name} ({prescription.date})
                            </li>
                          ))}
                        </ul>
                      </CTableDataCell>
                      <CTableDataCell className="text-center">
                        <div>{item.user.mobile}</div>
                      </CTableDataCell>
                      <CTableDataCell className="text-center">
                        <CIcon icon={cilPen} className="me-2" style={{ cursor: 'pointer' }} />
                        <CIcon
                          icon={cilTrash}
                          className="me-2"
                          style={{ cursor: 'pointer' }}
                          onClick={() => handleDelete(item.user.Id)}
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
        </CCol>
      </CRow>

      {selectedItem && (
        <CModal visible={modalVisible} onClose={() => setModalVisible(false)}>
          <CModalHeader onClose={() => setModalVisible(false)}>
            <CModalTitle>User Details</CModalTitle>
          </CModalHeader>
          <CModalBody>
            <p>
              <strong>SI.No:</strong> {selectedItem.user.Id}
            </p>
            <p>
              <strong>Name:</strong> {selectedItem.user.name}
            </p>
            <p>
              <strong>Prescription:</strong>
              <ul>
                {selectedItem.user.prescriptions.map((prescription) => (
                  <li key={prescription.id}>
                    {prescription.name} ({prescription.date})
                  </li>
                ))}
              </ul>
            </p>
            <p>
              <strong>Doctor:</strong> {selectedItem.user.mobile}
            </p>
          </CModalBody>
        </CModal>
      )}
    </>
  )
}

export default Orders
