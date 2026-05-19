import React, { useState, useEffect } from 'react'

import {
  CModal,
  CModalBody,
  CModalHeader,
  CModalTitle,
  CButton,
  CForm,
  CFormLabel,
  CFormInput,
  CFormSelect,
  CRow,
  CCol,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
} from '@coreui/react'
import '../../../scss/Admin/operator/addoperator.scss'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { redirectDocument, useLocation, useNavigate } from 'react-router-dom'
import axios from 'axios'
import moment from 'moment'
import { load } from '@cashfreepayments/cashfree-js';






const MultiStepForm = ({ visible, onClose, onAdd, data }) => {




  useEffect(() => {
    const existingScript = document.querySelector("script[src='https://sdk.cashfree.com/js/v3/cashfree.js']");
    if (existingScript) return;
  
    const script = document.createElement("script");
    script.src = "https://sdk.cashfree.com/js/v3/cashfree.js"; // ✅ v3 SDK
    script.async = true;
    script.onload = () => {
      console.log("✅ Cashfree SDK v3 Loaded");
      toast.success("Cashfree SDK Loaded");
    };
    script.onerror = () => {
      toast.error("❌ Failed to load Cashfree SDK");
    };
    document.body.appendChild(script);
  }, []);
  


  const token = localStorage.getItem('token')
  const location = useLocation()
  const [step, setStep] = useState(1)
  const [patientId, setpatientId] = useState([])
  const [userId, setuserId] = useState('')
  const [enquiryId, setenquiryId] = useState([])
  const [modalVisible, setModalVisible] = useState(false)
  const [PerimumData, setPerimumData] = useState([])
  const [check, setcheck] = useState(false)
  const [mobile, setMobile] = useState('')
  const [payment, setpayment] = useState('')
  const [error, setError] = useState('')
  const [Id, setId] = useState('')
  const [checkPatient, setcheckPatient] = useState(false)
  const [patientdetails, setpatientdetails] = useState([])
  const [sessionId, setSessionId] = useState('');
  const [orderId, setOrderId] = useState('');

console.log(PerimumData)



  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    age: '',
    gender: '',
    dob: '',
    address: '',
    allergies: '',
    city: '',
    disease: '',
    paymentAmount: '',
    paymentMode: '',
    disease_id: '',
    report_Patient: '',

  })

  let cashfree;

  let insitialzeSDK = async function () {

    cashfree = await load({
      mode: "sandbox",
    })
  }

  insitialzeSDK()

  const navigate = useNavigate()
  const handleNext = () => setStep(step + 1)
  const handlePrev = () => setStep(step - 1)
  const handleChange = (e) => {
    const { name, value } = e.target
    if (name === 'age') {
      const age = parseInt(value, 10)
      if (age < 1 || age > 100) {
        return alert('enter 1 to 100 between the value')
      }
    }

    setFormData({ ...formData, [e.target.name]: e.target.value })
  }
  const allDisease = [
    'FOR ALLERGIC RHINITIS',
    'LEUCORRHEA',
    'MIGRAINE',
    'PILES OR FISTULA OR FISSURES',
  ]
  const toggleModal = () => setModalVisible(!visible)
  useEffect(() => {
    PremiumData()
  }, [])
  // useEffect(() => {
  //   if (location.state && location.state.user) {
  //     setFormData({
  //       name: location.state.user.name || '',
  //       email: location.state.user.email || '',
  //       phone: location.state.user.phone || '',
  //       age: moment().diff(moment(location.state.user.dob), 'years') || '',
  //       address: location.state.user.address || '',
  //       disease: location.state.user.allergies || '',
  //       city: location.state.user.city || '',
  //       gender: location.state.user.gender || '',

  //     })
  //     setcheck(true)
  //     setId(location.state.user.patient_id)
  //   }
  // }, [location.state])
  const handleChange1 = (e) => {
    if (/^\d*$/.test(mobile)) {
      // Allow only digits in mobile number
      if (mobile.length >= 10) {
        setError(''); // Clear error if valid

        axios
          .post(
            `${import.meta.env.REACT_APP_API_URL}/patients/list`,
            { search_string: mobile },
            {
              headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
              },
            }
          )
          .then((res) => {
            const responseData = res.data;
            const patientDataFromApi = responseData.data;

            if (patientDataFromApi.length > 0) {
              setFormData({
                name: patientDataFromApi[0].name || '',
                email: patientDataFromApi[0].email || '',
                phone: patientDataFromApi[0].phone || '',
                age: moment().diff(moment(patientDataFromApi[0].dob), 'years') || '',
                gender: patientDataFromApi[0].gender || '',
                address: patientDataFromApi[0].address || '',
                disease: patientDataFromApi[0].allergies || '',
                city: patientDataFromApi[0].city || '',
              });
              setpatientdetails(patientDataFromApi);
              toggleModal();
              toast.success('Patient already exists');
              setcheck(false);
            } else {
              toast.success('Creating new user');
              setcheck(true);
            }
          })
          .catch((error) => {
            const errorMessage = error.response?.data?.message || 'Something went wrong. Please try again.';
            toast.error(errorMessage);
          });
      } else {
        setError('Enter a minimum of 10 digits'); // Set error for short input
      }
    } else {
      setError('Please enter only digits'); // Set error for non-numeric input
    }
  };
  const PremiumData = () => {
    return axios
      .post(
        `${import.meta.env.REACT_APP_API_URL}/disease/list`,

        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      )
      .then((res) => {
        const responseData = res.data
        const Data = responseData.data
        setPerimumData(Data)
        return true
      })
  }

  const handleback = () => {
    setcheck(true)
    navigate(-1)
  }

  const handleInputChange = (e) => {
    const value = e.target.value
    if (/^\d*$/.test(value)) {
      // Allow only digits
      setMobile(value)
      if (value.length >= 10) {
        setError('') // Clear error if valid
      }
    }
  }
  // const handleSubmit = async (event) => {
  //   event.preventDefault()

  //   const newData = {
  //     name: formData.name,
  //     email: formData.email,
  //     phone: mobile, // Assuming phone is stored in formData
  //     dob: moment().subtract(formData.age, 'years').format('YYYY-MM-DD'),
  //     gender: formData.gender,
  //     // dob: formData.dob,
  //     address: formData.address,
  //     allergies: formData.disease,
  //     city: formData.city,
  //     report_Patient: formData.report_Patient,
  //   }
  //   if (checkPatient == false) {
  //     const response = await axios.post(
  //       `${import.meta.env.REACT_APP_API_URL}/patients/create`,
  //       newData,
  //       {
  //         headers: {
  //           Authorization: `Bearer ${token}`,
  //         },
  //       },
  //     )
  //     setpatientId(response.data.data)
  //     toast.success('Patient Created Successfully')
  //     handleNext()
  //     onAdd(formData)
  //   } else {
  //     // setuserId(patientdetails[0].patient_id)
  //     setcheckPatient(false)
  //     handleNext()
  //   }
  // }
  const handleSubmit = async (event) => {
    event.preventDefault();

    // Rename FormData object to avoid conflict
    const data = new FormData();
    data.append('name', formData.name);
    data.append('email', formData.email);
    data.append('phone', mobile);
    data.append('dob', moment().subtract(formData.age, 'years').format('YYYY-MM-DD'));
    data.append('gender', formData.gender);
    data.append('address', formData.address);
    data.append('allergies', formData.disease);
    data.append('city', formData.city);

    // Append report_Patient only if a file is selected
    if (formData.report_Patient) {
      data.append('report_Patient', formData.report_Patient);
    }

    if (checkPatient == false) {
      const response = await axios.post(
        `${import.meta.env.REACT_APP_API_URL}/patients/create`,
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data',
          },
        }
      );
      setpatientId(response.data.data);
      toast.success('Patient Created Successfully');
      handleNext();
      onAdd(formData);
    } else {
      setuserId(patientdetails[0].patient_id)
      setcheckPatient(false)
      handleNext()
    }
  };

  const handleUpdate = async (event) => {
    event.preventDefault();

    const data = new FormData();
    data.append('patient_id', Id);
    data.append('name', formData.name);
    data.append('email', formData.email);
    data.append('dob', moment().subtract(formData.age, 'years').format('YYYY-MM-DD'));
    data.append('gender', formData.gender);
    data.append('address', formData.address);
    data.append('allergies', formData.disease);
    data.append('city', formData.city);


    try {
      await axios.post(
        `${import.meta.env.REACT_APP_API_URL}/patients/update`,
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data',
          },
        }
      );
      toast.success('Updated Successfully');
      navigate(-1);
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Something went wrong. Please try again.';
      toast.error(errorMessage);
    }
  };



  // const handleUpdate = async (event) => {
  //   event.preventDefault()

  //   const updatedData = {
  //     patient_id: Id,
  //     name: formData.name,
  //     email: formData.email,
  //     // phone: mobile, // Assuming phone is stored in formData
  //     dob: moment().subtract(formData.age, 'years').format('YYYY-MM-DD'),
  //     gender: formData.gender,
  //     address: formData.address,
  //     allergies: formData.disease,
  //     city: formData.city,

  //   }

  //   // try {
  //   return axios
  //     .post(`${import.meta.env.REACT_APP_API_URL}/patients/update`, updatedData, {
  //       headers: {
  //         Authorization: `Bearer ${token}`,
  //       },
  //     })
  //     .then(() => {
  //       toast.success('Updated Successfully')
  //       navigate(-1)
  //       // handleNext()
  //     })
  //     .catch((error) => {
  //       if (error.response && error.response.data && error.response.data.message) {
  //         toast.error(error.response.data.message)
  //       } else {
  //         toast.error('Something went wrong. Please try again.')
  //       }
  //     })
  // }


  const handleSubmit1 = () => {
    const Id = patientId?.patient_id || patientdetails[0].patient_id
    try {
      const newData = {
        patient_id: Id,
        disease_id: formData.disease_id,
      }
      axios
        .post(`${import.meta.env.REACT_APP_API_URL}/patients/enquiry/create`, newData, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then((res) => {
          setenquiryId(res.data.data)
          toast.success('enquiry Created Successfully')
          handleNext()
        })
    } catch (e) {
      toast.error('somthing Went Wrong')
    }
  }

  const handleSubmit2 = (event) => {
    event.preventDefault()
    try {
      const newData = {
        enquiry_id: enquiryId.enquiry_id,
        payment_type: payment,
      }
      axios
        .post(`${import.meta.env.REACT_APP_API_URL}/transaction/create`, newData, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then(() => {
          toast.success('Added Successfully')
          navigate('/operator/patient')
        })
    } catch (e) {
      toast.error('somthing Went Wrong')
    }
  }

  
  
  
  const getSessionId = async (event) => {
    event.preventDefault();
    try {
      const newData = {
        enquiry_id: enquiryId.enquiry_id,
      };

      const response = await axios.post(
       
        `${import.meta.env.REACT_APP_API_URL}/transaction/paymentonline`,

        newData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Log the entire data object
      console.log('Full Data Object:', response.data.data);

      // Destructure payment_session_id and order_id from the data object
      const { payment_session_id, order_id } = response.data.data;
console.log(payment_session_id, order_id);

      // Check if payment_session_id exists
      if (!payment_session_id) {
        console.error('payment_session_id is not present in the response data');
        toast.error('Session ID not found in response');
        return;
      }

      setSessionId(payment_session_id);  // Store session ID in state
      setOrderId(order_id);              // Store order ID in state
      toast.success('Session ID and Order ID received successfully');

      console.log('Session ID:', payment_session_id);
      return payment_session_id;
    } catch (error) {
      toast.error('Something went wrong');
      console.error('Error getting session ID:', error);
      throw error;
    }
  };




  // // Function to initiate checkout with Cashfree
  const handleSubmit3 = async (event) => {
    event.preventDefault(); // Prevent default form submission behavior

    try {
      // Ensure the SDK is initialized
      // const cashfree = await initializeSDK();

      // Fetch the payment session ID directly
      const sessionId = await getSessionId(event);
      console.log("rgcghh5h5h3h5he", sessionId);
      let checkoutOptions = {
        paymentSessionId: sessionId,
        redirectTarget: "_modal",
      }

      cashfree.checkout(checkoutOptions).then((res) => {
        console.log("payment initialized")


      })
    } catch (error) {
      toast.error('Something went wrong');
      console.error('Error in handleSubmit3:', error);
    }
  };



 


  const [isLoading, setIsLoading] = useState(false);

  const fetchSessionId = async () => {
    try {
      const newData = {
        enquiry_id: enquiryId.enquiry_id,
      };
  
      const response = await axios.post(
        `${import.meta.env.REACT_APP_API_URL}/transaction/paymentonline`,
        newData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
  
      console.log("🔐 Raw Session ID:", response.data.data);

  
      const { payment_session_id, order_id } = response.data.data;
      if (!payment_session_id) {
        toast.error('Session ID not found in response');
        return null;
      }

      setSessionId(payment_session_id);
      setOrderId(order_id);
      localStorage.setItem("order_id", order_id)

      toast.success('Session ID and Order ID received successfully');
  
      return payment_session_id;
    } catch (error) {
      toast.error('Something went wrong while fetching session ID');
      console.error('Error getting session ID:', error);
      return null;
    }
  };
  
  // const handlePayNow = async () => {
  //   setIsLoading(true);
  
  //   try {
  //     const sessionId = await fetchSessionId();
  //     if (!sessionId) return;
  
  //     console.log("✅ Using Session ID:", sessionId);
  
  //     // ✅ Check for v3 SDK
  //     if (typeof window.Cashfree !== "function") {
  //       toast.error("Cashfree SDK not loaded");
  //       return;
  //     }
  
  //     const cashfree = window.Cashfree({ mode: "production" }); // or "sandbox"
  //     await cashfree.checkout({
  //       paymentSessionId: sessionId,
  //       redirectTarget: "_modal", // or "_self" or any iframe target
  //     });
  
  //   } catch (error) {
  //     console.error("💥 Error initializing payment:", error);
  //     toast.error("Something went wrong while starting payment");
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };
  
  const handlePayNow = async () => {
    setIsLoading(true);
  
    try {
      const sessionId = await fetchSessionId();
      if (!sessionId) return;
  
      console.log("✅ Using Session ID:", sessionId);
  
      if (typeof window.Cashfree !== "function") {
        toast.error("Cashfree SDK not loaded");
        console.error("🚫 Cashfree SDK not available");
        return;
      }
  
      const cashfree = window.Cashfree({ mode: "production" }); // Use 'sandbox' for local testing
  
      // ✅ Directly start checkout - no .on() in v3
      await cashfree.checkout({
        paymentSessionId: sessionId,
        redirectTarget: "_modal",
      });
  
      // ❗ At this point, you do NOT get status immediately.
      // You'll have to either:
      // (1) Poll the status via order ID using your `/verifpayment` API after some delay
      // OR
      // (2) Let the backend webhook update the billing status
  
      try {
        let orderid = localStorage.getItem("order_id");
        console.log(orderid,"dasdfasdf")
        const payload = {
          order_id: orderid, // or just `order_id,` if variable name matches
          enquiry_id: enquiryId.enquiry_id,
        };
        const res = await axios.post(
          `${import.meta.env.REACT_APP_API_URL}/transaction/verifpayment`,
               payload,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        console.log("✅ Verified payment:", res.data);
        if (res.data.status === true) {
                  toast.success("Payment successful");
                  navigate("/operator/payment-success");
                }
                 else {
                  toast.error("Payment verification failed");
                }
      } catch (err) {
        console.error("❌ Error verifying payment:", err);
      }



    } catch (error) {
      console.error("💥 Error initializing payment:", error);
      toast.error("Something went wrong while starting payment");
    } finally {
      setIsLoading(false);
    }
  };



  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <CForm>
            <CRow style={{ marginTop: '50px' }}>
              <CCol md={6}>
                <CFormLabel htmlFor="input1">Name</CFormLabel>
                <CFormInput
                  type="text"
                  id="input1"
                  name="name"
                  value={formData.name || ''}
                  onChange={handleChange}
                />
              </CCol>
              <CCol md={6}>
                <CFormLabel htmlFor="input2">Email</CFormLabel>
                <CFormInput
                  type="text"
                  id="input2"
                  name="email"
                  value={formData.email || ''}
                  onChange={handleChange}
                />
              </CCol>
            </CRow>
            <CRow style={{ marginTop: '50px' }}>
              {/* <CCol md={6}>
                <CFormLabel htmlFor="input3">Date of Birth</CFormLabel>
                <CFormInput
                  type="date"
                  id="input4"
                  name="dob"
                  value={formData.dob || ''}
                  onChange={handleChange}
                />
              </CCol> */}
              {/* {checkPatient == false ? ( */}
              <CCol md={6}>
                <CFormLabel htmlFor="input3">Age</CFormLabel>
                <CFormInput
                  type="number"
                  id="input3"
                  name="age"
                  value={formData.age || ''}
                  min="1"
                  max="100"
                  onChange={handleChange}
                />
              </CCol>
              {/* // ) : null} */}
              <CCol md={6}>
                <CFormLabel htmlFor="input3">Address</CFormLabel>
                <CFormInput
                  type="text"
                  id="input6"
                  name="address"
                  value={formData.address || ''}
                  onChange={handleChange}
                />
              </CCol>
            </CRow>

            <CRow style={{ marginTop: '50px' }}>
              <CCol md={6}>
                <CFormLabel htmlFor="input3">Disease</CFormLabel>
                <CFormSelect
                  id="input5"
                  name="disease"
                  value={formData.disease || ''}
                  onChange={handleChange}
                >
                  <option value="">Select a disease</option>
                  {allDisease.map((disease, index) => (
                    <option key={index} value={disease}>
                      {disease}
                    </option>
                  ))}
                  {/* Add more options as needed */}
                </CFormSelect>
              </CCol>
              <CCol md={6}>
                <CFormLabel htmlFor="input3">City</CFormLabel>
                <CFormInput
                  type="text"
                  id="input7"
                  name="city"
                  value={formData.city || ''}
                  onChange={handleChange}
                />
              </CCol>
            </CRow>

            <CRow style={{ marginTop: '50px' }}>
              <CCol md={6}>
                <CFormLabel htmlFor="file">Add Reports</CFormLabel>
                <CFormInput
                  type="file"
                  id="report_Patient"
                  name="report_Patient"
                  onChange={(e) => setFormData({ ...formData, report_Patient: e.target.files[0] })}
                />
              </CCol>
            </CRow>



            <CRow style={{ marginTop: '50px' }}>
              <CCol md={1} className="mt-5 mr-2">
                <CFormLabel htmlFor="input3">Gender</CFormLabel>
              </CCol>
              <CCol md={2} className="mt-5 mr-2">
                <input
                  type="radio"
                  id="input8"
                  name="gender"
                  value="male"
                  checked={formData.gender === 'male'}
                  onChange={handleChange}
                />
                Male
              </CCol>

              <CCol md={2} className="mt-5 mr-2">
                <input
                  type="radio"
                  id="input8"
                  name="gender"
                  value="female"
                  checked={formData.gender === 'female'}
                  onChange={handleChange}
                />
                Female
              </CCol>
              <CCol md={1} className="mt-5 mr-2">
                <input
                  type="radio"
                  id="input8"
                  name="gender"
                  value="other"
                  checked={formData.gender === 'other'}
                  onChange={handleChange}
                />
                Other
              </CCol>
            </CRow>

            <div className="mt-3" style={{ display: 'flex', justifyContent: 'space-between' }}>
              <CButton color="secondary" onClick={handleback}>
                Previous
              </CButton>
              <CButton
                color="primary"
                onClick={location.state && location.state.user ? handleUpdate : handleSubmit}
              >
                {location.state && location.state.user ? 'Update' : 'next'}
              </CButton>
            </div>
          </CForm>
        )
      case 2:
        return (
          <div>
            <h5>Payment Gateway</h5>
            <CTable align="middle" className="mb-0 border" hover responsive>
              <CTableHead className="text-nowrap">
                <CTableRow>
                  <CTableHeaderCell className="bg-body-tertiary">Select</CTableHeaderCell>
                  <CTableHeaderCell className="bg-body-tertiary">S. No.</CTableHeaderCell>
                  <CTableHeaderCell className="bg-body-tertiary">Package Name</CTableHeaderCell>
                  <CTableHeaderCell className="bg-body-tertiary">Package Details</CTableHeaderCell>
                  <CTableHeaderCell className="bg-body-tertiary"> Package Price</CTableHeaderCell>
                </CTableRow>
              </CTableHead>
              <CTableBody>
                {/* {PerimumData.filter((_, index) => index !== 0).map((e, index) => (
                  <CTableRow key={e._id}>
                    <CTableDataCell className="text-center">
                      <input
                        type="radio"
                        id={`input${index}`}
                        name="payment"
                        value={e.amount}
                        checked={formData.disease_id === e.disease_id}
                        onChange={() => {
                          setFormData({
                            ...formData,
                            payment: e.amount,
                            disease_id: e.disease_id,
                          });
                        }}
                      />
                    </CTableDataCell>
                    <CTableDataCell className="text-center">{index + 1}.</CTableDataCell>
                    <CTableDataCell>{e?.disease_name}</CTableDataCell>
                    <CTableDataCell>{e?.description}</CTableDataCell>
                    <CTableDataCell>₹{e?.amount}</CTableDataCell>
                  </CTableRow>
                ))} */}
                {PerimumData.map((e, index) => (
  <CTableRow key={e._id}>
    <CTableDataCell className="text-center">
      <input
        type="radio"
        id={`input${index}`}
        name="payment"
        value={e.amount}
        checked={formData.disease_id === e.disease_id}
        onChange={() => {
          setFormData({
            ...formData,
            payment: e.amount,
            disease_id: e.disease_id,
          });
        }}
      />
    </CTableDataCell>
    <CTableDataCell className="text-center">{index + 1}.</CTableDataCell>
    <CTableDataCell>{e?.disease_name}</CTableDataCell>
    <CTableDataCell>{e?.description}</CTableDataCell>
    <CTableDataCell>₹{e?.amount}</CTableDataCell>
  </CTableRow>
))}

              </CTableBody>

            </CTable>

            <div className="mt-3" style={{ display: 'flex', justifyContent: 'space-between' }}>
              <CButton color="secondary" onClick={handlePrev}>
                Previous
              </CButton>
              <CButton color="primary" onClick={handleSubmit1}>
                Next
              </CButton>
            </div>
          </div>
        )
       
      case 3:
        return (
          <div>
            <h5>Preview Details</h5>
            <p>Name: {formData.name}</p>
            <p>Email: {formData.email}</p>
            <p>Contact: {mobile}</p>
            {/* {checkPatient == true ?  */}
            <p>Age: {formData.age}</p>
            {/* // : null} */}
            <p>Gender: {formData.gender}</p>
            {/* <p>DOB: {formData.dob}</p> */}
            <p>Address: {formData.address}</p>
            <p>Allergies: {formData.disease}</p>
            <p>City: {formData.city}</p>
            <hr />
            <CRow>
              <CCol md={12} className="mt-5 mr-2">
                <CFormLabel htmlFor="input3">
                  <b>PAYMENT MODE</b>
                </CFormLabel>
                <p>Total Amount: ₹{formData.payment}</p>
              </CCol>
              {/* <CCol md={3} className="mt-5 mr-2">
                <input
                  type="radio"
                  id="input8"
                  name="paymentMode"
                  value="cash"
                  checked={payment == 'cash' ? true : false}
                  onClick={() => {
                    setpayment('cash')
                  }}
                />
                CASH
              </CCol> */}

              {/* <CCol md={3} className="mt-5 mr-2">
                <input
                  type="radio"
                  id="input8"
                  name="paymentMode"
                  value="online"
                  checked={payment == 'online' ? true : false}
                  onClick={() => {
                    setpayment('online')
                  }}
                />
                ONLINE
              </CCol> */}

{/* 
              <CCol md={3} className="mt-5 mr-2">
                <CButton color="secondary" onClick={handleSubmit3}>
                  ONLINE
                </CButton>
              </CCol> */}

            </CRow>
            <div className="mt-3" style={{ display: 'flex', justifyContent: 'space-between' }}>
              <CButton color="secondary" onClick={handlePrev}>
                Previous
              </CButton>
              <CButton
                color="primary"
                // onClick={handleSubmit2}
                        onClick={handlePayNow}
                // disabled={payment !== 'cash' && payment !== 'online'}
              >
                Pay Now
              </CButton>

              {/* onClick={() => {
                navigate("/operator/patient")
              }} */}
            </div>
          </div>
        )

      default:
        return null
    }
  }

  const renderStepBar = () => {
    return (
      <div className="step-bar">
        {[1, 2, 3].map((s) => (
          <div key={s} className={`step ${step === s ? 'active' : ''}`}>
            {s}
          </div>
        ))}
      </div>
    )
  }

  return (
    <>
      <ToastContainer />
      {/* <h1>HII</h1>
    <CModal visible={true} onClose={onClose}>
      <CModalHeader onClose={onClose}>
        <CModalTitle>Step {step}</CModalTitle>
      </CModalHeader>
      <CModalBody> */}

      {check == true ? (
        <>
          {renderStepBar()}
          {renderStepContent()}
        </>
      ) : (
        <CRow style={{ marginTop: '50px' }}>
          <CCol md={4}>
            <CFormLabel htmlFor="input3">Phone Number</CFormLabel>
            <CFormInput
              type="text"
              id="input3"
              name="phone"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              maxLength={15} // Optionally set a maximum length for the input
            />
            {error && <p style={{ color: 'red' }}>{error}</p>} {/* Display error message */}
          </CCol>

          <CCol md={4} className="ms-4 mt-4">
            <CFormLabel htmlFor="input3"></CFormLabel>
            <CButton color="primary" onClick={handleChange1}>
              Submit
            </CButton>
          </CCol>
        </CRow>
      )}

      <CModal visible={modalVisible} onClose={() => setModalVisible(false)}>
        <CModalHeader onClose={() => setModalVisible(false)}>
          <CModalTitle>User Details</CModalTitle>
        </CModalHeader>
        <CModalBody>
          {patientdetails && patientdetails.length > 0 && (
            <>
              <p>
                <strong>Patient Id:</strong> {patientdetails[0].patient_id}
              </p>
              <p>
                <strong>Name:</strong> {patientdetails[0].name}
              </p>
              <p>
                <strong>Email:</strong> {patientdetails[0].email}
              </p>
              <p>
                <strong>Phone No:</strong> {patientdetails[0].phone}
              </p>

              <p>
                <strong>Gender:</strong> {patientdetails[0].gender}
              </p>
              <p>
                <strong>DOB:</strong> {new Date(patientdetails[0].dob).toLocaleDateString()}
              </p>
              <p>
                <strong>Address:</strong> {patientdetails[0].address}
              </p>
              {/* <p>
                <strong>Allergies:</strong> {patientdetails[0].allergies}
              </p> */}
              <p>
                <strong>City:</strong> {patientdetails[0].city}
              </p>
            </>
          )}
          <CButton
            color="primary"
            onClick={(e) => {
              setcheck(true)
              setModalVisible(false)
              setcheckPatient(true)
            }}
          >
            Submit
          </CButton>
        </CModalBody>
      </CModal>
    </>
  )
}

