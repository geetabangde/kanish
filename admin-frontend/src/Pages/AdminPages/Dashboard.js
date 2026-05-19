import React, { useState, useEffect, useCallback } from 'react'
import classNames from 'classnames'

import {
  CAvatar,
  CButton,
  CButtonGroup,
  CCard,
  CCardBody,
  CCardFooter,
  CCardHeader,
  CCol,
  CProgress,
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

// import CIcon from '@coreui/icons-react'
import { cilPen, cilTrash, cilZoom } from '@coreui/icons'
import axios from 'axios'
import debounce from 'lodash.debounce'
import Loader from '../../components/Loader/Loader'
import { ToastContainer, toast } from 'react-toastify'





const getColorByKey = (key) => {
  switch (key) {
    case 'doctors':
      return '#4CAF50';
    case 'operators':
      return '#2196F3';
    case 'pharmacists':
      return '#FF9800';
    default:
      return '#9E9E9E';
  }
};




const Dashboard = () => {

  const [counts, setCounts] = useState([]); // initialize as array


  const token = localStorage.getItem('token')

  const [tableData, setTableData] = useState([])
  const [modalVisible, setModalVisible] = useState(false)
  const [selectedItem, setSelectedItem] = useState(null)
  const [hasMore, setHasMore] = useState(true)
  const [skip, setSkip] = useState(0)
  const [loading, setLoading] = useState(true)

  const limit = 10
  const handleDelete = (id) => {
    setTableData(tableData.filter((item) => item.enquiry_id !== id))
  }

  const handleZoom = (item) => {
    setSelectedItem(item)
    setModalVisible(true)
  }
  const debouncedFetchData = useCallback(
    debounce((search) => {
      fetchData(search)
    }, 500),
    [],
  )
  useEffect(() => {
    setLoading(true)
    fetchData()
  }, [skip])

  const fetchData = (search = '') => {
    axios
      .post(
        `${import.meta.env.REACT_APP_API_URL}/patients/enquiry/list`,
        { search_string: search, limit: limit, skip: skip },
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

  // useEffect(() => {
  //   setLoading(true)
  //   fetchCounts()
  // }, [skip])

  // const fetchCounts = (search = '') => {
  //   axios
  //     .post(
  //         `${import.meta.env.REACT_APP_API_URL}/counts`, 
  //       { search_string: search, limit: limit, skip: skip },
  //       {
  //         headers: {
  //           Authorization: `Bearer ${token}`,
  //         },
  //       },
  //     )
  //     .then((res) => {
  //       const responseData = res.data
  //       const userDataFromApi = responseData.data
  //       setCounts(userDataFromApi)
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

  // const handlePageChange = (page) => {
  //   setCurrentPage(page)
  // }
  // const paginatedData = tableData.slice(
  //   (currentPage - 1) * ITEMS_PER_PAGE,
  //   currentPage * ITEMS_PER_PAGE,
  // )
  // const totalPages = Math.ceil(tableData.length / ITEMS_PER_PAGE)

  const defaultCounts = {
    doctors: 0,
    operators: 0,
    pharmacists: 0,
    patients: 0, // patients = "Today patients"
  };
  
  // You can map readable titles and colors like this:
  const labelMap = {
    doctors: { title: 'Doctor Count', color: '#5b55f5' },
    operators: { title: 'Operator Count', color: '#f7b924' },
    pharmacists: { title: 'Pharmacists Count', color: '#3ba9fc' },
    patients: { title: 'Today patients Count', color: '#ea4e4e' },
  };
  
  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const response = await axios.post(
          `${import.meta.env.REACT_APP_API_URL}/users/counts`,
          {},
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
  
        // Merge defaults to make sure all keys exist
        const mergedCounts = {
          ...defaultCounts,
          ...response.data.data,
        };
  
        // Format into an array for mapping
        const formattedCounts = Object.entries(mergedCounts).map(([key, value]) => ({
          title: labelMap[key]?.title || key,
          value,
          color: labelMap[key]?.color || '#333',
        }));
  
        setCounts(formattedCounts);
      } catch (error) {
        console.error('Error fetching counts:', error.response?.data || error.message);
      }
    };
  
    fetchCounts();
  }, []);
  
  


  const handleNext = () => {
    setSkip((prevSkip) => prevSkip + 1)
  }

  const handlePrevious = () => {
    setSkip((prevSkip) => Math.max(prevSkip - 1, 0))
  }

  // const progressExample = [
  //   { title: 'Visits', value: '29.703 Users', percent: 40, color: 'success' },
  //   { title: 'Unique', value: '24.093 Users', percent: 20, color: 'info' },
  //   { title: 'Pageviews', value: '78.706 Views', percent: 60, color: 'warning' },
  //   { title: 'New Users', value: '22.123 Users', percent: 80, color: 'danger' },
  //   { title: 'Bounce Rate', value: 'Average Rate', percent: 40.15, color: 'primary' },
  // ]

  // const progressGroupExample1 = [
  //   { title: 'Monday', value1: 34, value2: 78 },
  //   { title: 'Tuesday', value1: 56, value2: 94 },
  //   { title: 'Wednesday', value1: 12, value2: 67 },
  //   { title: 'Thursday', value1: 43, value2: 91 },
  //   { title: 'Friday', value1: 22, value2: 73 },
  //   { title: 'Saturday', value1: 53, value2: 82 },
  //   { title: 'Sunday', value1: 9, value2: 69 },
  // ]

  // const progressGroupExample2 = [
  //   { title: 'Male', icon: cilUser, value: 53 },
  //   { title: 'Female', icon: cilUserFemale, value: 43 },
  // ]

  // const progressGroupExample3 = [
  //   { title: 'Organic Search', icon: cibGoogle, percent: 56, value: '191,235' },
  //   { title: 'Facebook', icon: cibFacebook, percent: 15, value: '51,223' },
  //   { title: 'Twitter', icon: cibTwitter, percent: 11, value: '37,564' },
  //   { title: 'LinkedIn', icon: cibLinkedin, percent: 8, value: '27,319' },
  // ]

  // const tableExample = [
  //   {
  //     avatar: { src: avatar1, status: 'success' },
  //     user: {
  //       name: 'Yiorgos Avraamu',
  //       new: true,
  //       registered: 'Jan 1, 2023',
  //     },
  //     country: { name: 'USA', flag: cifUs },
  //     usage: {
  //       value: 50,
  //       period: 'Jun 11, 2023 - Jul 10, 2023',
  //       color: 'success',
  //     },
  //     payment: { name: 'Mastercard', icon: cibCcMastercard },
  //     activity: '10 sec ago',
  //   },
  //   {
  //     avatar: { src: avatar2, status: 'danger' },
  //     user: {
  //       name: 'Avram Tarasios',
  //       new: false,
  //       registered: 'Jan 1, 2023',
  //     },
  //     country: { name: 'Brazil', flag: cifBr },
  //     usage: {
  //       value: 22,
  //       period: 'Jun 11, 2023 - Jul 10, 2023',
  //       color: 'info',
  //     },
  //     payment: { name: 'Visa', icon: cibCcVisa },
  //     activity: '5 minutes ago',
  //   },
  //   {
  //     avatar: { src: avatar3, status: 'warning' },
  //     user: { name: 'Quintin Ed', new: true, registered: 'Jan 1, 2023' },
  //     country: { name: 'India', flag: cifIn },
  //     usage: {
  //       value: 74,
  //       period: 'Jun 11, 2023 - Jul 10, 2023',
  //       color: 'warning',
  //     },
  //     payment: { name: 'Stripe', icon: cibCcStripe },
  //     activity: '1 hour ago',
  //   },
  //   {
  //     avatar: { src: avatar4, status: 'secondary' },
  //     user: { name: 'Enéas Kwadwo', new: true, registered: 'Jan 1, 2023' },
  //     country: { name: 'France', flag: cifFr },
  //     usage: {
  //       value: 98,
  //       period: 'Jun 11, 2023 - Jul 10, 2023',
  //       color: 'danger',
  //     },
  //     payment: { name: 'PayPal', icon: cibCcPaypal },
  //     activity: 'Last month',
  //   },
  //   {
  //     avatar: { src: avatar5, status: 'success' },
  //     user: {
  //       name: 'Agapetus Tadeáš',
  //       new: true,
  //       registered: 'Jan 1, 2023',
  //     },
  //     country: { name: 'Spain', flag: cifEs },
  //     usage: {
  //       value: 22,
  //       period: 'Jun 11, 2023 - Jul 10, 2023',
  //       color: 'primary',
  //     },
  //     payment: { name: 'Google Wallet', icon: cibCcApplePay },
  //     activity: 'Last week',
  //   },
  //   {
  //     avatar: { src: avatar6, status: 'danger' },
  //     user: {
  //       name: 'Friderik Dávid',
  //       new: true,
  //       registered: 'Jan 1, 2023',
  //     },
  //     country: { name: 'Poland', flag: cifPl },
  //     usage: {
  //       value: 43,
  //       period: 'Jun 11, 2023 - Jul 10, 2023',
  //       color: 'success',
  //     },
  //     payment: { name: 'Amex', icon: cibCcAmex },
  //     activity: 'Last week',
  //   },
  // ]



  return (
    <>

<CRow className="mb-4 g-3">
      {counts.map((stat, index) => (
        <CCol xs={12} sm={6} md={3} key={index}>
          <CCard
            style={{
              backgroundColor: stat.color,
              borderRadius: '50px',
              color: '#fff',
              textAlign: 'center',
            }}
          >
            <CCardBody className="py-4">
              <div style={{ fontSize: '1.1rem', fontWeight: '500' }}>{stat.title}</div>
              <div style={{ fontSize: '1.8rem', fontWeight: '700' }}>{stat.value}</div>
            </CCardBody>
          </CCard>
        </CCol>
      ))}
    </CRow>
  <ToastContainer />
        <CRow>
          <CCol xs>
            <CCard className="mb-4">
              <CCardHeader>UserActivity</CCardHeader>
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
                          Case ID
                        </CTableHeaderCell>
  
                        <CTableHeaderCell className="bg-body-tertiary text-center">
                          Patient Name
                        </CTableHeaderCell>
                        <CTableHeaderCell className="bg-body-tertiary">Prescription</CTableHeaderCell>
                        {/* <CTableHeaderCell className="bg-body-tertiary text-center">
                        Delivery
                      </CTableHeaderCell> */}
                        <CTableHeaderCell className="bg-body-tertiary text-center">
                          Doctor
                        </CTableHeaderCell>
                        <CTableHeaderCell className="bg-body-tertiary text-center">
                          Operator
                        </CTableHeaderCell>
                        {/* <CTableHeaderCell className="bg-body-tertiary text-center">
                        Pharamcy
                      </CTableHeaderCell> */}
  
                        <CTableHeaderCell className="bg-body-tertiary text-center">
                          Actions
                        </CTableHeaderCell>
                      </CTableRow>
                    </CTableHead>
                    <CTableBody>
                      {tableData && tableData.length > 0 ? (
                        <>
                          {tableData.map((item, index) => (
                            <CTableRow key={index}>
                              <CTableDataCell className="text-center">
                                <div>{index + 1}</div>
                              </CTableDataCell>
                              <CTableDataCell className="text-center">
                                <div>{item?.enquiry_id}</div>
                              </CTableDataCell>
                              <CTableDataCell className="text-center">
                                <div>{item?.patient_name}</div>
                              </CTableDataCell>
                              <CTableDataCell>
                                <ul>
                                  {item.drugs.map((prescription) => (
                                    <li key={prescription.product_id}>
                                      {prescription?.product_name}({prescription?.quantity})
                                    </li>
                                  ))}
                                </ul>
                              </CTableDataCell>
                              {/* <CTableDataCell className="text-center">
                              {/* <div>{item.user.Delivery}</div> */}
                              {/* </CTableDataCell> */}
                              <CTableDataCell className="text-center">
                                {<div>{item?.doctor_name}</div>}
                              </CTableDataCell>
                              <CTableDataCell className="text-center">
                                <div>{item?.operator_name}</div>
                              </CTableDataCell>
                              {/* <CTableDataCell className="text-center">
                          <div>{item.user.Pharmacy}</div>
                        </CTableDataCell> */}
                              <CTableDataCell className="text-center">
                                {/* <CIcon icon={cilPen} className="me-2" style={{ cursor: 'pointer' }} /> */}
                                {/* <CIcon
                                icon={cilTrash}
                                className="me-2"
                                style={{ cursor: 'pointer' }}
                                onClick={() => handleDelete(item.enquiry_id)}
                              /> */}
                                <CIcon
                                  icon={cilZoom}
                                  style={{ cursor: 'pointer' }}
                                  onClick={() => handleZoom(item)}
                                />
                              </CTableDataCell>
                            </CTableRow>
                          ))}
                        </>
                      ) : (
                        <CTableRow>
                          <CTableDataCell>
                            <span style={{ textAlign: 'center' }}>Data Not Found</span>
                          </CTableDataCell>
                        </CTableRow>
                      )}
                    </CTableBody>
                  </CTable>
                )}
              </CCardBody>
            </CCard>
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
  
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <CButton color="primary" onClick={handlePrevious} disabled={skip === 0}>
              Previous
            </CButton>
            <CButton color="primary" onClick={handleNext} disabled={!hasMore}>
              Next
            </CButton>
          </div>
        </CRow>
  
        {selectedItem && (
          <CModal visible={modalVisible} onClose={() => setModalVisible(false)}>
            <CModalHeader onClose={() => setModalVisible(false)}>
              <CModalTitle>User Details</CModalTitle>
            </CModalHeader>
            <CModalBody>
              <p>
                <strong>SI.No: </strong> {}
              </p>
              <p>
                <strong>Case Id: </strong> {selectedItem.enquiry_id}
              </p>
              <p>
                <strong>Patient Name: </strong> {selectedItem.patient_name}
              </p>
              <p>
                <strong>Prescription: </strong>
                <ul>
                  {selectedItem.drugs.map((prescription) => (
                    <li key={prescription.product_id}>
                      {prescription.product_name} ({prescription.period}) ({prescription.quantity})
                    </li>
                  ))}
                </ul>
              </p>
  
              <p>
                <strong>Doctor Name: </strong> {selectedItem.doctor_name}
              </p>
              <p>
                <strong>Operator Name: </strong> {selectedItem.operator_name}
              </p>
            </CModalBody>
          </CModal>
        )}
      {/* <CCard className="mb-4">
        <CCardBody>
          <CRow>
            <CCol sm={5}>
              <h4 id="traffic" className="card-title mb-0">
                Traffic
              </h4>
              <div className="small text-body-secondary">January - July 2023</div>
            </CCol>
            <CCol sm={7} className="d-none d-md-block">
              <CButton color="primary" className="float-end">
                <CIcon icon={cilCloudDownload} />
              </CButton>
              <CButtonGroup className="float-end me-3">
                {['Day', 'Month', 'Year'].map((value) => (
                  <CButton
                    color="outline-secondary"
                    key={value}
                    className="mx-0"
                    active={value === 'Month'}
                  >
                    {value}
                  </CButton>
                ))}
              </CButtonGroup>
            </CCol>
          </CRow>
          <MainChart />
        </CCardBody>
        <CCardFooter>
          <CRow
            xs={{ cols: 1, gutter: 4 }}
            sm={{ cols: 2 }}
            lg={{ cols: 4 }}
            xl={{ cols: 5 }}
            className="mb-2 text-center"
          >
            {progressExample.map((item, index, items) => (
              <CCol
                className={classNames({
                  'd-none d-xl-block': index + 1 === items.length,
                })}
                key={index}
              >
                <div className="text-body-secondary">{item.title}</div>
                <div className="fw-semibold text-truncate">
                  {item.value} ({item.percent}%)
                </div>
                <CProgress thin className="mt-2" color={item.color} value={item.percent} />
              </CCol>
            ))}
          </CRow>
        </CCardFooter>
      </CCard>
      <WidgetsBrand className="mb-4" withCharts />
      <CRow>
        <CCol xs>
          <CCard className="mb-4">
            <CCardHeader>Traffic {' & '} Sales</CCardHeader>
            <CCardBody>
              <CRow>
                <CCol xs={12} md={6} xl={6}>
                  <CRow>
                    <CCol xs={6}>
                      <div className="border-start border-start-4 border-start-info py-1 px-3">
                        <div className="text-body-secondary text-truncate small">New Clients</div>
                        <div className="fs-5 fw-semibold">9,123</div>
                      </div>
                    </CCol>
                    <CCol xs={6}>
                      <div className="border-start border-start-4 border-start-danger py-1 px-3 mb-3">
                        <div className="text-body-secondary text-truncate small">
                          Recurring Clients
                        </div>
                        <div className="fs-5 fw-semibold">22,643</div>
                      </div>
                    </CCol>
                  </CRow>
                  <hr className="mt-0" />
                  {progressGroupExample1.map((item, index) => (
                    <div className="progress-group mb-4" key={index}>
                      <div className="progress-group-prepend">
                        <span className="text-body-secondary small">{item.title}</span>
                      </div>
                      <div className="progress-group-bars">
                        <CProgress thin color="info" value={item.value1} />
                        <CProgress thin color="danger" value={item.value2} />
                      </div>
                    </div>
                  ))}
                </CCol>
                <CCol xs={12} md={6} xl={6}>
                  <CRow>
                    <CCol xs={6}>
                      <div className="border-start border-start-4 border-start-warning py-1 px-3 mb-3">
                        <div className="text-body-secondary text-truncate small">Pageviews</div>
                        <div className="fs-5 fw-semibold">78,623</div>
                      </div>
                    </CCol>
                    <CCol xs={6}>
                      <div className="border-start border-start-4 border-start-success py-1 px-3 mb-3">
                        <div className="text-body-secondary text-truncate small">Organic</div>
                        <div className="fs-5 fw-semibold">49,123</div>
                      </div>
                    </CCol>
                  </CRow>

                  <hr className="mt-0" />

                  {progressGroupExample2.map((item, index) => (
                    <div className="progress-group mb-4" key={index}>
                      <div className="progress-group-header">
                        <CIcon className="me-2" icon={item.icon} size="lg" />
                        <span>{item.title}</span>
                        <span className="ms-auto fw-semibold">{item.value}%</span>
                      </div>
                      <div className="progress-group-bars">
                        <CProgress thin color="warning" value={item.value} />
                      </div>
                    </div>
                  ))}

                  <div className="mb-5"></div>

                  {progressGroupExample3.map((item, index) => (
                    <div className="progress-group" key={index}>
                      <div className="progress-group-header">
                        <CIcon className="me-2" icon={item.icon} size="lg" />
                        <span>{item.title}</span>
                        <span className="ms-auto fw-semibold">
                          {item.value}{' '}
                          <span className="text-body-secondary small">({item.percent}%)</span>
                        </span>
                      </div>
                      <div className="progress-group-bars">
                        <CProgress thin color="success" value={item.percent} />
                      </div>
                    </div>
                  ))}
                </CCol>
              </CRow>

              <br />

              <CTable align="middle" className="mb-0 border" hover responsive>
                <CTableHead className="text-nowrap">
                  <CTableRow>
                    <CTableHeaderCell className="bg-body-tertiary text-center">
                      <CIcon icon={cilPeople} />
                    </CTableHeaderCell>
                    <CTableHeaderCell className="bg-body-tertiary">User</CTableHeaderCell>
                    <CTableHeaderCell className="bg-body-tertiary text-center">
                      Country
                    </CTableHeaderCell>
                    <CTableHeaderCell className="bg-body-tertiary">Usage</CTableHeaderCell>
                    <CTableHeaderCell className="bg-body-tertiary text-center">
                      Payment Method
                    </CTableHeaderCell>
                    <CTableHeaderCell className="bg-body-tertiary">Activity</CTableHeaderCell>
                  </CTableRow>
                </CTableHead>
                <CTableBody>
                  {tableExample.map((item, index) => (
                    <CTableRow v-for="item in tableItems" key={index}>
                      <CTableDataCell className="text-center">
                        <CAvatar size="md" src={item.avatar.src} status={item.avatar.status} />
                      </CTableDataCell>
                      <CTableDataCell>
                        <div>{item.user.name}</div>
                        <div className="small text-body-secondary text-nowrap">
                          <span>{item.user.new ? 'New' : 'Recurring'}</span> | Registered:{' '}
                          {item.user.registered}
                        </div>
                      </CTableDataCell>
                      <CTableDataCell className="text-center">
                        <CIcon size="xl" icon={item.country.flag} title={item.country.name} />
                      </CTableDataCell>
                      <CTableDataCell>
                        <div className="d-flex justify-content-between text-nowrap">
                          <div className="fw-semibold">{item.usage.value}%</div>
                          <div className="ms-3">
                            <small className="text-body-secondary">{item.usage.period}</small>
                          </div>
                        </div>
                        <CProgress thin color={item.usage.color} value={item.usage.value} />
                      </CTableDataCell>
                      <CTableDataCell className="text-center">
                        <CIcon size="xl" icon={item.payment.icon} />
                      </CTableDataCell>
                      <CTableDataCell>
                        <div className="small text-body-secondary text-nowrap">Last login</div>
                        <div className="fw-semibold text-nowrap">{item.activity}</div>
                      </CTableDataCell>
                    </CTableRow>
                  ))}
                </CTableBody>
              </CTable>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow> */}
    </>
  )
}

export default Dashboard
