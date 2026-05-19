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
  CFormInput,
  CModalTitle,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import Loader from '../../components/Loader/Loader'
import { cilPen, cilTrash, cilZoom } from '@coreui/icons'
// import AddOperator from './AddOperator'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import axios from 'axios'
import { color } from 'chart.js/helpers'
import { CFormSelect } from '@coreui/react';
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'



const Finance = () => {
  const [tableData, setTableData] = useState([])
  const token = localStorage.getItem('token')
  const [modalVisible, setModalVisible] = useState(false)
  const [docVisible, setDocVisible] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedMonth, setSelectedMonth] = useState('');
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedMonthYear, setSelectedMonthYear] = useState(null);

  const [addOperatorVisible, setAddOperatorVisible] = useState(false)
  const [selectedItem, setSelectedItem] = useState(null)
  const [selectedUser, setSelectedUser] = useState(null)
  const [doctorData, setDoctorData] = useState([])
  const [currentPage, setCurrentPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [skip, setSkip] = useState(0)
  const [hasMore, setHasMore] = useState(true)
  const [uniqueDoctorsAndOperators, setUniqueDoctorsAndOperators] = useState([]);
  const [selectedDoctorOrOperator, setSelectedDoctorOrOperator] = useState('');

  const [selectedDoctor, setSelectedDoctor] = useState('')
  const [selectedOperator, setSelectedOperator] = useState('')


  const limit = 1000000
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
        // const DoctorData = userDataFromApi.find((e) => e.user_id == value)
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
  const handleNext = () => {
    setSkip((prevSkip) => prevSkip + 1)
  }

  const handlePrevious = () => {
    setSkip((prevSkip) => Math.max(prevSkip - 1, 0))
  }
  const fetchData = () => {
    const month = selectedMonthYear ? selectedMonthYear.getMonth() + 1 : ''; // Extract month
    const year = selectedMonthYear ? selectedMonthYear.getFullYear() : '';   // Extract year

    axios
      .post(
        `${import.meta.env.REACT_APP_API_URL}/transaction/list`,
        {
          limit: limit,
          skip: skip,
          year: year,
          month: month,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
      .then((res) => {
        const userDataFromApi = res.data.data;

        // Extract unique doctors and operators
        const uniqueDoctors = Array.from(new Set(userDataFromApi.map((item) => item.doctor_name)));
        const uniqueOperators = Array.from(new Set(userDataFromApi.map((item) => item.operator_name)));

        setUniqueDoctorsAndOperators({ doctors: uniqueDoctors, operators: uniqueOperators });

        // Filter data based on selectedDoctor, selectedOperator, month, and year
        const filteredData = userDataFromApi.filter((item) => {
          const doctorMatch = selectedDoctor ? item.doctor_name === selectedDoctor : true;
          const operatorMatch = selectedOperator ? item.operator_name === selectedOperator : true;

          // Check if the item matches the selected month and year
          const itemDate = new Date(item.createdAt); // Adjust based on your date field
          const monthMatch = month ? itemDate.getMonth() + 1 === month : true;
          const yearMatch = year ? itemDate.getFullYear() === year : true;

          return doctorMatch && operatorMatch && monthMatch && yearMatch;
        });

        setTableData(filteredData);
        setLoading(false);
        setHasMore(filteredData.length === limit);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
        toast.error('Something Went Wrong, try Again');
      });
  };

  useEffect(() => {
    fetchData();
  }, [selectedMonthYear, skip, selectedDoctor, selectedOperator]);
  return (
    <>
      <ToastContainer />

      <CRow>
        <CCol xs>
          <CCard className="mb-4">
            <CCardHeader>
              Transaction List
              <div style={{ textAlign: 'right' }}>

                <CFormSelect
                  className="w-25 float-end ms-3"
                  value={selectedDoctor}
                  onChange={(e) => setSelectedDoctor(e.target.value)}
                  aria-label="Select Doctor"
                >
                  <option value="">All Doctors</option>
                  {uniqueDoctorsAndOperators.doctors?.map((doctor, index) => (
                    <option key={index} value={doctor}>{doctor}</option>
                  ))}
                </CFormSelect>

                <CFormSelect
                  className="w-25 float-end ms-3"
                  value={selectedOperator}
                  onChange={(e) => setSelectedOperator(e.target.value)}
                  aria-label="Select Operator"
                >
                  <option value="">All Operators</option>
                  {uniqueDoctorsAndOperators.operators?.map((operator, index) => (
                    <option key={index} value={operator}>{operator}</option>
                  ))}
                </CFormSelect>

                <DatePicker
                  selected={selectedMonthYear}
                  onChange={(date) => setSelectedMonthYear(date)}
                  dateFormat="MM/yyyy" // Show month and year only
                  showMonthYearPicker // To allow selecting only month and year
                  className="form-control w-30 float-end ms-3"
                  placeholderText="Select Month and Year"
                />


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
                        Bill Id
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Enquiry Id
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Doctor Name
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Operator Name
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Patient Name
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Payment Type
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Total
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Status
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Created At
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
                        <CTableDataCell className="text-center">{item?.billing_id}</CTableDataCell>
                        <CTableDataCell className="text-center">
                          {' '}
                          {item?.case_id || item?.enquiry_id || '-'}
                        </CTableDataCell>
                        <CTableDataCell className="text-center">{item?.doctor_name}</CTableDataCell>
                        <CTableDataCell className="text-center">
                          {item?.operator_name}
                        </CTableDataCell>
                        <CTableDataCell className="text-center">
                          {item?.patient_name}
                        </CTableDataCell>
                        <CTableDataCell className="text-center">
                          {item?.payment_type}
                        </CTableDataCell>
                        <CTableDataCell className="text-center">
                          <div>{item?.grand_total}</div>
                        </CTableDataCell>
                        <CTableDataCell className="text-center">
                          <div
                            style={{ color: item.payment_status === 'success' ? 'green' : 'red' }}
                          >
                            {item?.payment_status}
                          </div>
                        </CTableDataCell>
                        <CTableDataCell className="text-center">

                          {new Date(item?.createdAt).toLocaleDateString('en-GB', {
                            day: '2-digit',
                            month: '2-digit',
                            year: '2-digit',
                          })}
                        </CTableDataCell>

                        <CTableDataCell className="text-center">
                          {/* <CIcon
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
              {' '}
              Next
            </CButton>
          </div>
        </CCol>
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
            <CModalTitle>Transaction Details</CModalTitle>
          </CModalHeader>
          <CModalBody>
            <p>
              <strong>Bill ID:</strong> {selectedItem?.billing_id}
            </p>
            <p>
              <strong>Enquiry Id:</strong>{' '}
              {selectedItem?.case_id || selectedItem?.enquiry_id || '-'}
            </p>
            <p>
              <strong>Doctor Name(ID):</strong> {selectedItem?.doctor_name}(
              {selectedItem?.doctor_show_id || selectedItem?.doctor_id || '-'})
            </p>
            <p>
              <strong>Operator Name(ID):</strong> {selectedItem.operator_name}(
              {selectedItem?.operator_show_id || selectedItem?.operator_id || '-'})
            </p>
            <p>
              <strong>Patient Name(ID):</strong> {selectedItem.patient_name}(
              {selectedItem?.patient_show_id || selectedItem?.patient_id || '-'})
            </p>
            <p>
              <strong>Payment Method:</strong> {selectedItem?.payment_type}
            </p>
            <p>
              <strong>Total:</strong> {selectedItem?.grand_total}
            </p>
            <p>
              <strong>Status:</strong> {selectedItem?.payment_status}
            </p>
            {/* <p>
              <strong>Discount:</strong> {selectedItem?.discount}
            </p> */}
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

export default Finance