export default MultiStepForm














// import React, { useState, useEffect } from 'react'
// import {
//   CModal,
//   CModalBody,
//   CModalHeader,
//   CModalTitle,
//   CButton,
//   CForm,
//   CFormLabel,
//   CFormInput,
//   CFormSelect,
//   CRow,
//   CCol,
//   CTable,
//   CTableBody,
//   CTableDataCell,
//   CTableHead,
//   CTableHeaderCell,
//   CTableRow,
// } from '@coreui/react'
// import '../../../scss/Admin/operator/addoperator.scss'
// import { ToastContainer, toast } from 'react-toastify'
// import 'react-toastify/dist/ReactToastify.css'
// import { useNavigate } from 'react-router-dom'
// import axios from 'axios'

// const MultiStepForm = ({ visible, onClose }) => {
//   const token = localStorage.getItem('token')
//   const [step, setStep] = useState(1)
//   // const [patientData, setPatientData] = useState([])
//   const [patientId, setpatientId] = useState([])
//   const [userId, setuserId] = useState('')
//   console.log('patientId :>> ', patientId)
//   const [enquiryId, setenquiryId] = useState([])
//   const [modalVisible, setModalVisible] = useState(false)
//   const [PerimumData, setPerimumData] = useState([])
//   const [check, setcheck] = useState(false)
//   const [mobile, setMobile] = useState('')
//   const [payment, setpayment] = useState('')
//   const [error, setError] = useState('')
//   const [checkPatient, setcheckPatient] = useState(false)
//   const [patientdetails, setpatientdetails] = useState([])
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     phone: '',
//     age: '',
//     gender: '',
//     dob: '',
//     address: '',
//     allergies: '',
//     city: '',
//     disease: '',
//     payment: '',
//     paymentMode: '',
//   })

