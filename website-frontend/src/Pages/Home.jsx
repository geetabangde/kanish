import React, { useEffect, useRef, useState } from 'react'
import AppointmentHeader from '../Component/AppointmentHeader'
import HomePage from '../Component/HomePage/HomePage'
import InstaReelSection from '../Component/InstaReelSection'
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
// import '../../../scss/Admin/operator/addoperator.scss'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { redirectDocument, useLocation, useNavigate } from 'react-router-dom'
import axios from 'axios'
import moment from 'moment'
import '../scss/Admin/operator/addoperator.scss'

const steps = [
  { number: 1, label: 'Details' },
  { number: 2, label: 'Treatment' },
  { number: 3, label: 'Payment' },
];


const ensureCashfreeSdk = () =>
  new Promise((resolve, reject) => {
    if (typeof window.Cashfree === "function") {
      resolve();
      return;
    }

    const existingScript = document.querySelector("script[src='https://sdk.cashfree.com/js/v3/cashfree.js']");
    if (existingScript) {
      existingScript.addEventListener("load", resolve, { once: true });
      existingScript.addEventListener("error", reject, { once: true });
      return;
    }

    const script = document.createElement("script");
    script.src = "https://sdk.cashfree.com/js/v3/cashfree.js";
    script.async = true;
    script.onload = resolve;
    script.onerror = reject;
    document.body.appendChild(script);
  });



