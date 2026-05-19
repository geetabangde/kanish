import React, { useState, useEffect } from 'react'
import axios from 'axios'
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
  CPaginationItem,
  CPagination,
  CModalHeader,
  CModalFooter,
  CModalTitle,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilZoom } from '@coreui/icons'
import avatar1 from 'src/assets/images/avatars/1.jpg'
import avatar2 from 'src/assets/images/avatars/2.jpg'
import avatar3 from 'src/assets/images/avatars/3.jpg'
import avatar4 from 'src/assets/images/avatars/4.jpg'
import avatar5 from 'src/assets/images/avatars/5.jpg'
import avatar6 from 'src/assets/images/avatars/6.jpg'
import { useNavigate } from 'react-router-dom'
import { ToastContainer, toast } from 'react-toastify'

import Loader from '../../../components/Loader/Loader'
const CompletedCases = () => {
  const [tableData, setTableData] = useState([])

  const [modalVisible, setModalVisible] = useState(false)
  const [visible, setVisible] = useState(false)
  const [selectedItem, setSelectedItem] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const token = localStorage.getItem('token')
  const [loading, setLoading] = useState(true)
  const [skip, setSkip] = useState(0)
  const [hasMore, setHasMore] = useState(true)

  const limit = 10
  useEffect(() => {
    fetchData()
  }, [skip])

  const fetchData = () => {
    axios
      .post(
        `${import.meta.env.REACT_APP_API_URL}/patients/enquiry/list`,
        { search_string: '', case_status: 'progress', limit: limit, skip: skip },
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
      .catch((error) => {
        toast.error('Something Went Wrong, try Again')
        setLoading(false)
      })
  }
  const handleDelete = (id) => {
    setTableData(tableData.filter((item) => item.enquiry_id !== id))
    toast.success('Enquiry deleted Successfully')
  }

  const navigate = useNavigate()
  const handleZoom = (item) => {
    setSelectedItem(item)
    setModalVisible(true)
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
            <CCardHeader>Cases </CCardHeader>
            <CCardBody>
              {loading ? (
                <Loader />
              ) : (
                <CTable align="middle" className="mb-0 border" hover responsive>
                  <CTableHead className="text-nowrap">
                    <CTableRow>
                      <CTableHeaderCell className="bg-body-tertiary">SI.No</CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Case ID
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Patient Name
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Operator Name
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Status
                      </CTableHeaderCell>
                      {/* <CTableHeaderCell className="bg-body-tertiary text-center">
                      Edit
                    </CTableHeaderCell> */}
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        View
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
                              <div>{item?.case_id || item?.enquiry_id || '-'}</div>
                            </CTableDataCell>
                            <CTableDataCell className="text-center">
                              <div>{item.patient_name}</div>
                            </CTableDataCell>
                            <CTableDataCell className="text-center">
                              <div>{item.operator_name}</div>
                            </CTableDataCell>
                            <CTableDataCell className="text-center">
                              <div>{item.status}</div>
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
                      </>
                    ) : (
                      <span style={{ textAlign: 'center' }}>Data Not Found</span>
                    )}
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

      {selectedItem && (
        <CModal visible={modalVisible} onClose={() => setModalVisible(false)}>
          <CModalHeader onClose={() => setModalVisible(false)}>
            <CModalTitle>User Details</CModalTitle>
          </CModalHeader>
          <CModalBody>
            <p>
              <strong>Case_id:</strong> {selectedItem.enquiry_id}
            </p>
            <p>
              <strong>Patient Name:</strong> {selectedItem.patient_name}
            </p>
            <p>
              <strong>Operator Name:</strong> {selectedItem.operator_name}
            </p>
            <p>
              <strong>DoctorName:</strong> {selectedItem.doctor_name}
            </p>
            <p>
              <strong>Status:</strong> {selectedItem.status}
            </p>
            <p>
              <strong>Drugs:</strong>

              <ul>
                {selectedItem.drugs.map((drug, index) => (
                  <li key={drug._id || index}>
                    <strong>Name:</strong> {drug.product_name},
                    <strong>Select Time:</strong>
                    {/* If select_time is an array, join it; otherwise display as is */}
                    {Array.isArray(drug.select_time) && drug.select_time.length > 0
                      ? drug.select_time.join(', ') // Display selected times as comma-separated
                      : drug.select_time || 'Not specified'} {/* Fallback to 'Not specified' if empty */}
                  </li>
                ))}
              </ul>
            </p>

            <p>
              <strong>Symptoms:</strong>
            </p>
            <ul>
              {Object.entries(selectedItem.symptoms).map(([key, value]) => {
                if (!value || (Array.isArray(value) && value.length === 0)) {
                  // Skip rendering if the value is empty or undefined
                  return null
                }
                if (typeof value === 'object' && !Array.isArray(value)) {
                  // Handle nested objects
                  const nestedItems = Object.entries(value).filter(
                    ([, subValue]) => Array.isArray(subValue) && subValue.length > 0,
                  )
                  if (nestedItems.length === 0) return null // Skip empty nested objects
                  return (
                    <li key={key}>
                      <strong>{key}:</strong>
                      <ul>
                        {nestedItems.map(([subKey, subValue]) => (
                          <li key={subKey}>
                            <strong>{subKey}:</strong> {subValue.join(', ')}
                          </li>
                        ))}
                      </ul>
                    </li>
                  )
                }
                return (
                  <li key={key}>
                    <strong>{key}:</strong> {Array.isArray(value) ? value.join(', ') : value}
                  </li>
                )
              })}
            </ul>
          </CModalBody>
        </CModal>
      )}
    </>
  )
}

export default CompletedCases
// const fetchData = () => {
//   const month = selectedMonthYear ? selectedMonthYear.getMonth() + 1 : ''; // January is 0, hence +1
//   const year = selectedMonthYear ? selectedMonthYear.getFullYear() : '';

//   axios
//     .post(
//       `${import.meta.env.REACT_APP_API_URL}/transaction/list`,
//       { limit: limit, skip: skip, year: year, month: month }, // Pass the year and month
//       {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       }
//     )
//     .then((res) => {
//       const userDataFromApi = res.data.data;

//       const filteredData = userDataFromApi.filter((item) => {
//         const doctorMatch = item.doctor_name.toLowerCase().includes(searchTerm.toLowerCase());
//         const operatorMatch = item.operator_name.toLowerCase().includes(searchTerm.toLowerCase());

//         // Filter by selected month and year
//         const createdDate = new Date(item.createdAt);
//         const createdMonth = createdDate.getMonth() + 1; // getMonth() is 0-indexed
//         const createdYear = createdDate.getFullYear();

//         const monthMatch = month ? createdMonth === parseInt(month) : true;
//         const yearMatch = year ? createdYear === parseInt(year) : true;

//         return (doctorMatch || operatorMatch) && monthMatch && yearMatch;
//       });

//       setTableData(filteredData);
//       setLoading(false);
//       setHasMore(filteredData.length === limit);
//     })
//     .catch((err) => {
//       console.log(err);
//       setLoading(false);
//       toast.error('Something Went Wrong, try Again');
//     });
// };
// import React, { useState, useEffect } from 'react'
// import axios from 'axios'
// import {
//   CAvatar,
//   CButton,
//   CCard,
//   CCardBody,
//   CCardHeader,
//   CCol,
//   CRow,
//   CTable,
//   CTableBody,
//   CTableDataCell,
//   CTableHead,
//   CTableHeaderCell,
//   CTableRow,
//   CModal,
//   CModalBody,
//   CPaginationItem,
//   CPagination,
//   CModalHeader,
//   CModalFooter,
//   CFormSelect,
//   CModalTitle,
// } from '@coreui/react'
// import CIcon from '@coreui/icons-react'
// import {
//   cibCcAmex,
//   cibCcApplePay,
//   cibCcMastercard,
//   cibCcPaypal,
//   cibCcStripe,
//   cibCcVisa,
//   cifBr,
//   cifEs,
//   cifFr,
//   cifIn,
//   cibEyeem,
//   cifPl,
//   cifUs,
//   cilPeople,
//   cilPen,
//   cilTrash,
//   cilZoom,
// } from '@coreui/icons'

// import { useNavigate } from 'react-router-dom'
// import { toast, ToastContainer } from 'react-toastify'
// import { CFormInput } from '@coreui/react'
// import Loader from '../../../components/Loader/Loader'
// const Patient = () => {
//   const [tableData, setTableData] = useState([])
//   const [equiryId, setEquiryId] = useState()
//   const [modalVisible, setModalVisible] = useState(false)
//   const [visible, setVisible] = useState(false)
//   const [selectedItem, setSelectedItem] = useState(null)
//   const [currentPage, setCurrentPage] = useState(1)
//   const token = localStorage.getItem('token')
//   const [Drugz, setDrugz] = useState([])
//   const [loading, setLoading] = useState(true)
//   const [skip, setSkip] = useState(0)
//   const [hasMore, setHasMore] = useState(true)
//   // Add state for managing courierAddress input visibility and value
//   const [showCourierInput, setShowCourierInput] = useState(false)
//   const [courierAddress, setCourierAddress] = useState('')
//   const [courierAddresses, setCourierAddresses] = useState({});

//   const limit = 10
//   useEffect(() => {
//     fetchData()
//   }, [skip])

//   const fetchData = () => {
//     axios
//       .post(
//         `${import.meta.env.REACT_APP_API_URL}/patients/enquiry/list`,
//         { case_status: 'progress', limit: limit, skip: skip },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         },
//       )
//       .then((res) => {
//         const responseData = res.data
//         const userDataFromApi = responseData.data
//         setTableData(userDataFromApi)
//         setLoading(false)

//         if (userDataFromApi.length < limit) {
//           setHasMore(false)
//         } else {
//           setHasMore(true)
//         }
//       })
//       .catch((error) => {
//         setLoading(false)
//       })
//   }
//   const viewDrugs = (e) => {
//     setVisible(true)
//     setDrugz(e.drugs)
//     setEquiryId(e.enquiry_id)
//   }

//   const handleNext = () => {
//     setSkip((prevSkip) => prevSkip + 1)
//   }

//   const handlePrevious = () => {
//     setSkip((prevSkip) => Math.max(prevSkip - 1, 0))
//   }

//   const handleDispatchClick = () => {
//     setShowCourierInput(true) // Show input when "Dispatch" is clicked
//   }



//   // const handleSubmit = async () => {
//   //   try {
//   //     // Send the POST request with the courier address
//   //     await axios.post(
//   //       `${import.meta.env.REACT_APP_API_URL}/patients/enquiry/distribute`,
//   //       { enquiry_id: equiryId, courier_address: courierAddress }, // Ensure this matches your backend's expected field
//   //       {
//   //         headers: {
//   //           Authorization: `Bearer ${token}`,
//   //         },
//   //       }
//   //     );

//   //     // Update the state with the new courier address for the specific enquiry
//   //     setCourierAddresses((prevAddresses) => ({
//   //       ...prevAddresses,
//   //       [equiryId]: courierAddress, // Update the address for the specific patient
//   //     }));

//   //     setVisible(false);
//   //     setShowCourierInput(false);
//   //     setCourierAddress(''); // Clear the input field
//   //     toast.success('Drugs Distributed Successfully');
//   //     fetchData(); // Refresh data after successful submission
//   //   } catch (error) {
//   //     toast.error('Something Went Wrong');
//   //   }
//   // };
//   const handleSubmit = async () => {
//     if (!courierAddress.trim()) {
//       toast.error('Courier address cannot be empty.');
//       return;
//     }

//     try {
//       // Assuming you're working with a specific drug and want to save its courier_address
//       const updatedDrug = {
//         enquiry_id: equiryId,  // This is your enquiry_id
//         courier_address: courierAddress,
//       };

//       // Make the POST request to your API
//       const response = await axios.post(
//         `${import.meta.env.REACT_APP_API_URL}/patients/enquiry/distribute`,
//         updatedDrug,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       // Update the local state with the new courier address
//       setCourierAddresses((prevAddresses) => ({
//         ...prevAddresses,
//         [equiryId]: courierAddress, // Update the address for the specific enquiry
//       }));

//       // Close modal and reset input
//       setVisible(false);
//       setShowCourierInput(false);
//       setCourierAddress('');
//       toast.success('Drugs Distributed Successfully');
//       fetchData(); // Refresh data after successful submission
//     } catch (error) {
//       toast.error('Something Went Wrong: ' + error.message);
//     }
//   };



//   const handleDelete = (id) => {
//     setTableData(tableData.filter((item) => item.enquiry_id !== id))
//     toast.success('Enquiry deleted Successfully')
//   }

//   const navigate = useNavigate()
//   const handleZoom = (item) => {
//     setSelectedItem(item)
//     setModalVisible(true)
//   }

//   const handlePageChange = (page) => {
//     setCurrentPage(page)
//   }

//   const [statuses, setStatuses] = useState(
//     tableData.reduce((acc, item) => {
//       acc[item.enquiry_id] = item.status // Initialize with existing status
//       return acc
//     }, {}),
//   )

//   // Handle status change for a specific item
//   // const handleStatusChange = (id, newStatus) => {
//   //   setStatuses((prevStatuses) => ({
//   //     ...prevStatuses,
//   //     [id]: newStatus, // Update status for the specific item
//   //   }))

//   //   try {
//   //     axios
//   //       .post(
//   //         `${import.meta.env.REACT_APP_API_URL}/patients/enquiry/pharmacy_status`,
//   //         { enquiry_id: id },
//   //         {
//   //           headers: {
//   //             Authorization: `Bearer ${token}`,
//   //           },
//   //         },
//   //       )
//   //       .then(() => {
//   //         toast.success('Pharama Status Updated Successfully')
//   //         fetchData()
//   //       })
//   //   } catch (error) {
//   //     toast.error('Something Went Wrong')
//   //     console.error('Error:', error)
//   //   }
//   // }

//   const handleStatusChange = (enquiryId, newStatus) => {
//     setStatuses((prevStatuses) => ({
//       ...prevStatuses,
//       [enquiryId]: newStatus,
//     }))

//     if (newStatus === 'progress') {
//       triggerPendingApiCall(enquiryId)
//     }
//   }

//   const triggerPendingApiCall = async (enquiryId) => {
//     try {
//       axios
//         .post(
//           `${import.meta.env.REACT_APP_API_URL}/patients/enquiry/pharmacy_status`,
//           { enquiry_id: enquiryId },
//           {
//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           },
//         )
//         .then(() => {
//           toast.success('Pharama Status Updated Successfully')
//           fetchData()
//         })
//     } catch (error) {
//       toast.error('Something Went Wrong')
//     }
//   }

//   const getStatusStyle = (status) => {
//     switch (status) {
//       // case 'Pending':
//       //   return { backgroundColor: 'red', color: 'white' }
//       case 'progress':
//         return { backgroundColor: '#25a0ed', color: 'white' }
//       // case 'Completed':
//       //   return { backgroundColor: '#21a621e0', color: 'white' }
//       default:
//         return {} // Default style if no match
//     }
//   }
//   return (
//     <>
//       <ToastContainer />
//       <CRow>
//         <CCol xs>
//           <CCard className="mb-4">
//             <CCardHeader>Cases </CCardHeader>
//             <CCardBody>
//               {loading ? (
//                 <Loader />
//               ) : (
//                 <CTable align="middle" className="mb-0 border" hover responsive>
//                   <CTableHead className="text-nowrap">
//                     <CTableRow>
//                       <CTableHeaderCell className="bg-body-tertiary">SI.No</CTableHeaderCell>
//                       <CTableHeaderCell className="bg-body-tertiary text-center">
//                         Case ID
//                       </CTableHeaderCell>
//                       <CTableHeaderCell className="bg-body-tertiary text-center">
//                         Patient Name
//                       </CTableHeaderCell>
//                       <CTableHeaderCell className="bg-body-tertiary text-center">
//                         Operator Name
//                       </CTableHeaderCell>
//                       <CTableHeaderCell className="bg-body-tertiary text-center">
//                         CaseStatus
//                       </CTableHeaderCell>
//                       <CTableHeaderCell className="bg-body-tertiary text-center">
//                         Drugs
//                       </CTableHeaderCell>
//                       <CTableHeaderCell className="bg-body-tertiary text-center">
//                         status
//                       </CTableHeaderCell>
//                       <CTableHeaderCell className="bg-body-tertiary text-center">
//                         Actions
//                       </CTableHeaderCell>
//                     </CTableRow>
//                   </CTableHead>
//                   <CTableBody>
//                     {tableData.map((item, index) => (
//                       <CTableRow key={index}>
//                         <CTableDataCell className="text-center">
//                           <div>{index + 1}</div>
//                         </CTableDataCell>
//                         <CTableDataCell className="text-center">
//                           <div>{item.enquiry_id}</div>
//                         </CTableDataCell>
//                         <CTableDataCell>
//                           <div>{item.patient_name}</div>
//                         </CTableDataCell>
//                         <CTableDataCell className="text-center">
//                           <div>{item.operator_name}</div>
//                         </CTableDataCell>
//                         <CTableDataCell className="text-center">
//                           <div>{item.status}</div>
//                         </CTableDataCell>
//                         {/* <CTableDataCell className="text-center">
//                         <div>{item.user.mobile}</div>
//                       </CTableDataCell>  */}
//                         <CTableDataCell className="text-center">
//                           <CButton
//                             color="primary"
//                             onClick={() => {
//                               viewDrugs(item)
//                             }}
//                           >
//                             view
//                           </CButton>
//                         </CTableDataCell>
//                         <CTableDataCell className="text-center">
//                           <CFormSelect
//                             value={item.pharmacy_status} // Display the current pharmacy status
//                             style={getStatusStyle(item.pharmacy_status)} // Apply styles based on pharmacy status
//                             onChange={(e) => handleStatusChange(item.enquiry_id, e.target.value)} // Handle status change
//                           >
//                             <option value="initiated">Pending</option>
//                             <option value="progress">In Progress</option>
//                             <option value="Delivered">Delivered</option>
//                           </CFormSelect>
//                         </CTableDataCell>

//                         <CTableDataCell className="text-center">
//                           {/* <CIcon icon={cilPen} className="me-2" style={{ cursor: 'pointer' }} /> */}
//                           {/* <CIcon
//                             icon={cilTrash}
//                             className="me-2"
//                             style={{ cursor: 'pointer' }}
//                             onClick={() => handleDelete(item.enquiry_id)}
//                           /> */}
//                           <CIcon
//                             icon={cilZoom}
//                             style={{ cursor: 'pointer' }}
//                             onClick={() => handleZoom(item)}
//                           />
//                         </CTableDataCell>
//                       </CTableRow>
//                     ))}
//                   </CTableBody>
//                 </CTable>
//               )}
//             </CCardBody>
//           </CCard>
//           <div style={{ display: 'flex', justifyContent: 'space-between' }}>
//             <CButton color="primary" onClick={handlePrevious} disabled={skip === 0}>
//               Previous
//             </CButton>
//             <CButton color="primary" onClick={handleNext} disabled={!hasMore}>
//               Next
//             </CButton>
//           </div>
//         </CCol>
//       </CRow>

//       {selectedItem && (
//         <CModal visible={modalVisible} onClose={() => setModalVisible(false)}>
//           <CModalHeader onClose={() => setModalVisible(false)}>
//             <CModalTitle>User Details</CModalTitle>
//           </CModalHeader>
//           <CModalBody>
//             <p>
//               <strong>Case_id:</strong> {selectedItem.enquiry_id}
//             </p>
//             <p>
//               <strong>Email:</strong> {selectedItem.operator_id}
//             </p>
//             <p>
//               <strong>PH.No:</strong> {selectedItem.patient_id}
//             </p>
//             <p>
//               <strong>Status:</strong> {selectedItem.status}
//             </p>
//             <p>
//               <p>
//                 <strong>Courier Address:</strong> {courierAddresses[equiryId] || 'N/A'}
//               </p>
//             </p>
//           </CModalBody>
//         </CModal>
//       )}

//       <CModal visible={visible} onClose={() => setVisible(false)}>
//         <CModalHeader onClose={() => setVisible(false)}>
//           <CModalTitle>Drugs Details</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           {Drugz.map((item, index) => (
//             <div key={index}>
//               <p>
//                 <strong>Product Id:</strong> {item.product_id}
//               </p>
//               <p>
//                 <strong>Product Name:</strong> {item.product_name}
//               </p>
//               <p>
//                 <strong>Selected Time:</strong> {item.select_time}
//               </p>
//               <hr /> {/* Optional: Add a line break between items */}
//             </div>
//           ))}
//           <CRow>
//             <CCol md={7} sm={12}>
//               {showCourierInput ? (
//                 <>
//                   <CFormInput
//                     placeholder="Enter Courier Address"
//                     value={courierAddress}
//                     onChange={(e) => setCourierAddress(e.target.value)}
//                   />
//                   <CButton color="primary" className="float-end my-3" onClick={handleSubmit}>
//                     Submit
//                   </CButton>
//                 </>
//               ) : (
//                 <CButton color="primary" className="float-end my-3" onClick={handleDispatchClick}>
//                   Dispatch
//                 </CButton>
//               )}
//             </CCol>
//           </CRow>
//         </CModalBody>
//       </CModal>

//     </>
//   )
// }

// export default Patient