//   const navigate = useNavigate()
//   const handleNext = () => setStep(step + 1)
//   const handlePrev = () => setStep(step - 1)
//   const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })
//   const allDisease = ['FOR_ALLERGIC_RHINITIS', 'LEUCORRHEA', 'MIGRAINE']
//   const toggleModal = () => setModalVisible(!visible)
//   console.log(formData);
  
//   const handleChange1 = (e) => {
//     if (/^\d*$/.test(mobile)) {
//       // Allow only digits

//       if (mobile.length >= 10) {
//         setError('') // Clear error if valid

//         try {
//           axios

//             .post(
//               `${import.meta.env.REACT_APP_API_URL}/patients/list`,
//               { search_string: mobile },
//               {
//                 headers: {
//                   Authorization: `Bearer ${token}`,
//                 },
//               },
//             )
//             .then((res) => {
//               const responseData = res.data
//               const patientDataFromApi = responseData.data
//               console.log('patientDataFromApi :>> ', patientDataFromApi)
//               // const Data = userDataFromApi.filter((e) => e.role === 'operator')
//               if (patientDataFromApi.length > 0) {
//                 setFormData({
//                   name: patientDataFromApi[0].name || '',
//                   email: patientDataFromApi[0].email || '',
//                   phone: patientDataFromApi[0].phone || '',
//                   age: patientDataFromApi[0].age || '',
//                   gender: patientDataFromApi[0].gender || '',
//                   dob: patientDataFromApi[0].dob
//                     ? new Date(patientDataFromApi[0].dob).toISOString().split('T')[0]
//                     : '', // Format date
//                   address: patientDataFromApi[0].address || '',
//                   disease: patientDataFromApi[0].allergies || '',
//                   city: patientDataFromApi[0].city || '',
//                 })
//                 setpatientdetails(patientDataFromApi)
//                 toggleModal()