const Home = () => {
  // return (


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

  console.log(PerimumData);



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

  // let cashfree;

  // let insitialzeSDK = async function () {

  //   cashfree = await load({
  //     mode: "sandbox",
  //   })
  // }

  // insitialzeSDK()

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
  const toggleModal = () => setModalVisible(!modalVisible);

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
      console.log(mobile);

      if (mobile.length >= 10) {
        setError(''); // Clear error if valid

        axios
          .post(
            `${import.meta.env.VITE_API_URL}/usersselfregister/list`,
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
            console.log(patientDataFromApi);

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





  const premiumData = () => {
    return axios
      .post(
        `${import.meta.env.VITE_API_URL}/usersDisease/list`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      )
      .then((res) => {
        const responseData = res.data;
        const Data = responseData.data;
        console.log("Data received:", Data);

        setPerimumData((prev) => {
          // prevent infinite re-renders due to repeated state updates
          if (JSON.stringify(prev) !== JSON.stringify(Data)) {
            console.log(" Setting new PerimumData");
            return Data;
          }
          console.log("Same data, skipping state update");
          return prev;
        });

        return true;
      })
      .catch((err) => {
        console.error("Error fetching premium data:", err.message);
      });
  };

  console.log("Component mounted");

  useEffect(() => {
    console.log("useEffect triggered");
    premiumData();
  }, []);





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
    data.append('phone', formData.phone);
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
        `${import.meta.env.VITE_API_URL}/usersselfregister/create`,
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
      // onAdd(formData);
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
        `${import.meta.env.VITE_API_URL}/usersselfregister/update`,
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
        .post(`${import.meta.env.VITE_API_URL}/usersselfregister/enquiry/create`, newData, {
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
        .post(`${import.meta.env.VITE_API_URL}/transaction/create`, newData, {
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




  //   const getSessionId = async (event) => {
  //     event.preventDefault();
  //     try {
  //       const newData = {
  //         enquiry_id: enquiryId.enquiry_id,
  //       };

  //       const response = await axios.post(

  //         `${import.meta.env.VITE_API_URL}/usersTransaction/userpaymentonline`,

  //         newData,
  //         {
  //           headers: {
  //             Authorization: `Bearer ${token}`,
  //           },
  //         }
  //       );

  //       // Log the entire data object
  //       console.log('Full Data Object:', response.data.data);

  //       // Destructure payment_session_id and order_id from the data object
  //       const { payment_session_id, order_id } = response.data.data;
  // console.log(payment_session_id, order_id);

  //       // Check if payment_session_id exists
  //       if (!payment_session_id) {
  //         console.error('payment_session_id is not present in the response data');
  //         toast.error('Session ID not found in response');
  //         return;
  //       }

  //       setSessionId(payment_session_id);  // Store session ID in state
  //       setOrderId(order_id);              // Store order ID in state
  //       toast.success('Session ID and Order ID received successfully');

  //       console.log('Session ID:', payment_session_id);
  //       return payment_session_id;
  //     } catch (error) {
  //       toast.error('Something went wrong');
  //       console.error('Error getting session ID:', error);
  //       throw error;
  //     }
  //   };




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
      console.log(newData);


      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/usersTransaction/userpaymentonline`,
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
      // toast.success('Session ID and Order ID received successfully');
      localStorage.setItem("order_id", order_id)

      return payment_session_id;
    } catch (error) {
      toast.error('Something went wrong while fetching session ID');
      console.error('Error getting session ID:', error);
      return null;
    }
  };





  const handlePayNow = async () => {
    setIsLoading(true);

    try {
      const sessionId = await fetchSessionId();
      if (!sessionId) return;

      console.log("Using Session ID:", sessionId);

      await ensureCashfreeSdk();

      if (typeof window.Cashfree !== "function") {
        toast.error("Cashfree SDK not loaded");
        console.error(" Cashfree SDK not available");
        return;
      }

      const cashfree = window.Cashfree({ mode: "production" }); // Use 'sandbox' for local testing

      // Directly start checkout - no .on() in v3
      await cashfree.checkout({
        paymentSessionId: sessionId,
        redirectTarget: "_modal",
      });

      // At this point, you do NOT get status immediately.
      // You'll have to either:
      // (1) Poll the status via order ID using your `/verifpayment` API after some delay
      // OR
      // (2) Let the backend webhook update the billing status

      try {
        let orderid = localStorage.getItem("order_id");
        console.log(orderid, "dasdfasdf")
        const payload = {
          order_id: orderid, // or just `order_id,` if variable name matches
          enquiry_id: enquiryId.enquiry_id,
        };
        const res = await axios.post(
          `${import.meta.env.VITE_API_URL}/usersTransaction/verifpayment`,
          payload,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        console.log(" Verified payment:", res.data);
        if (res.data.status === true) {
          toast.success("Payment successful");
          navigate("/payment-success");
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


  useEffect(() => {
    if (location.state?.scrollTo) {
      const target = document.getElementById(location.state.scrollTo);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth' });
        }, 100); // delay to ensure DOM is rendered
      }
    }
  }, [location]);



  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (

          <>
            <div class="container">
              <CForm className="p-4 shadow rounded bg-white mt-5">


                <CRow className="mb-3">
                  <CCol md={6} className="mb-3">
                    <CFormLabel htmlFor="input1">Name</CFormLabel>
                    <CFormInput
                      type="text"
                      id="input1"
                      name="name"
                      value={formData.name || ''}
                      onChange={handleChange}
                    />
                  </CCol>
                  <CCol md={6} className="mb-3">
                    <CFormLabel htmlFor="input2">Email</CFormLabel>
                    <CFormInput
                      type="email"
                      id="input2"
                      name="email"
                      value={formData.email || ''}
                      onChange={handleChange}
                    />
                  </CCol>
                </CRow>

                <CRow className="mb-3">
                  <CCol md={6} className="mb-3">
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
                  <CCol md={6} className="mb-3">
                    <CFormLabel htmlFor="input6">Address</CFormLabel>
                    <CFormInput
                      type="text"
                      id="input6"
                      name="address"
                      value={formData.address || ''}
                      onChange={handleChange}
                    />
                  </CCol>
                </CRow>

                <CRow className="mb-3">
                  {/* <CCol md={6} className="mb-3">
      <CFormLabel htmlFor="input5">Disease</CFormLabel>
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
      </CFormSelect>
    </CCol> */}
                  <CCol md={6} className="mb-3">
                    <CFormLabel htmlFor="input7">City</CFormLabel>
                    <CFormInput
                      type="text"
                      id="input7"
                      name="city"
                      value={formData.city || ''}
                      onChange={handleChange}
                    />
                  </CCol>
                  <CCol md={6} className="mb-3">
                    <CFormLabel htmlFor="phone">Number</CFormLabel>
                    <CFormInput
                      type="number"
                      id="phone"
                      name="phone"
                      value={formData.phone || ''}
                      onChange={handleChange}
                    />
                  </CCol>
                </CRow>

                <CRow className="mb-3">

                  <CCol md={6} className="mb-3">
                    <CFormLabel htmlFor="report_Patient">Add Reports</CFormLabel>
                    <CFormInput
                      type="file"
                      id="report_Patient"
                      name="report_Patient"
                      onChange={(e) =>
                        setFormData({ ...formData, report_Patient: e.target.files[0] })
                      }
                    />
                  </CCol>
                </CRow>

                <CRow className="mb-4">
                  <CCol xs={12}>
                    <CFormLabel className="d-block">Gender</CFormLabel>
                    <div className="d-flex flex-wrap">
                      <div className="me-3">
                        <input
                          type="radio"
                          id="male"
                          name="gender"
                          value="male"
                          checked={formData.gender === 'male'}
                          onChange={handleChange}
                        />
                        <label htmlFor="male" className="radio-label"> Male</label>
                      </div>
                      <div className="me-3">
                        <input
                          type="radio"
                          id="female"
                          name="gender"
                          value="female"
                          checked={formData.gender === 'female'}
                          onChange={handleChange}
                        />
                        <label htmlFor="female" className="radio-label"> Female</label>
                      </div>
                      <div className="me-3">
                        <input
                          type="radio"
                          id="other"
                          name="gender"
                          value="other"
                          checked={formData.gender === 'other'}
                          onChange={handleChange}
                        />
                        <label htmlFor="other" className="radio-label"> Other</label>
                      </div>
                    </div>
                  </CCol>
                </CRow>

                <div className="d-flex justify-content-between">
                  <CButton color="secondary" onClick={handleback}>Previous</CButton>
                  <CButton
                    // color="primary"
                    style={{ backgroundColor: "#258D78", color: "#fff" }}
                    onClick={location.state?.user ? handleUpdate : handleSubmit}
                  >
                    {location.state?.user ? 'Update' : 'Next'}
                  </CButton>
                </div>
              </CForm>
            </div>
          </>
        )

      case 2:
        return (
          <div class="container">

            <div className="p-4 shadow rounded bg-white">
              <div className="h5 fw-bold mb-3">Payment Gateway</div>
              <CTable align="middle" className="mb-4 border" hover responsive>
                <CTableHead>
                  <CTableRow>
                    <CTableHeaderCell>Select</CTableHeaderCell>
                    <CTableHeaderCell>S. No.</CTableHeaderCell>
                    <CTableHeaderCell>Package Name</CTableHeaderCell>
                    <CTableHeaderCell>Package Details</CTableHeaderCell>
                    <CTableHeaderCell>Price</CTableHeaderCell>
                  </CTableRow>
                </CTableHead>
                <CTableBody>
                  {PerimumData.map((e, index) => (
                    <CTableRow key={e._id}>
                      <CTableDataCell>
                        <input
                          type="radio"
                          name="payment"
                          value={e.amount}
                          checked={formData.disease_id === e.disease_id}
                          onChange={() =>
                            setFormData({
                              ...formData,
                              payment: e.amount,
                              disease_id: e.disease_id
                            })
                          }
                        />
                      </CTableDataCell>
                      <CTableDataCell>{index + 1}</CTableDataCell>
                      <CTableDataCell>{e.disease_name}</CTableDataCell>
                      <CTableDataCell>{e.description}</CTableDataCell>
                      <CTableDataCell>₹{e.amount}</CTableDataCell>
                    </CTableRow>
                  ))}
                </CTableBody>
              </CTable>
              <div className="d-flex justify-content-between">
                <CButton color="secondary" onClick={handlePrev}>Previous</CButton>
                <CButton style={{ backgroundColor: "#258D78", color: "#fff" }}
                  onClick={handleSubmit1}>Next</CButton>
              </div>
            </div>
          </div>



        )

      case 3:
        return (
          <div class="container">
            <div className="p-4 shadow rounded bg-white">
              <div className="h5 fw-bold mb-3">Preview Details</div>
              <p><strong>Name:</strong> {formData.name}</p>
              <p><strong>Email:</strong> {formData.email}</p>
              <p><strong>Contact:</strong> {formData.phone}</p>
              <p><strong>Age:</strong> {formData.age}</p>
              <p><strong>Gender:</strong> {formData.gender}</p>
              <p><strong>Address:</strong> {formData.address}</p>
              <p><strong>Allergies:</strong> {formData.disease}</p>
              <p><strong>City:</strong> {formData.city}</p>
              <hr />
              <p><strong>Total Amount:</strong> ₹{formData.payment}</p>

              <div className="d-flex justify-content-between mt-4">
                <CButton color="secondary" onClick={handlePrev}>Previous</CButton>
                <CButton style={{ backgroundColor: "#258D78", color: "#fff" }}
                  onClick={handlePayNow}>Pay Now</CButton>
              </div>
            </div>
          </div>

        )


      default:
        return null
    }
  }

  const renderStepBar = () => (
    // <div class="container-fluid">

    <div className="row justify-content-center mb-4 mt-5  " id="appointment-form">
      {/* <div className="text-center mt-1">
          <h2 className="fw-bold text-primary mb-5">Appointment</h2>

</div> */}
      {[1, 2, 3].map((s, idx) => (
        <div className="col-4 text-center mt-2" key={s}>
          <div
            className={`mx-auto rounded-circle d-flex align-items-center justify-content-center mb-2 shadow`}
            style={{
              width: '45px',
              height: '45px',
              backgroundColor: step === s ? '#258D78' : '#adb5bd',
              color: '#fff',
              fontWeight: '500',
            }}
          >
            {s}
          </div>
          <div className="fw-medium" style={{ fontSize: '17px', color: '#495057' }}>
            {s === 1 ? 'Details' : s === 2 ? 'Package' : 'Payment'}
          </div>
        </div>
      ))}
    </div>
    //  </div>
  )




  return (

    <div className="container-fluid p-2 mt-3 mb-5 ">
      <ToastContainer />
      {/* {check ? ( */}
      <>



        {/* {step === 1 && ( */}

        <AppointmentHeader />
        {/* instsection start  */}

        <InstaReelSection />

        {/* insta secrtion end */}
        {/* )} */}



        {renderStepBar()}
        {renderStepContent()}

      </>




      {/* {step === 1 && ( */}

      <HomePage />



      {/* )} */}



    </div>
  )






  // )
}
export default Home;
