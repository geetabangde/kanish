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
  CFormSelect,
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
  cibEyeem,
  cifPl,
  cifUs,
  cilPeople,
  cilPen,
  cilTrash,
  cilZoom,
} from '@coreui/icons'

import { useNavigate } from 'react-router-dom'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { CFormInput } from '@coreui/react'
import Loader from '../../../components/Loader/Loader'
const Patient = () => {
  const [tableData, setTableData] = useState([])
  const [equiryId, setEquiryId] = useState()
  const [modalVisible, setModalVisible] = useState(false)
  const [visible, setVisible] = useState(false)
  const [selectedItem, setSelectedItem] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const token = localStorage.getItem('token')
  const [Drugz, setDrugz] = useState([])
  const [loading, setLoading] = useState(true)
  const [skip, setSkip] = useState(0)
  const [hasMore, setHasMore] = useState(true)
  // Add state for managing courierAddress input visibility and value
  const [showCourierInput, setShowCourierInput] = useState(false)
  const [courierAddress, setCourierAddress] = useState('')
  const [courierAddresses, setCourierAddresses] = useState({});

  const [statuses, setStatuses] = useState({});
  console.log(setCourierAddress);

  const limit = 10
  useEffect(() => {
    fetchData()
  }, [skip])

console.log(tableData);



  const fetchData = () => {
    axios
      .post(
        `${import.meta.env.REACT_APP_API_URL}/patients/enquiry/list`,
        { case_status: 'progress', limit: limit, skip: skip },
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
        setLoading(false)
      })
  }


  const handleNext = () => {
    setSkip((prevSkip) => prevSkip + 1)
  }

  const handlePrevious = () => {
    setSkip((prevSkip) => Math.max(prevSkip - 1, 0))
  }

  const handleDispatchClick = () => {
    setShowCourierInput(true) // Show input when "Dispatch" is clicked
  }

  const viewDrugs = (e) => {
    setVisible(true);
    setDrugz(e.drugs);
    setEquiryId(e.enquiry_id);
    setSelectedItem(e); // Ensure you're setting the selected item to access patient_id
  };


  // const handleSubmit = async () => {
  //   if (!selectedItem) return; // Ensure selectedItem is defined

  //   const updatedData = {
  //     patient_id: selectedItem.patient_id, // Use patient_id from selectedItem
  //     courier_address: courierAddress,

  //   };


  //   try {
  //     await axios.post(
  //       `${import.meta.env.REACT_APP_API_URL}/patients/update`,
  //       updatedData,
  //       {
  //         headers: {
  //           Authorization: `Bearer ${token}`,
  //         },
  //       }
  //     );

  //     // Clear and close after successful submission
  //     setCourierAddresses((prevAddresses) => ({
  //       ...prevAddresses,
  //       [equiryId]: courierAddress,
  //     }));

  //     setVisible(false);
  //     setShowCourierInput(false);
  //     setCourierAddress('');
  //     toast.success('Drugs Distributed Successfully');
  //     fetchData(); // Refresh data after successful submission
  //   } catch (error) {
  //     toast.error('Something Went Wrong');
  //   }
  // };

  const handleSubmit = async () => {
    if (!selectedItem) return;

    const updatedData = {
      patient_id: selectedItem.patient_id,
      courier_address: courierAddress,
    };

    try {
      await axios.post(
        `${import.meta.env.REACT_APP_API_URL}/patients/update`,
        updatedData,
        { headers: { Authorization: `Bearer ${token}` } }
      );


      // Clear and close
      setCourierAddresses((prev) => ({
        ...prev,
        [selectedItem.enquiry_id]: courierAddress,
      }));

      setVisible(false);
      setShowCourierInput(false);
      setCourierAddress('');
      toast.success('Courier Number add Successfully');
      fetchData();
    } catch (error) {
      toast.error('Something Went Wrong');
    }
  };


  const handleDelete = (id) => {
    setTableData(tableData.filter((item) => item.enquiry_id !== id))
    toast.success('Enquiry deleted Successfully')
  }

  const navigate = useNavigate()

  const handleZoom = (item) => {
    setSelectedItem({
      enquiry_id: item.enquiry_id,
      patient_id: item.patient_id,
      patient_name: item.patient_name,
      patient_email: item.patient_email, // Assuming this exists in item
      patient_mobile: item.patient_mobile,
      patient_city: item.patient_city,
      patient_address: item.patient_address,
      courier_address: item.courier_address,


    });
    setModalVisible(true);
  }

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  useEffect(() => {
    // Load statuses from localStorage when the component mounts
    const savedStatuses = JSON.parse(localStorage.getItem('statuses'));
    if (savedStatuses) setStatuses(savedStatuses);
  }, []);

  useEffect(() => {
    // Save updated statuses to localStorage whenever they change
    localStorage.setItem('statuses', JSON.stringify(statuses));
  }, [statuses]);
  // const [statuses, setStatuses] = useState(
  //   tableData.reduce((acc, item) => {
  //     acc[item.enquiry_id] = item.status // Initialize with existing status
  //     return acc
  //   }, {}),
  // )

  // Handle status change for a specific item
  // const handleStatusChange = (id, newStatus) => {
  //   setStatuses((prevStatuses) => ({
  //     ...prevStatuses,
  //     [id]: newStatus, // Update status for the specific item
  //   }))

  //   try {
  //     axios
  //       .post(
  //         `${import.meta.env.REACT_APP_API_URL}/patients/enquiry/pharmacy_status`,
  //         { enquiry_id: id },
  //         {
  //           headers: {
  //             Authorization: `Bearer ${token}`,
  //           },
  //         },
  //       )
  //       .then(() => {
  //         toast.success('Pharama Status Updated Successfully')
  //         fetchData()
  //       })
  //   } catch (error) {
  //     toast.error('Something Went Wrong')
  //     console.error('Error:', error)
  //   }
  // }

  const handleStatusChange = (enquiryId, newStatus) => {
    // Update the status in the local state
    setStatuses((prevStatuses) => ({
      ...prevStatuses,
      [enquiryId]: newStatus, // Update status locally
    }));

    // Trigger the appropriate API call based on the status change
    if (newStatus === 'progress') {
      triggerPendingApiCall(enquiryId);
    }

    if (newStatus === 'completed') {
      triggerCompletedApiCall(enquiryId);
    }
  };

  const triggerPendingApiCall = async (enquiryId) => {
    try {
      axios
        .post(
          `${import.meta.env.REACT_APP_API_URL}/patients/enquiry/pharmacy_status`,
          { enquiry_id: enquiryId },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        )
        .then(() => {
          toast.success('Pharama Status Updated Successfully')
          fetchData()
        })
    } catch (error) {
      toast.error('Something Went Wrong')
    }
  }



  const triggerCompletedApiCall = async (enquiryId) => {
    try {
      await axios.post(
        `${import.meta.env.REACT_APP_API_URL}/patients/enquiry/pharmacy_status`,
        { enquiry_id: enquiryId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      toast.success('Pharama Status Updated Successfully');
      fetchData();  // Refresh data after update
    } catch (error) {
      toast.error('Something Went Wrong');
    }
  }
  // const getStatusStyle = (status) => {
  //   switch (status) {
  //     // case 'Pending':
  //     //   return { backgroundColor: 'red', color: 'white' }
  //     case 'progress':
  //       return { backgroundColor: '#25a0ed', color: 'white' }
  //     case 'Completed':
  //       return { backgroundColor: '#21a621e0', color: 'white' }
  //     default:
  //       return {} // Default style if no match
  //   }
  // }
  const getStatusStyle = (status) => {
    switch (status) {
      case 'progress':
        return { backgroundColor: '#25a0ed', color: 'white' };  // Blue for progress
      case 'completed':
        return { backgroundColor: '#21a621e0', color: 'white' };  // Green for completed
      case 'initiated': // If you want to handle a "pending" or "initiated" status
        return { backgroundColor: '#f0ad4e', color: 'white' };  // Yellow for initiated/pending
      default:
        return {};  // Default style if no match
    }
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
                          Date                       </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        Drugs
                      </CTableHeaderCell>
                      <CTableHeaderCell className="bg-body-tertiary text-center">
                        status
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
                          <div>{item.enquiry_id}</div>
                        </CTableDataCell>
                        <CTableDataCell>
                          <div>{item.patient_name}</div>
                        </CTableDataCell>
                        <CTableDataCell className="text-center">
                          <div>{item.operator_name}</div>
                        </CTableDataCell>
                        <CTableDataCell className="text-center">
                          <div>{new Date(item.updatedAt).toISOString().split("T")[0]}</div>
                        </CTableDataCell>
                        {/* <CTableDataCell className="text-center">
                        <div>{item.user.mobile}</div>
                      </CTableDataCell>  */}
                        <CTableDataCell className="text-center">
                          <CButton
                            color="primary"
                            onClick={() => {
                              viewDrugs(item)
                            }}
                          >
                            view
                          </CButton>
                        </CTableDataCell>
                        {/* <CTableDataCell className="text-center">
                          <CFormSelect
                            value={item.pharmacy_status} // Display the current pharmacy status
                            style={getStatusStyle(item.pharmacy_status)} // Apply styles based on pharmacy status
                            onChange={(e) => handleStatusChange(item.enquiry_id, e.target.value)} // Handle status change
                          >
                            <option value="initiated">Pending</option>
                            <option value="progress">In Progress</option>
                            <option value="completed">Completed</option>
                          </CFormSelect>
                        </CTableDataCell> */}
                        {/* <CTableDataCell className="text-center">
                          <CFormSelect
                            value={statuses[item.enquiry_id] || item.pharmacy_status}  // Use the updated status from `statuses`
                            style={getStatusStyle(statuses[item.enquiry_id] || item.pharmacy_status)} // Apply dynamic style based on updated status
                            onChange={(e) => handleStatusChange(item.enquiry_id, e.target.value)}  // Handle status change
                          >
                            <option value="initiated">Pending</option>
                            <option value="progress">In Progress</option>
                            <option value="completed">Completed</option>
                          </CFormSelect>
                        </CTableDataCell> */}

                        <CTableDataCell className="text-center" key={item.enquiry_id}>
                          <CFormSelect
                            value={statuses[item.enquiry_id] || item.pharmacy_status}  // Use the updated status from `statuses`
                            style={getStatusStyle(statuses[item.enquiry_id] || item.pharmacy_status)}  // Apply dynamic style based on updated status
                            onChange={(e) => handleStatusChange(item.enquiry_id, e.target.value)}  // Handle status change
                          >
                            <option value="initiated">Pending</option>
                            <option value="progress">In Progress</option>
                            <option value="completed">Completed</option> {/* Added the Completed option */}
                          </CFormSelect>
                        </CTableDataCell>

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
              <strong>Case ID:</strong> {selectedItem.enquiry_id}
            </p>
            {/* <p>
              <strong>Patient ID:</strong> {selectedItem.patient_id || 'N/A'}
            </p> */}
            <p>
              <strong>Patient Name:</strong> {selectedItem.patient_name}
            </p>
            <p>
              <strong>Email:</strong> {selectedItem.patient_email || 'N/A'}
            </p>
            <p>
              <strong>Phone Number:</strong> {selectedItem.patient_mobile || 'N/A'}
            </p>
            <p>
              <strong>patient city:</strong> {selectedItem.patient_city}
            </p>
            <p>
              <strong>patient address:</strong> {selectedItem.patient_address}
            </p>

            <p>
              <strong>Courier Number:</strong> {selectedItem.courier_address || 'N/A'}
            </p>
          </CModalBody>
        </CModal>
      )}

      <CModal visible={visible} onClose={() => setVisible(false)}>
        <CModalHeader onClose={() => setVisible(false)}>
          <CModalTitle>Drugs Details</CModalTitle>
        </CModalHeader>
        <CModalBody>
          {Drugz.map((item, index) => (
            <div key={index}>
              <p>
                <strong>Product Id:</strong> {item.product_id}
              </p>
              <p>
                <strong>Product Name:</strong> {item.product_name}
              </p>
              <p>
                <strong>Selected Time:</strong> {item.select_time}
              </p>
              <hr /> {/* Optional: Add a line break between items */}
            </div>
          ))}
          <CRow>
            <CCol md={7} sm={12}>
              {showCourierInput ? (
                <>
                  <CFormInput
                    placeholder="Enter Courier Number"
                    value={courierAddress}
                    onChange={(e) => setCourierAddress(e.target.value)}
                  />
                  <CButton color="primary" className="float-end my-3" onClick={handleSubmit}>
                    Submit
                  </CButton>
                </>
              ) : (
                <CButton color="primary" className="float-end my-3" onClick={handleDispatchClick}>
                  Dispatch
                </CButton>
              )}
            </CCol>
          </CRow>
        </CModalBody>
      </CModal>

    </>
  )
}

export default Patient