//                 toast.success('patient already exit')
//                 setcheck(false)
//               } else {
//                 toast.success('create new user')
//                 setcheck(true)
//               }
//             })
//         } catch (error) {
//           console.log('Something Went Wrong', error.message)
//           toast.error(error)
//         }
//       } else {
//         setError('Enter Minimun 10 dgit Number') // Clear error if valid
//       }
//     }
//   }
//   useEffect(() => {
//     PremiumData()
//   }, [])

//   const PremiumData = () => {
//     axios
//       .post(
//         `${import.meta.env.REACT_APP_API_URL}/disease/list`,
//         { search_string: '' },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         },
//       )
//       .then((res) => {
//         const responseData = res.data
//         const Data = responseData.data
//         setPerimumData(Data)
//       })
//   }

//   const handleback = () => {
//     setcheck(true)
//     navigate(-1)
//   }

//   const handleInputChange = (e) => {
//     const value = e.target.value
//     if (/^\d*$/.test(value)) {
//       // Allow only digits
//       setMobile(value)
//       if (value.length >= 10) {
//         setError('') // Clear error if valid
//       }
//     }
//   }
//   const handleSubmit = async (event) => {
//     event.preventDefault()

//     const newData = {
//       name: formData.name,
//       email: formData.email,
//       phone: mobile, // Assuming phone is stored in formData
//       age: formData.age,
//       gender: formData.gender,
//       dob: formData.dob,
//       address: formData.address,
//       allergies: formData.disease,
//       city: formData.city,
//     }

//     try {
//       if (checkPatient == false) {
//         const response = await axios.post(
//           `${import.meta.env.REACT_APP_API_URL}/patients/create`,
//           newData,
//           {
//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           },
//         )

//         setpatientId(response.data.data)
//         toast.success('Patient Created Successfully')
//         handleNext()
//       } else {
//         setuserId(patientdetails[0].patient_id)
//         handleNext()
//         setcheckPatient(false)
//       }
//     } catch (error) {
//       if (error.response) {
//         const errorMessage = error.response.data.message || 'Something went wrong'
//         toast.error(errorMessage)
//       } else {
//         toast.error('Network error or server not responding')
//         console.error('Network error or no response from server')
//       }
//     }
//   }

// console.log(userId);

//   // const handleSubmit1 = (event) => {
//   //   event.preventDefault()
//   //   const Id = patientId?.patient_id ? patientId.patient_id : userId
//   //   console.log('Id :>> ', Id)
//   //   try {
//   //     const newData = {
//   //       patient_id: Id,
//   //       disease_id: '1jHPJSz',
//   //     }
//   //     axios
//   //       .post(`${import.meta.env.REACT_APP_API_URL}/patients/enquiry/create`, newData, {
//   //         headers: {
//   //           Authorization: `Bearer ${token}`,
//   //         },
//   //       })
//   //       .then((res) => {
//   //         setenquiryId(res.data.data)
//   //         toast.success('enquiry Created Successfully')
//   //         handleNext()
//   //       })
//   //   } catch (e) {
//   //     alert('error')
//   //     console.log('e.response.data.message :>> ', e.response.data.message)
//   //     toast.error('somthing Went Wrong')
//   //   }
//   // }
//   const handleSubmit1 = (event) => {
//     event.preventDefault();
  
//     const Id = patientId?.patient_id ? patientId.patient_id : userId;

//     if (!Id) {
//       toast.error('Patient ID is missing');
//       return;
//     }
  
//     const newData = {
//       patient_id: Id,
//       disease_id: '1jHPJSz',
//     };
  
//     axios
//       .post(`${import.meta.env.REACT_APP_API_URL}/patients/enquiry/create`, newData, {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       })
//       .then((res) => {
//         setenquiryId(res.data.data);
//         toast.success('Enquiry Created Successfully');
//         handleNext();
//       })
//       .catch((e) => {
//         console.log('Error creating enquiry:', e.response?.data?.message || e.message);
//         toast.error('Something went wrong');
//       });
//   };
  
//   const handleSubmit2 = (event) => {
//     event.preventDefault()
//     try {
//       const newData = {
//         enquiry_id: enquiryId.enquiry_id,
//         payment_type: payment,
//       }
//       axios
//         .post(`${import.meta.env.REACT_APP_API_URL}/transaction/create`, newData, {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         })
//         .then(() => {
//           toast.success('Added Successfully')
//           // handleNext()
//           navigate('/operator/patient')
//         })
//     } catch (e) {
//       alert('error')
//       toast.error('somthing Went Wrong')
//     }
//   }

//   const renderStepContent = () => {
//     switch (step) {
//       case 1:
//         return (
//           <CForm>
//             <CRow style={{ marginTop: '50px' }}>
//               <CCol md={6}>
//                 <CFormLabel htmlFor="input1">Name</CFormLabel>
//                 <CFormInput
//                   type="text"
//                   id="input1"
//                   name="name"
//                   value={formData.name}
//                   onChange={handleChange}
//                 />
//               </CCol>
//               <CCol md={6}>
//                 <CFormLabel htmlFor="input2">Email</CFormLabel>
//                 <CFormInput
//                   type="text"
//                   id="input2"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                 />
//               </CCol>
//             </CRow>
//             <CRow style={{ marginTop: '50px' }}>
//               {/* <CCol md={6}>
//                 <CFormLabel htmlFor="input3">PhoneNumber</CFormLabel>
//                 <CFormInput
//                   type="text"
//                   id="input3"
//                   name="phone"
//                   value={formData.phone}
//                   onChange={handleChange}
//                 />
//               </CCol> */}
//               <CCol md={6}>
//                 <CFormLabel htmlFor="input3">Date of Birth</CFormLabel>
//                 <CFormInput
//                   type="date"
//                   id="input4"
//                   name="dob"
//                   value={formData.dob}
//                   onChange={handleChange}
//                 />
//               </CCol>
//               <CCol md={6}>
//                 <CFormLabel htmlFor="input3">Address</CFormLabel>
//                 <CFormInput
//                   type="text"
//                   id="input6"
//                   name="address"
//                   value={formData.address}
//                   onChange={handleChange}
//                 />
//               </CCol>
//             </CRow>

//             <CRow style={{ marginTop: '50px' }}>
//               <CCol md={6}>
//                 <CFormLabel htmlFor="input3">Disease</CFormLabel>
//                 <CFormSelect
//                   id="input5"
//                   name="disease"
//                   value={formData.disease}
//                   onChange={handleChange}
//                 >
//                   <option value="">Select a disease</option>
//                   {allDisease.map((disease, index) => (
//                     <option key={index} value={disease}>
//                       {disease}
//                     </option>
//                   ))}
//                   {/* Add more options as needed */}
//                 </CFormSelect>
//               </CCol>
//               <CCol md={6}>
//                 <CFormLabel htmlFor="input3">City</CFormLabel>
//                 <CFormInput
//                   type="text"
//                   id="input7"
//                   name="city"
//                   value={formData.city}
//                   onChange={handleChange}
//                 />
//               </CCol>
//             </CRow>

//             <CRow style={{ marginTop: '50px' }}>
//               <CCol md={1} className="mt-5 mr-2">
//                 <CFormLabel htmlFor="input3">Gender</CFormLabel>
//               </CCol>
//               <CCol md={1} className="mt-5 mr-2">
//                 <input
//                   type="radio"
//                   id="input8"
//                   name="gender"
//                   value="male"
//                   checked={formData.gender === 'male'}
//                   onChange={handleChange}
//                 />
//                 Male
//               </CCol>

//               <CCol md={1} className="mt-5 mr-2">
//                 <input
//                   type="radio"
//                   id="input8"
//                   name="gender"
//                   value="female"
//                   checked={formData.gender === 'female'}
//                   onChange={handleChange}
//                 />
//                 Female
//               </CCol>
//               <CCol md={1} className="mt-5 mr-2">
//                 <input
//                   type="radio"
//                   id="input8"
//                   name="gender"
//                   value="other"
//                   checked={formData.gender === 'other'}
//                   onChange={handleChange}
//                 />
//                 Other
//               </CCol>
//             </CRow>

//             <div className="mt-3" style={{ display: 'flex', justifyContent: 'space-between' }}>
//               <CButton color="secondary" onClick={handleback}>
//                 Previous
//               </CButton>
//               <CButton color="primary" onClick={handleSubmit}>
//                 Next
//               </CButton>
//             </div>
//           </CForm>
//         )
//       case 2:
//         return (
          // <div>
          //   <h5>Payment Gateway</h5>
          //   <CTable align="middle" className="mb-0 border" hover responsive>
          //     <CTableHead className="text-nowrap">
          //       <CTableRow>
          //         <CTableHeaderCell className="bg-body-tertiary">Select</CTableHeaderCell>
          //         <CTableHeaderCell className="bg-body-tertiary">S. No.</CTableHeaderCell>
          //         <CTableHeaderCell className="bg-body-tertiary">Package Name</CTableHeaderCell>
          //         <CTableHeaderCell className="bg-body-tertiary">Package Details</CTableHeaderCell>
          //         <CTableHeaderCell className="bg-body-tertiary"> Package Price</CTableHeaderCell>
          //       </CTableRow>
          //     </CTableHead>
          //     <CTableBody>
          //       <CTableRow>
          //         <CTableDataCell className="text-center">
          //           <input
          //             type="radio"
          //             id="input9"
          //             name="payment"
          //             value="₹999 /-"
          //             checked={formData.payment === '₹999 /-'}
          //             onChange={handleChange}
          //           />
          //         </CTableDataCell>
          //         <CTableDataCell className="text-center">1.</CTableDataCell>
          //         <CTableDataCell>Basic Package</CTableDataCell>
          //         <CTableDataCell>
          //           {' '}
          //           You will get 30 minutes of consultation with Doctor and Medical Prescription as
          //           well.
          //         </CTableDataCell>
          //         <CTableDataCell>₹999 /-</CTableDataCell>
          //       </CTableRow>
          //       <CTableRow>
          //         <CTableDataCell className="text-center">
          //           <input
          //             type="radio"
          //             id="input9"
          //             name="payment"
          //             value="₹1299/-"
          //             checked={formData.payment === '₹1299/-'}
          //             onChange={handleChange}
          //           />
          //         </CTableDataCell>
          //         <CTableDataCell className="text-center">2.</CTableDataCell>
          //         <CTableDataCell>Silver Package</CTableDataCell>
          //         <CTableDataCell>
          //           You will get 50 minutes of consultation with Doctor and Medical Prescription as
          //           well.
          //         </CTableDataCell>
          //         <CTableDataCell>₹1299/-</CTableDataCell>
          //       </CTableRow>
          //       <CTableRow>
          //         <CTableDataCell className="text-center">
          //           <input
          //             type="radio"
          //             id="input9"
          //             name="payment"
          //             value="₹1499/-"
          //             checked={formData.payment === '₹1499/-'}
          //             onChange={handleChange}
          //           />
          //         </CTableDataCell>
          //         <CTableDataCell className="text-center">3.</CTableDataCell>
          //         <CTableDataCell> Gold Package</CTableDataCell>
          //         <CTableDataCell>
          //           You will get 50 minutes of consultation with Doctor including Medicines.
          //         </CTableDataCell>
          //         <CTableDataCell>₹1499/-</CTableDataCell>
          //       </CTableRow>
          //       <CTableRow>
          //         <CTableDataCell className="text-center">
          //           <input
          //             type="radio"
          //             id="input9"
          //             name="payment"
          //             value="₹1899/-"
          //             checked={formData.payment === '₹1899/-'}
          //             onChange={handleChange}
          //           />
          //         </CTableDataCell>
          //         <CTableDataCell className="text-center">4.</CTableDataCell>
          //         <CTableDataCell>Premium package</CTableDataCell>
          //         <CTableDataCell>
          //           You will get 60 minutes of consultation with Doctor including Medicines and a
          //           free appointment for next time.
          //         </CTableDataCell>
          //         <CTableDataCell>₹1899/-</CTableDataCell>
          //       </CTableRow>
          //     </CTableBody>
          //   </CTable>

          //   {/* <CButton
          //     color="primary"
          //     onClick={() => setFormData({ ...formData, payment: 'Razorpay' })}
          //     className="mt-5"
          //   >
          //     Pay with Razorpay
          //   </CButton> */}

          //   <div className="mt-3" style={{ display: 'flex', justifyContent: 'space-between' }}>
          //     <CButton color="secondary" onClick={handlePrev}>
          //       Previous
          //     </CButton>
          //     <CButton color="primary" onClick={handleSubmit1}>
          //       Next
          //     </CButton>
          //   </div>
          // </div>
//         )
//       case 3:
//         return (
//           <div>
//             <h5>PReview Details</h5>
//             <p>Name: {formData.name}</p>
//             <p>Email: {formData.email}</p>
//             <p>Contact: {formData.phone}</p>
//             <p>Age: {formData.age}</p>
//             <p>Gender: {formData.gender}</p>
//             <p>DOB: {formData.dob}</p>
//             <p>Address: {formData.address}</p>
//             <p>Allergies: {formData.allergies}</p>
//             <p>City: {formData.city}</p>
//             <hr />
//             <CRow>
//               <CCol md={12} className="mt-5 mr-2">
//                 <CFormLabel htmlFor="input3">PAYMENT MODE</CFormLabel>
//               </CCol>
//               <CCol md={6} className="mt-5 mr-2">
//                 <input
//                   type="radio"
//                   id="input8"
//                   name="paymentMode"
//                   value="cash"
//                   checked={payment == 'cash' ? true : false}
//                   onClick={() => {
//                     setpayment('cash')
//                   }}
//                 />
//                 CASH
//               </CCol>

//               <CCol md={6} className="mt-5 mr-2">
//                 <input
//                   type="radio"
//                   id="input8"
//                   name="paymentMode"
//                   value="online"
//                   checked={payment == 'online' ? true : false}
//                   onClick={() => {
//                     setpayment('online')
//                   }}
//                 />
//                 ONLINE
//               </CCol>
//             </CRow>
//             <div className="mt-3" style={{ display: 'flex', justifyContent: 'space-between' }}>
//               <CButton color="secondary" onClick={handlePrev}>
//                 Previous
//               </CButton>
//               <CButton color="primary" onClick={handleSubmit2} disable={payment ? false : true}>
//                 Pay Now
//               </CButton>

//               {/* onClick={() => {
//                 navigate("/operator/patient")
//               }} */}
//             </div>
//           </div>
//         )

//       default:
//         return null
//     }
//   }

//   const renderStepBar = () => {
//     return (
//       <div className="step-bar">
//         {[1, 2, 3].map((s) => (
//           <div key={s} className={`step ${step === s ? 'active' : ''}`}>
//             {s}
//           </div>
//         ))}
//       </div>
//     )
//   }

//   return (
//     <>
//       <ToastContainer />
//       {/* <h1>HII</h1>
//     <CModal visible={true} onClose={onClose}>
//       <CModalHeader onClose={onClose}>
//         <CModalTitle>Step {step}</CModalTitle>
//       </CModalHeader>
//       <CModalBody> */}


//       {check == true ? (
//         <>
//           {renderStepBar()}
//           {renderStepContent()}
//         </>
//       ) : (
//         <CRow style={{ marginTop: '50px' }}>
//           <CCol md={4}>
//             <CFormLabel htmlFor="input3">Phone Number</CFormLabel>
//             <CFormInput
//               type="text"
//               id="input3"
//               name="phone"
//               value={mobile}
//               onChange={(e) => setMobile(e.target.value)}
//               maxLength={15} // Optionally set a maximum length for the input
//             />
//             {error && <p style={{ color: 'red' }}>{error}</p>} {/* Display error message */}
//           </CCol>

//           <CCol md={4} className="ms-4 mt-4">
//             <CFormLabel htmlFor="input3"></CFormLabel>
//             <CButton color="primary" onClick={handleChange1}>
//               Submit
//             </CButton>
//           </CCol>
//         </CRow>
//       )}

//       <CModal visible={modalVisible} onClose={() => setModalVisible(false)}>
//         <CModalHeader onClose={() => setModalVisible(false)}>
//           <CModalTitle>User Details</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           {patientdetails && patientdetails.length > 0 && (
//             <>
//               <p>
//                 <strong>Patient Id:</strong> {patientdetails[0].patient_id}
//               </p>
//               <p>
//                 <strong>Name:</strong> {patientdetails[0].name}
//               </p>
//               <p>
//                 <strong>Email:</strong> {patientdetails[0].email}
//               </p>
//               <p>
//                 <strong>Phone No:</strong> {patientdetails[0].phone}
//               </p>
//               <p>
//                 <strong>Activity:</strong> {patientdetails[0].status}
//               </p>
//               <p>
//                 <strong>Gender:</strong> {patientdetails[0].gender}
//               </p>
//               <p>
//                 <strong>DOB:</strong> {new Date(patientdetails[0].dob).toLocaleDateString()}
//               </p>
//               <p>
//                 <strong>Address:</strong> {patientdetails[0].address}
//               </p>
//               <p>
//                 <strong>Allergies:</strong> {patientdetails[0].allergies}
//               </p>
//               <p>
//                 <strong>City:</strong> {patientdetails[0].city}
//               </p>
//             </>
//           )}
//           <CButton
//             color="primary"
//             onClick={(e) => {
//               setcheck(true)
//               setModalVisible(false)
//               setcheckPatient(true)
//             }}
//           >
//             Submit
//           </CButton>
//         </CModalBody>
//       </CModal>
//     </>
//   )
// }

// export default MultiStepForm
