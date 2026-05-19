// import React, { useEffect, useState } from 'react'
// import {
//   CButton,
//   CForm,
//   CFormInput,
//   CFormLabel,
//   CCol,
//   CRow,
//   CFormCheck,
//   CFormSelect,
// } from '@coreui/react'
// import { Divider, Radio, Table } from 'antd'
// import axios from 'axios'
// import { ToastContainer, toast } from 'react-toastify'
// import 'react-toastify/dist/ReactToastify.css'
// import './Case.css'
// import { useLocation } from 'react-router-dom'
// const AddDisease = ({ visible, onClose }) => {
//   const token = localStorage.getItem('token')
//   const [step, setStep] = useState(1)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState(null)

//   const [formData, setFormData] = useState({
//     NOSE_COMPLAINTS: [],
//     EYE_COMPLAINTS: [],
//     THROAT_COMPLAINTS: [],
//     Noise_Aggravation: {
//       Time: [],
//       Season: [],
//     },
//     Eye_Aggravation: {
//       Time: [],
//       Season: [],
//     },
//     THROAT_Aggravation: {
//       Time: [],
//       Season: [],
//     },
//     miscellaneous: [],
//     Amelioration: [],
//     SENSATION: [],
//     DISCHARGES: [],
//     Pain: [],
//     swelling: [],
//     Itching: [],
//     Protruding: [],
//     EYE: {
//       Lacrimation: [],
//       miscellaneous: [],
//       Amelioration: [],
//       Redners_of_expes: [],
//       Modality: [],
//     },
//     THROAT: {
//       Pain: [],
//       Discharges: [],
//       Sides: [],
//       miscellaneous: [],
//     },
//     BREATH: {
//       modalities: [],
//       miscellaneous: [],
//     },
//     EAR: {
//       Pain: [],
//       Deafness: [],
//       Tinnitus: [],
//       Discharge: [],
//     },
//     HEADACHE: [],
//     CONCOMITANTS: [],
//     // MODALITIES: [],
//     TYPE_OF_LEUCORAHEA: [],
//     MENSES: {
//       Blood: [],
//       Flow: [],
//       Day_cycle: [],
//     },
//     Causes: [],
//     Loction: {
//       Temple: [],
//       Supra_orbital: [],
//       frontal: [],
//       miscellaneous: [],
//     },
//     modalities: {
//       Aggravations: [],
//       Ameliorations: [],
//       CONCOMITANTS: [],
//       STOOLS: [],
//     },
//     Bleeding: [],
//     Burning: [],
//     Other_Complaints: {
//       Pain: [],
//     },
//     FAMILY: {
//       Paternal_Father: [],
//       Grand_Father: [],
//       Grand_Mother: [],
//       Mother: [],
//       Maternal: [],
//       Current_Illness: [],
//       History_Disease: [],
//       History_Illness: [],
//     },
//     PHYSICAL_GENERALS: {
//       Addiction: [],
//       Appetite: [],
//       Desires: [],
//       Periphotons: [],
//       Sleep: [],
//       Stoop: [],
//       Thermals: [],
//       Thirst: [],
//       Tongue: [],
//       Urine: [],
//       mental_Generals: [],
//       Perspiration: [],
//     },

//     Advice: [],
//     Diagnosis: [],
//   })

//   const [aLLERGICdata, setALLERGICData] = useState([])
//   const [searchValue, setSearchValue] = useState('')
//   const [selectedPeriods, setSelectedPeriods] = useState({})
//   const [aLLERGICdata2, setALLERGICData2] = useState([])
//   const [aLLERGICdata3, setALLERGICData3] = useState([])
//   const [lEUCORRHEAdata, setLEUCORRHEAData] = useState([])
//   const [lEUCORRHEAdata2, setLEUCORRHEAData2] = useState([])
//   const [lEUCORRHEAdata3, setLEUCORRHEAData3] = useState([])
//   const [mIGRAINEdata, setMIGRAINEData] = useState([])
//   const [pilesdata, setPILESData] = useState([])
//   const [pilesdata3, setPILESData3] = useState([])
//   const [mIGRAINEdata2, setMIGRAINEData2] = useState([])
//   const [row, setRow] = useState([])
//   const [mIGRAINEdata3, setMIGRAINEData3] = useState([])
//   const [tableData, setTableData] = useState([])
//   const [filteredData, setFilteredData] = useState([])
//   const [qty, setQty] = useState([])
//   const [forceRender, setForceRender] = useState(false)

//   // const handleTimeChange = (e, productId) => {
//   //   const newQty = e.target.value

//   //   // Update qty state based on productId
//   //   setQty((prevQty) => ({
//   //     ...prevQty,
//   //     [productId]: newQty,
//   //   }))
//   // }
//   const handleCheckboxChang = (e, productId, time) => {
//     setQty((prevQty) => {
//       const selectedTimes = prevQty[productId] || []

//       // If the checkbox is checked, add the time to the selectedTimes array, otherwise remove it
//       const updatedTimes = e.target.checked
//         ? [...selectedTimes, time] // Add time if checked
//         : selectedTimes.filter((t) => t !== time) // Remove time if unchecked

//       return {
//         ...prevQty,
//         [productId]: updatedTimes,
//       }
//     })
//   }
//   const handleDropdownChang = (e, productId) => {
//     const selectedTime = e.target.value // Get the selected dropdown value

//     setQty((prevQty) => {
//       return {
//         ...prevQty,
//         [productId]: [selectedTime], // Replace the selected time for the product
//       }
//     })
//   }

//   const rowSelection = {
//     onChange: (selectedRowKeys, selectedRows) => {
//       console.log(`selectedRowKeys: ${selectedRowKeys}`, 'selectedRows: ', selectedRows)
//       setRow(selectedRows)
//     },
//     getCheckboxProps: (record) => ({
//       disabled: record.name === 'Disabled User',
//       name: record.product_name,
//     }),
//   }
//   const columns1 = [
//     {
//       key: 'product_id',
//       title: 'MedinceName',
//       dataIndex: 'product_name',

//       render: (text) => <a>{text}</a>,
//     },
//     {
//       title: 'Description',
//       dataIndex: 'description',
//       key: 'description',
//     },
//     // {
//     //   title: 'Select Time',
//     //   key: 'Quantity',
//     //   render: (text, record) => (
//     //     // <input
//     //     //   type="number"
//     //     //   value={qty[record.product_id] || ''} // Controlled input based on product_id
//     //     //   onChange={(e) => handleTimeChange(e, record.product_id)}
//     //     // />
//     //     <select
//     //       type="number"
//     //       value={qty[record.product_id] || ''} // Controlled input based on product_id
//     //       onChange={(e) => handleTimeChange(e, record.product_id)}
//     //     >
//     //       <option value="OD">OD</option>
//     //       <option value="BD">BD</option>
//     //       <option value="TDS">TDS</option>
//     //       <option value="QD">QD</option>
//     //       <option value="OW">OW</option>
//     //     </select>
//     //   ),
//     // },
//     {
//       title: 'Select Time',
//       key: 'Quantity',
//       render: (text, record) => (
//         <div style={{ display: 'flex', flexWrap: 'wrap', gap: '30px' }}>
//           <label>
//             <input
//               type="checkbox"
//               checked={qty[record.product_id]?.includes('OD') || false} // Check if 'OD' is selected
//               onChange={(e) => handleCheckboxChang(e, record.product_id, 'OD')}
//             />
//             OD
//           </label>
//           <label>
//             <input
//               type="checkbox"
//               checked={qty[record.product_id]?.includes('BD') || false} // Check if 'BD' is selected
//               onChange={(e) => handleCheckboxChang(e, record.product_id, 'BD')}
//             />
//             BD
//           </label>
//           <label>
//             <input
//               type="checkbox"
//               checked={qty[record.product_id]?.includes('TDS') || false} // Check if 'TDS' is selected
//               onChange={(e) => handleCheckboxChang(e, record.product_id, 'TDS')}
//             />
//             TDS
//           </label>
//           <label>
//             <input
//               type="checkbox"
//               checked={qty[record.product_id]?.includes('QD') || false} // Check if 'QD' is selected
//               onChange={(e) => handleCheckboxChang(e, record.product_id, 'QD')}
//             />
//             QD
//           </label>
//           <label>
//             <input
//               type="checkbox"
//               checked={qty[record.product_id]?.includes('OW') || false} // Check if 'OW' is selected
//               onChange={(e) => handleCheckboxChang(e, record.product_id, 'OW')}
//             />
//             OW
//           </label>
//         </div>
//       ),
//     },
//   ]

//   const location = useLocation()
//   const disease = location?.state.value || ''
//   const Enquiry_Id = location?.state.enquiryId
//   useEffect(() => {
//     fetchData()
//     MedicinceData()
//   }, [token])
//   const fetchData = async () => {
//     try {
//       const res = await axios.post(
//         `${import.meta.env.REACT_APP_API_URL}/disease/miscellaneous`,
//         {},
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         },
//       )
//       setALLERGICData(res.data.data.FOR_ALLERGIC_RHINITIS.Page_1)
//       setALLERGICData2(res.data.data.FOR_ALLERGIC_RHINITIS.Page_2)
//       setALLERGICData3(res.data.data.FOR_ALLERGIC_RHINITIS.Page_3)
//       setLEUCORRHEAData(res.data.data.LEUCORRHEA.Page_1)
//       // setLEUCORRHEAData2(res.data.data.LEUCORRHEA.Page_2)
//       setLEUCORRHEAData3(res.data.data.LEUCORRHEA.Page_3)
//       setMIGRAINEData(res.data.data.MIGRAINE.Page_1)
//       // setMIGRAINEData2(res.data.data.MIGRAINE.Page_2)
//       setMIGRAINEData3(res.data.data.MIGRAINE.Page_3)
//       setPILESData(res.data.data.PILES_OR_FISTULA_OR_FISSURES.Page_1)
//       setPILESData3(res.data.data.PILES_OR_FISTULA_OR_FISSURES.Page_3)
//     } catch (error) {
//       setError(error)
//     } finally {
//       setLoading(false)
//     }
//   }

//   const DataDisplay = ({ data }) => {
//     const renderData = (key, value) => {
//       if (Array.isArray(value) && value.length > 0) {
//         return (
//           <div key={key}>
//             <h4>{key}</h4>
//             <ul>
//               {value.map((item, index) => (
//                 <li key={index}>{item}</li>
//               ))}
//             </ul>
//           </div>
//         )
//       } else if (typeof value === 'object' && Object.keys(value).length > 0) {
//         const nestedItems = Object.entries(value).filter(
//           ([, nestedValue]) =>
//             (Array.isArray(nestedValue) && nestedValue.length > 0) ||
//             (typeof nestedValue === 'object' && Object.keys(nestedValue).length > 0),
//         )

//         if (nestedItems.length > 0) {
//           return (
//             <div key={key}>
//               <h4>{key}</h4>
//               {nestedItems.map(([nestedKey, nestedValue]) => renderData(nestedKey, nestedValue))}
//             </div>
//           )
//         }
//       }
//       return null
//     }

//     return <div>{Object.entries(data).map(([key, value]) => renderData(key, value))}</div>
//   }

//   const MedicinceData = () => {
//     axios
//       .post(
//         `${import.meta.env.REACT_APP_API_URL}/product/list`,

//         { search_string: '' },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         },
//       )
//       .then((res) => {
//         const responseData = res.data.data
//         setTableData(responseData)
//       })
//       .catch((error) => {
//         console.error('Error fetching data:', error)
//       })
//   }

//   const handleNext = () => {
//     setStep(step + 1)
//     // window.screenTop(0, 0)
//   }
//   const handlePrev = () => setStep(step - 1)

//   const handleCheckboxChange = (e, category, subcategory) => {
//     const { value, checked } = e.target

//     setFormData((prevState) => {
//       let updatedCategory
//       if (subcategory) {
//         updatedCategory = {
//           ...prevState[category],
//           [subcategory]: checked
//             ? [...prevState[category][subcategory], value]
//             : prevState[category][subcategory].filter((item) => item !== value),
//         }
//       } else {
//         updatedCategory = checked
//           ? [...prevState[category], value]
//           : prevState[category].filter((item) => item !== value)
//       }

//       return {
//         ...prevState,
//         [category]: updatedCategory,
//       }
//     })
//   }

//   // const handleDropdownChange = (e, category, subcategory) => {
//   //   const { value } = e.target // Get the selected value from dropdown

//   //   setFormData((prevState) => ({
//   //     ...prevState,
//   //     [category]: {
//   //       ...prevState[category],
//   //       Desires: {
//   //         ...prevState[category].Desires,
//   //         [subcategory]: value, // Update only the selected subcategory value
//   //       },
//   //     },
//   //   }))
//   // }
//   const handleDropdownChange = (e, category, subcategory, index) => {
//     const { value } = e.target // Get the selected value

//     setFormData((prevState) => {
//       const updatedCategory = {
//         ...prevState[category],
//         [subcategory]: [...prevState[category][subcategory]], // Copy the current array
//       }

//       // Update the specific index with the new value
//       updatedCategory[subcategory][index] = value

//       return {
//         ...prevState,
//         [category]: updatedCategory, // Update the category with the new value
//       }
//     })
//   }

//   // new text box
//   const handleTextbox = (event, category, field) => {
//     setFormData((prevFormData) => ({
//       ...prevFormData,
//       [category]: {
//         ...prevFormData[category],
//         [field]: event.target.value,
//       },
//     }))
//   }

//   // const handleTextboxChange = (e, category, subcategory) => {
//   //   const { value } = e.target; // Get the value from the textbox

//   //   setFormData((prevState) => {
//   //     let updatedCategory;

//   //     // Check if a subcategory is provided
//   //     if (subcategory) {
//   //       updatedCategory = {
//   //         ...prevState[category],
//   //         [subcategory]: value, // Update the specific subcategory with the new value
//   //       };
//   //     } else {
//   //       updatedCategory = value; // Update the category directly if no subcategory
//   //     }

//   //     return {
//   //       ...prevState,
//   //       [category]: updatedCategory,
//   //     };
//   //   });
//   // };

//   const handlePeriodChange = (values, key) => {
//     setSelectedPeriods({
//       ...selectedPeriods,
//       [key]: values,
//     })
//   }

//   useEffect(() => {
//     setFilteredData(tableData)
//   }, [tableData])
//   const handleSearch = (value) => {
//     setSearchValue(value)
//     const filtered = tableData.filter((item) =>
//       item.product_name.toLowerCase().includes(value.toLowerCase()),
//     )
//     setFilteredData(filtered)
//   }
//   const handleSubmit = async () => {
//     try {
//       const drugs = row.map((rowItem, index) => ({
//         product_id: rowItem.product_id,
//         product_name: rowItem.product_name,
//         // description: rowItem.description,
//         Time: qty[rowItem.product_id] || 'Not specified',
//       }))
//       axios
//         .post(
//           `${import.meta.env.REACT_APP_API_URL}/patients/enquiry/symptoms-update`,
//           { enquiry_id: Enquiry_Id, enquiry_symptoms: formData },
//           {
//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           },
//         )
//         .then(() => {
//           axios
//             .post(
//               `${import.meta.env.REACT_APP_API_URL}/patients/enquiry/drugs-update`,
//               { enquiry_id: Enquiry_Id, drugs: drugs },
//               {
//                 headers: {
//                   Authorization: `Bearer ${token}`,
//                 },
//               },
//             )
//             .then(() => {
//               toast.success('Symtomps & Drugs Updated Successfully')
//               // navigate('/#/doctor/newcases')
//               window.location.href = '/#/doctor/newcases'
//             })
//         })
//     } catch (error) {
//       toast.error('Something Went Wrong')
//     }
//   }

//   if (loading) {
//     return <div>Loading...</div> // Show a loading indicator while data is being fetched
//   }

//   if (error) {
//     return <div>Error fetching data: {error.message}</div> // error message if the request fails
//   }
//   const renderStepContent = () => {
//     switch (step) {
//       case 1:
//         return (
//           <>
//             {disease == 'FOR ALLERGIC RHINITIS' ? (
//               <CForm>
//                 <h5 style={{ textAlign: 'center' }}>PRESENTING COMPLAINT</h5>
//                 <hr />
//                 <>
//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <CFormLabel className="Cform_Title">
//                         <span className="Cform_Title"> (A)ALERRGIC RHINITIS since</span>
//                       </CFormLabel>
//                     </CCol>
//                     <CCol md={4}>
//                       <CRow>
//                         <CFormLabel htmlFor="inputText"></CFormLabel>
//                         <CFormInput type="text" id="inputText" placeholder="Enter text" />
//                       </CRow>
//                     </CCol>
//                   </CRow>
//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <CFormLabel>
//                         <span> NOSE COMPLAINTS</span>
//                       </CFormLabel>
//                     </CCol>
//                     <CCol md={4}>
//                       <CRow md={8}>
//                         {aLLERGICdata?.A_NOSE_COMPLAINTS.map((e) => (
//                           <CFormCheck
//                             inline
//                             key={e}
//                             value={e}
//                             label={e}
//                             checked={formData.NOSE_COMPLAINTS.includes(e)}
//                             onChange={(event) => handleCheckboxChange(event, 'NOSE_COMPLAINTS')}
//                           />
//                         ))}
//                       </CRow>
//                     </CCol>
//                   </CRow>
//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         <u>Aggravation</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={4}>
//                       <CFormLabel className="Cform_SubTitle">
//                         <b>Time</b>
//                       </CFormLabel>
//                     </CCol>
//                     <CCol md={4}>
//                       {aLLERGICdata?.MODALITIES.Aggravation.Time.map((option) => (
//                         <div className="checkbox-grid">
//                           <CFormCheck
//                             inline
//                             key={option}
//                             value={option}
//                             label={option}
//                             checked={formData.Noise_Aggravation.Time.includes(option)}
//                             onChange={(event) =>
//                               handleCheckboxChange(event, 'Noise_Aggravation', 'Time')
//                             }
//                           />
//                         </div>
//                       ))}
//                     </CCol>
//                   </CRow>
//                   <CRow className="mt-4">
//                     <CCol md={4}></CCol>
//                     <CCol md={4}>
//                       <CFormLabel className="Cform_SubTitle">
//                         <b>Season</b>
//                       </CFormLabel>
//                     </CCol>
//                     <CCol md={4}>
//                       <CRow md={12}>
//                         {aLLERGICdata?.MODALITIES.Aggravation.Season.map((option) => (
//                           <div className="checkbox-grid">
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.Noise_Aggravation.Season.includes(option)}
//                               onChange={(event) =>
//                                 handleCheckboxChange(event, 'Noise_Aggravation', 'Season')
//                               }
//                             />
//                           </div>
//                         ))}
//                       </CRow>
//                     </CCol>
//                   </CRow>

//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         <u>Miscellaneous</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={8}>
//                       <div className="checkbox-grid">
//                         <CRow CRow md={8}>
//                           {aLLERGICdata.MODALITIES.Miscellaneous.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.miscellaneous.includes(option)}
//                               onChange={(event) => handleCheckboxChange(event, 'miscellaneous')}
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>

//                     <CRow className="mt-4">
//                       <CCol md={4}>
//                         <h6 className="pb-4">
//                           <u>Amelioration</u>
//                         </h6>
//                       </CCol>
//                       <CCol md={8}>
//                         <div className="checkbox-grid ">
//                           <CRow CRow md={8}>
//                             {aLLERGICdata.MODALITIES.Amelioration.Time.map((option) => (
//                               <CFormCheck
//                                 inline
//                                 key={option}
//                                 value={option}
//                                 label={option}
//                                 checked={formData.Amelioration.includes(option)}
//                                 onChange={(event) => handleCheckboxChange(event, 'Amelioration')}
//                               />
//                             ))}
//                           </CRow>
//                         </div>
//                       </CCol>
//                     </CRow>
//                   </CRow>

//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         {' '}
//                         <u>SENSATION</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={8}>
//                       <div className="checkbox-grid">
//                         <CRow md={8}>
//                           {aLLERGICdata.MODALITIES.SENSATION.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.SENSATION.includes(option)}
//                               onChange={(event) => handleCheckboxChange(event, 'SENSATION')}
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                   </CRow>
//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         <u>DISCHARGES</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={8}>
//                       <div className="checkbox-grid">
//                         <CRow md={8}>
//                           {aLLERGICdata.MODALITIES.DISCHARGES.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.DISCHARGES.includes(option)}
//                               onChange={(event) => handleCheckboxChange(event, 'DISCHARGES')}
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                   </CRow>
//                 </>
//                 <hr />
//                 {/* //2nd Complaint */}
//                 <>
//                   <CRow className="mt-4">
//                     <CCol md={12} style={{ textAlign: 'center' }}>
//                       <CFormLabel className="Cform_Title">
//                         <span className="Cform_Title"> (B). EYE COMPLAINT</span>
//                       </CFormLabel>
//                     </CCol>
//                   </CRow>
//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         <u>Aggravation</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={4}>
//                       <CFormLabel className="Cform_SubTitle">
//                         <b>Time</b>
//                       </CFormLabel>
//                     </CCol>
//                     <CCol md={4}>
//                       <div className="checkbox-grid">
//                         <CRow md={12}>
//                           {aLLERGICdata.EYE_COMPLAINTS.Aggravation.Time.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.Eye_Aggravation.Time.includes(option)}
//                               onChange={(event) =>
//                                 handleCheckboxChange(event, 'Eye_Aggravation', 'Time')
//                               }
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                   </CRow>
//                   <CRow className="mt-4">
//                     <CCol md={4}></CCol>
//                     <CCol md={4}>
//                       <CFormLabel className="Cform_SubTitle">
//                         <b>Season</b>
//                       </CFormLabel>
//                     </CCol>
//                     <CCol md={4}>
//                       <div className="checkbox-grid">
//                         <CRow md={12}>
//                           {aLLERGICdata.EYE_COMPLAINTS.Aggravation.Season.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.Eye_Aggravation.Season.includes(option)}
//                               onChange={(event) =>
//                                 handleCheckboxChange(event, 'Eye_Aggravation', 'Season')
//                               }
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                   </CRow>
//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         <u>Lacrimation</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={8}>
//                       <div className="checkbox-grid">
//                         <CRow md={8}>
//                           {aLLERGICdata.EYE_COMPLAINTS.Lacrimation.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.EYE.Lacrimation.includes(option)}
//                               onChange={(event) =>
//                                 handleCheckboxChange(event, 'EYE', 'Lacrimation')
//                               }
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                   </CRow>
//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         <u>Miscellaneous</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={4}>
//                       <div className="checkbox-grid">
//                         <CRow md={8}>
//                           {aLLERGICdata.EYE_COMPLAINTS.Miscellaneous.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.EYE.miscellaneous.includes(option)}
//                               onChange={(event) =>
//                                 handleCheckboxChange(event, 'EYE', 'miscellaneous')
//                               }
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                   </CRow>

//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         {' '}
//                         <u>Amelioration</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={4}>
//                       <div className="checkbox-grid">
//                         <CRow md={8}>
//                           {aLLERGICdata.EYE_COMPLAINTS.Amelioration.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.EYE.Amelioration.includes(option)}
//                               onChange={(event) =>
//                                 handleCheckboxChange(event, 'EYE', 'Amelioration')
//                               }
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                   </CRow>
//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         <u>Redness of eyes</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={8}>
//                       <div className="checkbox-grid">
//                         <CRow md={8}>
//                           {aLLERGICdata.EYE_COMPLAINTS.Redness_of_eyes.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.EYE.Redners_of_expes.includes(option)}
//                               onChange={(event) =>
//                                 handleCheckboxChange(event, 'EYE', 'Redners_of_expes')
//                               }
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                   </CRow>

//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         {' '}
//                         <u>Modality</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={8}>
//                       <div className="checkbox-grid">
//                         <CRow md={8}>
//                           {aLLERGICdata.EYE_COMPLAINTS.modality_.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.EYE.Modality.includes(option)}
//                               onChange={(event) => handleCheckboxChange(event, 'EYE', 'Modality')}
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                   </CRow>
//                 </>
//                 <hr />
//                 {/* //3th Complaint */}
//                 <>
//                   <CRow className="mt-4">
//                     <CCol md={12} style={{ textAlign: 'center' }}>
//                       <CFormLabel className="Cform_Title">
//                         <span className="Cform_Title"> (C). THROAT COMPLAINTS</span>
//                       </CFormLabel>
//                     </CCol>
//                     {/* <CCol md={12}>
//                   {aLLERGICdata.THROAT_COMPLAINTS.Sides.map((option) => (
//                     <CFormCheck
//                       inline
                      
//                       key={option.value}
//                       value={option.value}
//                       label={option.label}
//                       // onChange={handleCheckboxChange}
//                     />
//                   ))}
//                 </CCol> */}
//                   </CRow>

//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         <u>Aggravation</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={8}>
//                       <div className="checkbox-grid">
//                         <CRow md={8}>
//                           {aLLERGICdata.THROAT_COMPLAINTS.Aggravation.Time.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.THROAT_Aggravation.Time.includes(option)}
//                               onChange={(event) =>
//                                 handleCheckboxChange(event, 'THROAT_Aggravation', 'Time')
//                               }
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                   </CRow>
//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         <u>Sides</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={8}>
//                       <div className="checkbox-grid">
//                         <CRow md={8}>
//                           {aLLERGICdata.THROAT_COMPLAINTS.Sides.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.THROAT.Sides.includes(option)}
//                               onChange={(event) => handleCheckboxChange(event, 'THROAT', 'Sides')}
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                   </CRow>
//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         <u>Pain</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={8}>
//                       <div className="checkbox-grid">
//                         <CRow md={8}>
//                           {aLLERGICdata.THROAT_COMPLAINTS.Pain.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.THROAT.Pain.includes(option)}
//                               onChange={(event) => handleCheckboxChange(event, 'THROAT', 'Pain')}
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                     <CRow className="mt-4"></CRow>
//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         <u>Discharges</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={4}>
//                       <div className="checkbox-grid">
//                         <CRow md={8}>
//                           {aLLERGICdata.THROAT_COMPLAINTS.Discharges.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.THROAT.Discharges.includes(option)}
//                               onChange={(event) =>
//                                 handleCheckboxChange(event, 'THROAT', 'Discharges')
//                               }
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                   </CRow>

//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         {' '}
//                         <u>miscellaneous</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={8}>
//                       <div className="checkbox-grid">
//                         <CRow md={8}>
//                           {aLLERGICdata.THROAT_COMPLAINTS.miscellaneous.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.THROAT.miscellaneous.includes(option)}
//                               onChange={(event) =>
//                                 handleCheckboxChange(event, 'THROAT', 'miscellaneous')
//                               }
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                   </CRow>
//                 </>
//                 <hr />
//                 {/* //4th Complaint */}
//                 <>
//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <CFormLabel className="Cform_Title">
//                         <span className="Cform_Title"> (D). BREATHLESSNESS</span>
//                       </CFormLabel>
//                     </CCol>

//                     <CCol md={8}>
//                       <CRow md={8}>
//                         {aLLERGICdata.BREATHLESSNESS.modalities.map((option) => (
//                           <CFormCheck
//                             inline
//                             key={option}
//                             value={option}
//                             label={option}
//                             checked={formData.BREATH.modalities.includes(option)}
//                             onChange={(event) =>
//                               handleCheckboxChange(event, 'BREATH', 'modalities')
//                             }
//                           />
//                         ))}
//                       </CRow>
//                     </CCol>
//                   </CRow>

//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         <u>miscellaneous</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={4}>
//                       <div className="checkbox-grid">
//                         <CRow md={8}>
//                           {aLLERGICdata.BREATHLESSNESS.miscellaneous.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.BREATH.miscellaneous.includes(option)}
//                               onChange={(event) =>
//                                 handleCheckboxChange(event, 'BREATH', 'miscellaneous')
//                               }
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                   </CRow>
//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         <u>Pain</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={8}>
//                       <div className="checkbox-grid">
//                         <CRow md={8}>
//                           {aLLERGICdata.EAR.Pain.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.EAR.Pain.includes(option)}
//                               onChange={(event) => handleCheckboxChange(event, 'EAR', 'Pain')}
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                   </CRow>
//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         <u>Deafness</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={8}>
//                       <div className="checkbox-grid">
//                         <CRow md={8}>
//                           {aLLERGICdata.EAR.Deafness.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.EAR.Deafness.includes(option)}
//                               onChange={(event) => handleCheckboxChange(event, 'EAR', 'Deafness')}
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                   </CRow>
//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         <u>Tinnitus</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={8}>
//                       <div className="checkbox-grid">
//                         <CRow md={8}>
//                           {aLLERGICdata.EAR.Tinnitus.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.EAR.Tinnitus.includes(option)}
//                               onChange={(event) => handleCheckboxChange(event, 'EAR', 'Tinnitus')}
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                   </CRow>

//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         {' '}
//                         <u>Discharge</u>
//                       </h6>
//                     </CCol>

//                     <CCol md={8}>
//                       <div className="checkbox-grid">
//                         <CRow md={8}>
//                           {aLLERGICdata.EAR.Discharge.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.EAR.Discharge.includes(option)}
//                               onChange={(event) => handleCheckboxChange(event, 'EAR', 'Discharge')}
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                   </CRow>
//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         <u>HEADACHE</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={4}>
//                       <div className="checkbox-grid">
//                         <CRow md={8}>
//                           {aLLERGICdata.HEADACHE.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.HEADACHE.includes(option)}
//                               onChange={(event) => handleCheckboxChange(event, 'HEADACHE')}
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                   </CRow>
//                 </>

//                 <CButton color="primary" className="mt-3" onClick={handleNext}>
//                   Next
//                 </CButton>
//               </CForm>
//             ) : disease == 'LEUCORRHEA' ? (
//               <CForm>
//                 <h5 style={{ textAlign: 'center' }}>PRESENTING COMPLAINT</h5>
//                 <hr />
//                 <>
//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <CFormLabel className="Cform_Title">
//                         <span className="Cform_Title"> (A).CONCOMITANTS</span>
//                       </CFormLabel>
//                     </CCol>
//                     <CCol md={8}>
//                       <CRow md={8}>
//                         {lEUCORRHEAdata.CONCOMITANTS.map((e) => (
//                           <CFormCheck
//                             inline
//                             key={e}
//                             value={e}
//                             label={e}
//                             checked={formData.CONCOMITANTS.includes(e)}
//                             onChange={(event) => handleCheckboxChange(event, 'CONCOMITANTS')}
//                           />
//                         ))}
//                       </CRow>
//                     </CCol>
//                   </CRow>

//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         <u>MENSES</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={4}>
//                       <CFormLabel className="Cform_SubTitle">
//                         <b>Blood</b>
//                       </CFormLabel>
//                     </CCol>
//                     <CCol md={4}>
//                       <div className="checkbox-grid">
//                         <CRow md={8}>
//                           {lEUCORRHEAdata.MENSES.Blood.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.MENSES.Blood.includes(option)}
//                               onChange={(event) => handleCheckboxChange(event, 'MENSES', 'Blood')}
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                   </CRow>
//                   <CRow className="mt-4">
//                     <CCol md={4}></CCol>
//                     <CCol md={4}>
//                       <CFormLabel className="Cform_SubTitle">
//                         <b>Day_cycle</b>
//                       </CFormLabel>
//                     </CCol>
//                     <CCol md={4}>
//                       {/* <div className="checkbox-grid">
//                      <CRow md={8}>
//                         {aLLERGICdata.MODALITIES.Aggravation.Season.map((option) => (
//                           <CFormCheck
//                             inline
//                             key={option}
//                             value={option}
//                             label={option}
//                             // onChange={handleCheckboxChange}
//                           />
//                         ))}</CRow>
//                       </div> */}
//                     </CCol>
//                   </CRow>
//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         <u>Flow</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={8}>
//                       <div className="checkbox-grid">
//                         <CRow md={8}>
//                           {lEUCORRHEAdata.MENSES.Flow.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.MENSES.Flow.includes(option)}
//                               onChange={(event) => handleCheckboxChange(event, 'MENSES', 'Flow')}
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                   </CRow>

//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         <u>Other_Complaints</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={4}>
//                       <CFormLabel className="Cform_SubTitle">
//                         <b>Pain</b>
//                       </CFormLabel>
//                     </CCol>
//                     <CCol md={4}>
//                       <div className="checkbox-grid">
//                         <CRow md={8}>
//                           {lEUCORRHEAdata.MENSES.Other_Complaints.Pain.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.Other_Complaints.Pain.includes(option)}
//                               onChange={(event) =>
//                                 handleCheckboxChange(event, 'Other_Complaints', 'Pain')
//                               }
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                   </CRow>
//                   <CRow className="mt-4">
//                     {/* <CCol md={6}>
//                       <h6 className="pb-4" style={{ textAlign: 'center' }}>
//                         <u>MODALITIES</u>
//                       </h6>
//                       <div className="checkbox-grid">
//                         {lEUCORRHEAdata.MODALITIES.map((option) => (
//                           <CFormCheck
//                             inline
//                             key={option}
//                             value={option}
//                             label={option}
//                             // onChange={handleCheckboxChange}
//                           />
//                         ))}
//                       </div>
//                     </CCol> */}

//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         <u>TYPE_OF_LEUCORAHEA</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={8}>
//                       <div className="checkbox-grid">
//                         <CRow md={8}>
//                           {lEUCORRHEAdata.TYPE_OF_LEUCORAHEA.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.TYPE_OF_LEUCORAHEA.includes(option)}
//                               onChange={(event) =>
//                                 handleCheckboxChange(event, 'TYPE_OF_LEUCORAHEA')
//                               }
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                   </CRow>
//                 </>
//                 <hr />

//                 <CButton color="primary" className="mt-3" onClick={handleNext}>
//                   Next
//                 </CButton>
//               </CForm>
//             ) : disease == 'MIGRAINE' ? (
//               <CForm>
//                 <h5 style={{ textAlign: 'center' }}>PRESENTING COMPLAINT</h5>
//                 <hr />
//                 <>
//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <CFormLabel className="Cform_Title">
//                         <span className="Cform_Title">AMELIORATIONS</span>
//                       </CFormLabel>
//                     </CCol>
//                     <CCol md={8}>
//                       <CRow md={8}>
//                         {mIGRAINEdata.AMELIORATIONS.map((e) => (
//                           <CFormCheck
//                             inline
//                             key={e}
//                             value={e}
//                             label={e}
//                             checked={formData.Amelioration.includes(e)}
//                             onChange={(event) => handleCheckboxChange(event, 'Amelioration')}
//                           />
//                         ))}
//                       </CRow>
//                     </CCol>
//                   </CRow>
//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <CFormLabel className="Cform_Title">
//                         <span className="Cform_Title">Causes</span>
//                       </CFormLabel>
//                     </CCol>
//                     <CCol md={8}>
//                       {/* <h6 className="pb-4" style={{ textAlign: 'center' }}>
//                         <u>Causes</u>
//                       </h6> */}
//                       <div className="checkbox-grid">
//                         <CRow md={8}>
//                           {mIGRAINEdata.Causes.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.Causes.includes(option)}
//                               onChange={(event) => handleCheckboxChange(event, 'Causes')}
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                   </CRow>
//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <CFormLabel className="Cform_Title">
//                         <span className="Cform_Title">SENSATION</span>
//                       </CFormLabel>
//                     </CCol>
//                     <CCol md={8}>
//                       {/* <h6 className="pb-4" style={{ textAlign: 'center' }}>
//                         <u>Causes</u>
//                       </h6> */}
//                       <div className="checkbox-grid">
//                         <CRow md={8}>
//                           {mIGRAINEdata.SENSATION.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.SENSATION.includes(option)}
//                               onChange={(event) => handleCheckboxChange(event, 'SENSATION')}
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                   </CRow>

//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <CFormLabel className="Cform_Title">
//                         <span className="Cform_Title">TYPE OF HEADACHE</span>
//                       </CFormLabel>
//                     </CCol>
//                     <CCol md={8}>
//                       {/* <h6 className="pb-4" style={{ textAlign: 'center' }}>
//                         <u>Causes</u>
//                       </h6> */}
//                       <div className="checkbox-grid">
//                         <CRow md={8}>
//                           {mIGRAINEdata.TYPE_OF_HEADACHE.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.HEADACHE.includes(option)}
//                               onChange={(event) => handleCheckboxChange(event, 'HEADACHE')}
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                   </CRow>

//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <CFormLabel className="Cform_Title">
//                         <span className="Cform_Title">LOCATION</span>
//                       </CFormLabel>
//                     </CCol>
//                     <CCol md={4}>
//                       <CFormLabel className="Cform_SubTitle">
//                         <b>Temple</b>
//                       </CFormLabel>
//                     </CCol>
//                     <CCol md={4}>
//                       <div className="checkbox-grid">
//                         <CRow md={8}>
//                           {mIGRAINEdata.LOCATION.Temple.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.Loction.Temple.includes(option)}
//                               onChange={(event) => handleCheckboxChange(event, 'Loction', 'Temple')}
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                   </CRow>
//                   <CRow className="mt-4">
//                     {' '}
//                     <CCol md={4}></CCol>
//                     <CCol md={4}>
//                       <CFormLabel className="Cform_SubTitle">
//                         <b>Supra_orbital</b>
//                       </CFormLabel>
//                     </CCol>
//                     <CCol md={4}>
//                       <div className="checkbox-grid">
//                         <CRow md={8}>
//                           {mIGRAINEdata.LOCATION.Supra_orbital.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.Loction.Supra_orbital.includes(option)}
//                               onChange={(event) =>
//                                 handleCheckboxChange(event, 'Loction', 'Supra_orbital')
//                               }
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                   </CRow>
//                   <CRow className="mt-4">
//                     <CCol md={4}></CCol>
//                     <CCol md={4}>
//                       <CFormLabel className="Cform_SubTitle">
//                         <b>Frontal</b>
//                       </CFormLabel>
//                     </CCol>
//                     <CCol md={4}>
//                       <div className="checkbox-grid">
//                         <CRow md={8}>
//                           {mIGRAINEdata.LOCATION.frontal.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.Loction.frontal.includes(option)}
//                               onChange={(event) =>
//                                 handleCheckboxChange(event, 'Loction', 'frontal')
//                               }
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                   </CRow>

//                   {/* <CRow className="mt-4">
//                     <CCol md={12}>
//                       <CFormLabel className="Cform_Title">
//                         <span className="Cform_Title">AGGRAVATIONS</span>
//                       </CFormLabel>
//                     </CCol>
//                     <CCol md={6}>
                    
//                       <div className="checkbox-grid">
//                         {mIGRAINEdata.AGGRAVATIONS.map((option) => (
//                           <CFormCheck
//                             inline
//                             key={option}
//                             value={option}
//                             label={option}
//                             // onChange={handleCheckboxChange}
//                           />
//                         ))}
//                       </div>
//                     </CCol>
//                   </CRow> */}
//                 </>
//                 <hr />

//                 <CButton color="primary" className="mt-3" onClick={handleNext}>
//                   Next
//                 </CButton>
//               </CForm>
//             ) : disease == 'PILES OR FISTULA OR FISSURES' ? (
//               <CForm>
//                 <h5 style={{ textAlign: 'center' }}>PRESENTING COMPLAINT</h5>
//                 <hr />
//                 <>
//                   <CRow className="mt-4">
//                     <CCol md={12} style={{ textAlign: 'center' }}>
//                       <CFormLabel className="Cform_Title">
//                         <span className="Cform_Title">Modalities</span>
//                       </CFormLabel>
//                     </CCol>
//                   </CRow>
//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         <u>Aggravations</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={8}>
//                       <CRow md={8}>
//                         {pilesdata.Modalities.Aggravations.map((e) => (
//                           <CFormCheck
//                             inline
//                             key={e}
//                             value={e}
//                             label={e}
//                             checked={formData.modalities.Aggravations.includes(e)}
//                             onChange={(event) =>
//                               handleCheckboxChange(event, 'modalities', 'Aggravations')
//                             }
//                           />
//                         ))}
//                       </CRow>
//                     </CCol>
//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         <u>Ameliorations</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={8}>
//                       <CRow md={8}>
//                         {pilesdata.Modalities.Ameliorations.map((e) => (
//                           <CFormCheck
//                             inline
//                             key={e}
//                             value={e}
//                             label={e}
//                             checked={formData.modalities.Ameliorations.includes(e)}
//                             onChange={(event) =>
//                               handleCheckboxChange(event, 'modalities', 'Ameliorations')
//                             }
//                           />
//                         ))}
//                       </CRow>
//                     </CCol>
//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         <u>Concomitants</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={8}>
//                       <CRow md={8}>
//                         {pilesdata.Modalities.CONCOMITANTS.map((e) => (
//                           <CFormCheck
//                             inline
//                             key={e}
//                             value={e}
//                             label={e}
//                             checked={formData.modalities.CONCOMITANTS.includes(e)}
//                             onChange={(event) =>
//                               handleCheckboxChange(event, 'modalities', 'CONCOMITANTS')
//                             }
//                           />
//                         ))}
//                       </CRow>
//                     </CCol>
//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         <u>Stools</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={8}>
//                       <CRow md={8}>
//                         {pilesdata.Modalities.STOOLS.map((e) => (
//                           <CFormCheck
//                             inline
//                             key={e}
//                             value={e}
//                             label={e}
//                             checked={formData.modalities.STOOLS.includes(e)}
//                             onChange={(event) =>
//                               handleCheckboxChange(event, 'modalities', 'STOOLS')
//                             }
//                           />
//                         ))}
//                       </CRow>
//                     </CCol>
//                   </CRow>
//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         <u>Bleeding</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={8}>
//                       <div className="checkbox-grid">
//                         <CRow md={8}>
//                           {pilesdata.Bleeding.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.Bleeding.includes(option)}
//                               onChange={(event) => handleCheckboxChange(event, 'Bleeding')}
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         <u>Burning</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={8}>
//                       <div className="checkbox-grid">
//                         <CRow md={8}>
//                           {pilesdata.Burning.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.Burning.includes(option)}
//                               onChange={(event) => handleCheckboxChange(event, 'Burning')}
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                   </CRow>
//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         <u>Pain</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={8}>
//                       <div className="checkbox-grid">
//                         <CRow md={8}>
//                           {pilesdata.Pain.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.Pain.includes(option)}
//                               onChange={(event) => handleCheckboxChange(event, 'Pain')}
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         <u>Swelling</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={8}>
//                       <div className="checkbox-grid">
//                         <CRow md={8}>
//                           {pilesdata.swelling.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.swelling.includes(option)}
//                               // onChange={handleCheckboxChange}
//                               onChange={(event) => handleCheckboxChange(event, 'swelling')}
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                   </CRow>
//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         <u>Discharge</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={8}>
//                       <div className="checkbox-grid">
//                         <CRow md={8}>
//                           {pilesdata.Discharge.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.DISCHARGES.includes(option)}
//                               onChange={(event) => handleCheckboxChange(event, 'DISCHARGES')}
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         <u>Itching</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={8}>
//                       <div className="checkbox-grid">
//                         <CRow md={8}>
//                           {pilesdata.Itching.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.Itching.includes(option)}
//                               onChange={(event) => handleCheckboxChange(event, 'Itching')}
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                   </CRow>
//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         <u>Protruding</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={8}>
//                       <div className="checkbox-grid">
//                         <CRow md={8}>
//                           {pilesdata.Protruding.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.Protruding.includes(option)}
//                               onChange={(event) => handleCheckboxChange(event, 'Protruding')}
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                   </CRow>
//                 </>
//                 <hr />

//                 <CButton color="primary" className="mt-3" onClick={handleNext}>
//                   Next
//                 </CButton>
//               </CForm>
//             ) : null}
//           </>
//         )
//       case 2:
//         return (
//           // <div>
//           //     <h5>Payment Gateway</h5>
//           //     <CButton color="primary" onClick={() => setFormData({ ...formData, payment: 'Razorpay' })}>
//           //         Pay with Razorpay
//           //     </CButton>
//           //     <div className="mt-3" style={{ display: "flex", justifyContent: "space-between" }}>
//           //         <CButton color="secondary" onClick={handlePrev}>Previous</CButton>
//           //         <CButton color="primary" onClick={handleNext}>Next</CButton>
//           //     </div>
//           // </div>
//           <>
//             <CForm>
//               <h5 style={{ textAlign: 'center' }}>HISTORY & PHYSCIAL GENERALS COMPLAINT</h5>
//               <hr />

//               <>
//                 <CRow className="mt-4">
//                   <CCol md={12} style={{ textAlign: 'center' }}>
//                     <CFormLabel className="Cform_Title">
//                       <span className="Cform_Title">Family History</span>
//                     </CFormLabel>
//                   </CCol>
//                 </CRow>

//                 <CRow className="mt-4">
//                   <CCol md={4}>
//                     <h6>
//                       <u>Paternal Father</u>
//                     </h6>
//                   </CCol>
//                   <CCol md={8}>
//                     {/* <CFormLabel className="Cform_SubTitle">
//                     <b>Time</b>
//                   </CFormLabel> */}
//                     <div className="checkbox-grid">
//                       <CRow md={8}>
//                         {aLLERGICdata2.FAMILY_HISTORY.Paternal_Father.map((option) => (
//                           <CFormCheck
//                             inline
//                             key={option}
//                             value={option}
//                             label={option}
//                             checked={formData.FAMILY.Paternal_Father.includes(option)}
//                             onChange={(event) =>
//                               handleCheckboxChange(event, 'FAMILY', 'Paternal_Father')
//                             }
//                           />
//                         ))}
//                       </CRow>
//                     </div>
//                   </CCol>
//                 </CRow>
//                 <CRow className="mt-4">
//                   <CCol md={4}>
//                     <h6 className="pb-4">
//                       <u>Grand Father</u>
//                     </h6>
//                   </CCol>
//                   <CCol md={4}>
//                     <div className="checkbox-grid">
//                       <CRow md={8}>
//                         {aLLERGICdata2.FAMILY_HISTORY.Grand_Father.map((option) => (
//                           <CFormCheck
//                             inline
//                             key={option}
//                             value={option}
//                             label={option}
//                             checked={formData.FAMILY.Grand_Father.includes(option)}
//                             onChange={(event) =>
//                               handleCheckboxChange(event, 'FAMILY', 'Grand_Father')
//                             }
//                           />
//                         ))}
//                       </CRow>
//                     </div>
//                   </CCol>
//                 </CRow>
//                 <CRow className="mt-4">
//                   <CCol md={4}>
//                     <h6 className="pb-4">
//                       <u>Grand Mother</u>
//                     </h6>
//                   </CCol>
//                   <CCol md={8}>
//                     <div className="checkbox-grid">
//                       <CRow md={8}>
//                         {aLLERGICdata2.FAMILY_HISTORY.Grand_Mother.map((option) => (
//                           <CFormCheck
//                             inline
//                             key={option}
//                             value={option}
//                             label={option}
//                             checked={formData.FAMILY.Grand_Mother.includes(option)}
//                             onChange={(event) =>
//                               handleCheckboxChange(event, 'FAMILY', 'Grand_Mother')
//                             }
//                           />
//                         ))}
//                       </CRow>
//                     </div>
//                   </CCol>
//                 </CRow>
//                 <CRow className="mt-4">
//                   <CCol md={4}>
//                     <h6 className="pb-4">
//                       {' '}
//                       <u>Maternal</u>
//                     </h6>
//                   </CCol>
//                   <CCol md={8}>
//                     <div className="checkbox-grid">
//                       <CRow md={8}>
//                         {aLLERGICdata2.FAMILY_HISTORY.Maternal.map((option) => (
//                           <CFormCheck
//                             inline
//                             key={option}
//                             value={option}
//                             label={option}
//                             checked={formData.FAMILY.Maternal.includes(option)}
//                             onChange={(event) => handleCheckboxChange(event, 'FAMILY', 'Maternal')}
//                           />
//                         ))}
//                       </CRow>
//                     </div>
//                   </CCol>
//                 </CRow>

//                 <CRow className="mt-4">
//                   <CCol md={4}>
//                     <h6 className="pb-4">
//                       {' '}
//                       <u>Mother</u>
//                     </h6>
//                   </CCol>
//                   <CCol md={8}>
//                     <div className="checkbox-grid">
//                       <CRow md={8}>
//                         {aLLERGICdata2.FAMILY_HISTORY.Mother.map((option) => (
//                           <CFormCheck
//                             inline
//                             key={option}
//                             value={option}
//                             label={option}
//                             checked={formData.FAMILY.Mother.includes(option)}
//                             onChange={(event) => handleCheckboxChange(event, 'FAMILY', 'Mother')}
//                           />
//                         ))}
//                       </CRow>
//                     </div>
//                   </CCol>
//                 </CRow>
//               </>

//               {/* //2nd Complaint */}
//               <>
//                 <CRow className="mt-4">
//                   <CCol md={4}>
//                     <h6 className="pb-4">
//                       <u>Histoy Of Any Other Illness</u>
//                     </h6>
//                   </CCol>
//                   <CCol md={8}>
//                     {/* <CFormLabel className="Cform_SubTitle">
//                     <b>Time</b>
//                   </CFormLabel> */}
//                     <div className="checkbox-grid">
//                       <CRow md={8}>
//                         {aLLERGICdata2.HISTORY_OF_ANY_OTHER_ILLNESS.map((option) => (
//                           <CFormCheck
//                             inline
//                             key={option}
//                             value={option}
//                             label={option}
//                             checked={formData.FAMILY.History_Illness.includes(option)}
//                             onChange={(event) =>
//                               handleCheckboxChange(event, 'FAMILY', 'History_Illness')
//                             }
//                           />
//                         ))}
//                       </CRow>
//                     </div>
//                   </CCol>
//                 </CRow>
//                 <CRow className="mt-4">
//                   <CCol md={4}>
//                     <h6 className="pb-4">
//                       <u>Any Treatment History For Same Diease</u>
//                     </h6>
//                   </CCol>
//                   <CCol md={8}>
//                     <div className="checkbox-grid">
//                       <CRow md={8}>
//                         {aLLERGICdata2.HISTORY_OF_ANY_OTHER_ILLNESS.filter(
//                           (option) =>
//                             option !== 'Allopathy-years' &&
//                             option !== 'Ayurvedic-Years' &&
//                             option !== 'Homeopathy-Years',
//                         ).map((option) => (
//                           <CFormCheck
//                             inline
//                             key={option}
//                             value={option}
//                             label={option}
//                             checked={formData.FAMILY.History_Disease.includes(option)}
//                             onChange={(event) =>
//                               handleCheckboxChange(event, 'FAMILY', 'History_Disease')
//                             }
//                           />
//                         ))}
//                       </CRow>
//                     </div>
//                   </CCol>
//                 </CRow>
//                 {/* Allopathy Years Input */}
//                 <CRow>
//                   <CCol md={4}></CCol>
//                   <CCol md={4} className="mt-1">
//                     <CFormLabel htmlFor="Allopathy-years">Allopathy-Years</CFormLabel>
//                   </CCol>
//                   <CCol md={4}>
//                     <CFormInput
//                       type="text"
//                       id="Allopathy-years"
//                       value={formData.FAMILY.Allopathy_Years || ''}
//                       onChange={(event) => handleTextbox(event, 'FAMILY', 'Allopathy_Years')}
//                       placeholder="Enter years"
//                     />
//                   </CCol>
//                 </CRow>
//                 <CRow>
//                   <CCol md={4}></CCol>
//                   <CCol md={4}>
//                     <CFormLabel htmlFor="Homeopathy_Years">Homeopathy-Years</CFormLabel>
//                   </CCol>
//                   <CCol md={4}>
//                     <CFormInput
//                       type="text"
//                       id="Homeopathy_Years"
//                       value={formData.FAMILY.Homeopathy_Years || ''}
//                       onChange={(event) => handleTextbox(event, 'FAMILY', 'Homeopathy_Years')}
//                       placeholder="Enter years"
//                     />
//                   </CCol>
//                 </CRow>
//                 <CRow>
//                   <CCol md={4}></CCol>
//                   <CCol md={4}>
//                     <CFormLabel htmlFor="Ayurvedic_Years">Ayurvedic - Years</CFormLabel>
//                   </CCol>
//                   <CCol md={4}>
//                     <CFormInput
//                       type="text"
//                       id="Ayurvedic_Years"
//                       value={formData.FAMILY.Ayurvedic_Years || ''}
//                       onChange={(event) => handleTextbox(event, 'FAMILY', 'Ayurvedic_Years')}
//                       placeholder="Enter years"
//                     />
//                   </CCol>
//                 </CRow>
//                 <CRow className="mt-5">
//                   <CCol md={4}>
//                     <h6 className="pb-4">
//                       <u>Any Other Current Illness</u>
//                     </h6>
//                   </CCol>
//                   <CCol md={8}>
//                     <div className="checkbox-grid">
//                       <CRow md={8}>
//                         {aLLERGICdata2.HISTORY_OF_ANY_OTHER_ILLNESS.map((option) => (
//                           <CFormCheck
//                             inline
//                             key={option}
//                             value={option}
//                             label={option}
//                             checked={formData.FAMILY.Current_Illness.includes(option)}
//                             onChange={(event) =>
//                               handleCheckboxChange(event, 'FAMILY', 'Current_Illness')
//                             }
//                           />
//                         ))}
//                       </CRow>
//                     </div>
//                   </CCol>
//                 </CRow>
//                 <hr />
//                 <CRow className="mt-4">
//                   <CCol md={12} style={{ textAlign: 'center' }}>
//                     <CFormLabel className="Cform_Title">
//                       <span className="Cform_Title">PHYSICAL GENERALS</span>
//                     </CFormLabel>
//                   </CCol>
//                 </CRow>
//                 <CRow className="mt-4">
//                   <CCol md={4}>
//                     <h6 className="pb-4">
//                       {' '}
//                       <u>Appetite</u>
//                     </h6>
//                   </CCol>
//                   <CCol md={8}>
//                     <div className="checkbox-grid">
//                       <CRow md={8}>
//                         {aLLERGICdata2.PHYSICAL_GENERALS.Appetite.map((option) => (
//                           <CFormCheck
//                             inline
//                             key={option}
//                             value={option}
//                             label={option}
//                             checked={formData.PHYSICAL_GENERALS.Appetite.includes(option)}
//                             onChange={(event) =>
//                               handleCheckboxChange(event, 'PHYSICAL_GENERALS', 'Appetite')
//                             }
//                           />
//                         ))}
//                       </CRow>
//                     </div>
//                   </CCol>
//                 </CRow>
//                 <CRow className="mt-4">
//                   <CCol md={4}>
//                     <h6 className="pb-4">
//                       <u>Thirst</u>
//                     </h6>
//                   </CCol>
//                   <CCol md={4}>
//                     <div className="checkbox-grid">
//                       <CRow md={8}>
//                         {aLLERGICdata2.PHYSICAL_GENERALS.Thirst.map((option) => (
//                           <CFormCheck
//                             inline
//                             key={option}
//                             value={option}
//                             label={option}
//                             checked={formData.PHYSICAL_GENERALS.Thirst.includes(option)}
//                             onChange={(event) =>
//                               handleCheckboxChange(event, 'PHYSICAL_GENERALS', 'Thirst')
//                             }
//                           />
//                         ))}
//                       </CRow>
//                     </div>
//                   </CCol>
//                 </CRow>
//                 <CRow className="mt-4">
//                   <CCol md={4}>
//                     <h6 className="pb-4">
//                       {' '}
//                       <u>Urine</u>
//                     </h6>
//                   </CCol>
//                   <CCol md={8}>
//                     <div className="checkbox-grid">
//                       <CRow md={8}>
//                         {aLLERGICdata2.PHYSICAL_GENERALS.Urine.filter(
//                           (option) => option !== 'Day_time' && option !== 'Night_Time ',
//                         ).map((option) => (
//                           <CFormCheck
//                             inline
//                             key={option}
//                             value={option}
//                             label={option}
//                             checked={formData.PHYSICAL_GENERALS.Urine.includes(option)}
//                             onChange={(event) =>
//                               handleCheckboxChange(event, 'PHYSICAL_GENERALS', 'Urine')
//                             }
//                           />
//                         ))}
//                       </CRow>
//                       <CCol md={4}></CCol>
//                       <CCol md={4}>
//                         <CFormLabel htmlFor="Day_time">Day Time</CFormLabel>
//                       </CCol>
//                       <CCol md={4}>
//                         <CFormSelect
//                           id="Day_time"
//                           value={formData.PHYSICAL_GENERALS.Day_Time}
//                           onChange={(event) =>
//                             handleDropdownChange(event, 'PHYSICAL_GENERALS', 'Urine')
//                           }
//                         >
//                           <option value="">Select time</option>
//                           {Array.from({ length: 6 }, (_, i) => (
//                             <option key={i} value={i}>
//                               {i}
//                             </option>
//                           ))}
//                         </CFormSelect>
//                       </CCol>

//                       <CCol md={4}>
//                         <CFormLabel htmlFor="Night_Time">Night Time</CFormLabel>
//                       </CCol>
//                       <CCol md={4}>
//                         <CFormSelect
//                           id="Night_Time"
//                           value={formData.PHYSICAL_GENERALS.Night_Time}
//                           onChange={(event) =>
//                             handleDropdownChange(event, 'PHYSICAL_GENERALS', 'Urine')
//                           }
//                         >
//                           <option value="">Select time</option>
//                           {Array.from({ length: 6 }, (_, i) => (
//                             <option key={i} value={i}>
//                               {i}
//                             </option>
//                           ))}
//                         </CFormSelect>
//                       </CCol>
//                     </div>
//                   </CCol>
//                   <CCol md={4} className="mt-5">
//                     <h6 className="pb-4">
//                       {' '}
//                       <u>Stoop</u>
//                     </h6>
//                   </CCol>
//                   <CCol md={8} className="mt-5">
//                     <div className="checkbox-grid">
//                       <CRow md={8}>
//                         {aLLERGICdata2.PHYSICAL_GENERALS.Stoop.filter(
//                           (option) => option !== 'Time',
//                         ).map((option) => (
//                           <CFormCheck
//                             inline
//                             key={option}
//                             value={option}
//                             label={option}
//                             checked={formData.PHYSICAL_GENERALS.Stoop.includes(option)}
//                             onChange={(event) =>
//                               handleCheckboxChange(event, 'PHYSICAL_GENERALS', 'Stoop')
//                             }
//                           />
//                         ))}
//                       </CRow>
//                       <CCol md={4}></CCol>
//                       <CCol md={4}>
//                         <CFormLabel htmlFor="Time">Time</CFormLabel>
//                       </CCol>
//                       <CCol md={4}>
//                         <CFormSelect
//                           id="Time"
//                           value={formData.PHYSICAL_GENERALS.Time}
//                           onChange={(event) =>
//                             handleDropdownChange(event, 'PHYSICAL_GENERALS', 'Stoop')
//                           }
//                         >
//                           <option value="">Select time</option>
//                           {Array.from({ length: 6 }, (_, i) => (
//                             <option key={i} value={i}>
//                               {i}
//                             </option>
//                           ))}
//                         </CFormSelect>
//                       </CCol>
//                     </div>
//                   </CCol>
//                 </CRow>
//                 <CRow className="mt-4">
//                   <CCol md={4}>
//                     <h6 className="pb-4">
//                       {' '}
//                       <u>Sleep</u>
//                     </h6>
//                   </CCol>
//                   <CCol md={8}>
//                     <div className="checkbox-grid">
//                       <CRow md={8}>
//                         {aLLERGICdata2.PHYSICAL_GENERALS.Sleep.map((option) => (
//                           <CFormCheck
//                             inline
//                             key={option}
//                             value={option}
//                             label={option}
//                             checked={formData.PHYSICAL_GENERALS.Sleep.includes(option)}
//                             onChange={(event) =>
//                               handleCheckboxChange(event, 'PHYSICAL_GENERALS', 'Sleep')
//                             }
//                           />
//                         ))}
//                       </CRow>
//                     </div>
//                   </CCol>
//                   <CCol md={4} className="mt-5">
//                     <h6 className="pb-4">
//                       {' '}
//                       {/* jata da */}
//                       <u>Desires </u>
//                     </h6>
//                   </CCol>
//                   <CCol md={8} className="mt-5">
//                     <div className="dropdown-grid">
//                       <CRow md={8}>
//                         {aLLERGICdata2.PHYSICAL_GENERALS.Desires.map(
//                           (
//                             option,
//                             index, // Add index to map function
//                           ) => (
//                             <CCol md={4} key={index}>
//                               {' '}
//                               {/* Use index as key */}
//                               <CFormLabel htmlFor={`desire-${index}`}>{option}</CFormLabel>
//                               <br></br>
//                               <CRow md={2}>
//                                 {' '}
//                                 <CFormSelect
//                                   id={`desire-${index}`} // Adjusted to match the format
//                                   value={formData.PHYSICAL_GENERALS.Desires[index] || ''} // Ensure value is correctly fetched from formData
//                                   onChange={
//                                     (event) =>
//                                       handleDropdownChange(
//                                         event,
//                                         'PHYSICAL_GENERALS',
//                                         'Desires',
//                                         index,
//                                       ) // Pass 'Desires' and index for correct handling
//                                   }
//                                 >
//                                   <option value="">Select</option>
//                                   <option value="+1">+1</option>
//                                   <option value="+2">+2</option>
//                                   <option value="+3">+3</option>
//                                 </CFormSelect>
//                               </CRow>
//                             </CCol>
//                           ),
//                         )}
//                       </CRow>
//                     </div>
//                   </CCol>
//                 </CRow>
//                 <CRow className="mt-4">
//                   <CCol md={4}>
//                     <h6 className="pb-4">
//                       {' '}
//                       <u>Tongue</u>
//                     </h6>
//                   </CCol>
//                   <CCol md={8}>
//                     <div className="checkbox-grid">
//                       <CRow md={8}>
//                         {aLLERGICdata2.PHYSICAL_GENERALS.Tongue.map((option) => (
//                           <CFormCheck
//                             inline
//                             key={option}
//                             value={option}
//                             label={option}
//                             checked={formData.PHYSICAL_GENERALS.Tongue.includes(option)}
//                             onChange={(event) =>
//                               handleCheckboxChange(event, 'PHYSICAL_GENERALS', 'Tongue')
//                             }
//                           />
//                         ))}
//                       </CRow>
//                     </div>
//                   </CCol>
//                   <CCol md={4} className="mt-4">
//                     <h6 className="pb-4">
//                       <u>Thermals</u>
//                     </h6>
//                   </CCol>
//                   <CCol md={8} className="mt-4">
//                     <div className="dropdown-grid">
//                       <CRow md={8}>
//                         {aLLERGICdata2.PHYSICAL_GENERALS.Thermals.map((option, index) => (
//                           <CCol md={4} key={index}>
//                             <CFormLabel htmlFor={`thermal-${index}`}>{option}</CFormLabel>
//                             <CFormSelect
//                               id={`thermal-${index}`}
//                               value={formData.PHYSICAL_GENERALS.Thermals[index] || ''}
//                               onChange={(event) =>
//                                 handleDropdownChange(event, 'PHYSICAL_GENERALS', 'Thermals', index)
//                               }
//                             >
//                               <option value="">Select</option>
//                               <option value="+1">+1</option>
//                               <option value="+2">+2</option>
//                               <option value="+3">+3</option>
//                             </CFormSelect>
//                           </CCol>
//                         ))}
//                       </CRow>
//                     </div>
//                   </CCol>
//                 </CRow>
//                 <CRow className="mt-4">
//                   {/* <CCol md={4}>
//                     <h6 className="pb-4" >
//                       {' '}
//                       <u>Perspiration</u>
//                     </h6>
//                     </CCol>
//                     <CCol md={8}>
//                     <div className="checkbox-grid">
//                     <CRow md={8}>   {aLLERGICdata2.PHYSICAL_GENERALS.Perspiration.map((option) => (
//                         <CFormCheck
//                           inline
//                           key={option}
//                           value={option}
//                           label={option}
//                           checked={formData.PHYSICAL_GENERALS.Perspiration.includes(option)}
//                           onChange={(event) =>
//                             handleCheckboxChange(event, 'PHYSICAL_GENERALS', 'Perspiration')
//                           } // onChange={handleCheckboxChange}
//                         />
//                       ))}
//                         </CRow>
//                     </div>
//                   </CCol> */}
//                 </CRow>
//                 <CRow className="mt-4">
//                   <CCol md={4}>
//                     <h6 className="pb-4">
//                       {' '}
//                       <u>Addiction</u>
//                     </h6>
//                   </CCol>
//                   <CCol md={8}>
//                     <div className="checkbox-grid">
//                       <CRow md={8}>
//                         {aLLERGICdata2.PHYSICAL_GENERALS.Addiction.map((option) => (
//                           <CFormCheck
//                             inline
//                             key={option}
//                             value={option}
//                             label={option}
//                             checked={formData.PHYSICAL_GENERALS.Addiction.includes(option)}
//                             onChange={(event) =>
//                               handleCheckboxChange(event, 'PHYSICAL_GENERALS', 'Addiction')
//                             } // onChange={handleCheckboxChange}
//                           />
//                         ))}
//                       </CRow>
//                     </div>
//                   </CCol>
//                 </CRow>

//                 <CRow className="mt-4">
//                   <CCol md={4}>
//                     <h6 className="pb-4">
//                       {' '}
//                       <u>Mental Generals</u>
//                     </h6>
//                   </CCol>
//                   <CCol md={8}>
//                     <div className="checkbox-grid">
//                       <CRow md={8}>
//                         {aLLERGICdata2?.PHYSICAL_GENERALS?.mental_Generals.map((option) => (
//                           <CFormCheck
//                             inline
//                             key={option}
//                             value={option}
//                             label={option}
//                             checked={formData.PHYSICAL_GENERALS.mental_Generals.includes(option)}
//                             onChange={(event) =>
//                               handleCheckboxChange(event, 'PHYSICAL_GENERALS', 'mental_Generals')
//                             }
//                           />
//                         ))}
//                       </CRow>
//                     </div>
//                   </CCol>
//                 </CRow>
//               </>

//               <div className="mt-3" style={{ display: 'flex', justifyContent: 'space-between' }}>
//                 <CButton color="secondary" onClick={handlePrev}>
//                   Previous
//                 </CButton>
//                 <CButton color="primary" onClick={handleNext}>
//                   Next
//                 </CButton>
//               </div>
//             </CForm>
//           </>
//         )
//       case 3:
//         return (
//           <>
//             {disease == 'FOR ALLERGIC RHINITIS' ? (
//               <CForm>
//                 <h5>ADVICE & DIAGNOSIS</h5>
//                 <hr />
//                 <>
//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         <u>Advice</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={8}>
//                       {/* <CFormLabel className="Cform_SubTitle">
//                     <b>Time</b>
//                   </CFormLabel> */}
//                       <div className="checkbox-grid">
//                         <CRow md={8}>
//                           {aLLERGICdata3.Advice.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.Advice.includes(option)}
//                               onChange={(event) => handleCheckboxChange(event, 'Advice')}
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                   </CRow>
//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         <u>Diagnosis</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={4}>
//                       <div className="checkbox-grid">
//                         <CRow md={8}>
//                           {aLLERGICdata3.Diagnosis.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.Diagnosis.includes(option)}
//                               onChange={(event) => handleCheckboxChange(event, 'Diagnosis')}
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                   </CRow>
//                 </>

//                 <div className="mt-3" style={{ display: 'flex', justifyContent: 'space-between' }}>
//                   <CButton color="secondary" onClick={handlePrev}>
//                     Previous
//                   </CButton>
//                   <CButton color="primary" onClick={handleNext}>
//                     Next
//                   </CButton>
//                 </div>
//               </CForm>
//             ) : disease == 'LEUCORRHEA' ? (
//               <CForm>
//                 <h5 style={{ textAlign: 'center' }}>ADVICE & DIAGNOSIS</h5>
//                 <hr />
//                 <>
//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         <u>Advice</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={8}>
//                       {/* <CFormLabel className="Cform_SubTitle">
//                   <b>Time</b>
//                 </CFormLabel> */}
//                       <div className="checkbox-grid">
//                         <CRow md={8}>
//                           {lEUCORRHEAdata3.Advice.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.Advice.includes(option)}
//                               onChange={(event) => handleCheckboxChange(event, 'Advice')}
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                   </CRow>
//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         <u>Diagnosis</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={8}>
//                       <div className="checkbox-grid">
//                         <CRow md={8}>
//                           {lEUCORRHEAdata3.Diagnosis.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.Diagnosis.includes(option)}
//                               onChange={(event) => handleCheckboxChange(event, 'Diagnosis')}
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                   </CRow>
//                 </>

//                 <div className="mt-3" style={{ display: 'flex', justifyContent: 'space-between' }}>
//                   <CButton color="secondary" onClick={handlePrev}>
//                     Previous
//                   </CButton>
//                   <CButton color="primary" onClick={handleNext}>
//                     Next
//                   </CButton>
//                 </div>
//               </CForm>
//             ) : disease == 'MIGRAINE' ? (
//               <CForm>
//                 <h5 style={{ textAlign: 'center' }}>ADVICE & DIAGNOSIS </h5>
//                 <hr />
//                 <>
//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         <u>Advice</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={8}>
//                       {/* <CFormLabel className="Cform_SubTitle">
//                 <b>Time</b>
//               </CFormLabel> */}
//                       <div className="checkbox-grid">
//                         <CRow md={8}>
//                           {mIGRAINEdata3.Advice.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.Advice.includes(option)}
//                               onChange={(event) => handleCheckboxChange(event, 'Advice')}
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                   </CRow>{' '}
//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         <u>Diagnosis</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={8}>
//                       <div className="checkbox-grid">
//                         <CRow md={8}>
//                           {mIGRAINEdata3.Diagnosis.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.Diagnosis.includes(option)}
//                               onChange={(event) => handleCheckboxChange(event, 'Diagnosis')}
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                   </CRow>
//                 </>

//                 <div className="mt-3" style={{ display: 'flex', justifyContent: 'space-between' }}>
//                   <CButton color="secondary" onClick={handlePrev}>
//                     Previous
//                   </CButton>
//                   <CButton color="primary" onClick={handleNext}>
//                     Next
//                   </CButton>
//                 </div>
//               </CForm>
//             ) : disease == 'PILES OR FISTULA OR FISSURES' ? (
//               <CForm>
//                 <h5 style={{ textAlign: 'center' }}>ADVICE & DIAGNOSIS</h5>
//                 <hr />
//                 <>
//                   <CRow className="mt-4">
//                     <CCol md={4}>
//                       <h6 className="pb-4">
//                         <u>Advice</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={8}>
//                       {/* <CFormLabel className="Cform_SubTitle">
//                   <b>Time</b>
//                 </CFormLabel> */}
//                       <div className="checkbox-grid">
//                         <CRow md={8}>
//                           {pilesdata3.ADVICE.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.Advice.includes(option)}
//                               onChange={(event) => handleCheckboxChange(event, 'Advice')}
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>

//                     <CCol md={4} className="mt-4">
//                       <h6 className="pb-4">
//                         <u>Diagnosis</u>
//                       </h6>
//                     </CCol>
//                     <CCol md={4}>
//                       <div className="checkbox-grid">
//                         <CRow md={8} className="mt-4">
//                           {pilesdata3.DIAGNOSIS.map((option) => (
//                             <CFormCheck
//                               inline
//                               key={option}
//                               value={option}
//                               label={option}
//                               checked={formData.Diagnosis.includes(option)}
//                               onChange={(event) => handleCheckboxChange(event, 'Diagnosis')}
//                             />
//                           ))}
//                         </CRow>
//                       </div>
//                     </CCol>
//                   </CRow>
//                 </>

//                 <div className="mt-3" style={{ display: 'flex', justifyContent: 'space-between' }}>
//                   <CButton color="secondary" onClick={handlePrev}>
//                     Previous
//                   </CButton>
//                   <CButton color="primary" onClick={handleNext}>
//                     Next
//                   </CButton>
//                 </div>
//               </CForm>
//             ) : null}
//           </>
//         )

//       case 4:
//         return (
//           <CForm>
//             <h5 style={{ textAlign: 'center' }}>PREVIEW</h5>
//             <hr />
//             <CRow className="mt-4">
//               <div>
//                 <DataDisplay data={formData} />
//               </div>
//               <div>
//                 {row.length > 0 ? (
//                   <ul>
//                     {row.map((rowItem) => (
//                       <li key={rowItem.product_id}>
//                         <strong>{rowItem.product_name}</strong> - {rowItem.description} - Time:{' '}
//                         {qty[rowItem.product_id] ? qty[rowItem.product_id] : 'Not specified'}
//                       </li>
//                     ))}
//                   </ul>
//                 ) : (
//                   <p></p>
//                 )}
//               </div>
//             </CRow>

//             <div className="mt-5" style={{ display: 'flex', justifyContent: 'space-between' }}>
//               <CButton
//                 color="secondary"
//                 onClick={() => {
//                   handlePrev()
//                   setRow([])
//                   setQty({})
//                 }}
//               >
//                 Previous
//               </CButton>
//               <CButton color="primary" onClick={handleNext}>
//                 Next
//               </CButton>
//             </div>
//           </CForm>
//         )

//       case 5:
//         return (
//           <CForm>
//             <h5 style={{ textAlign: 'center' }}>PRESCRIPTION</h5>
//             <hr />
//             <CRow className="mt-4">
//               <CCol md={7}></CCol>
//               <CCol md={5}>
//                 <CFormInput
//                   type="text"
//                   placeholder="Search for medicine names"
//                   value={searchValue}
//                   onChange={(e) => handleSearch(e.target.value)}
//                 />
//               </CCol>
//             </CRow>

//             <CRow className="mt-4">
//               <CCol md={12}>
//                 <div>
//                   <Table
//                     rowSelection={{
//                       type: 'checkbox',
//                       ...rowSelection,
//                     }}
//                     columns={columns1}
//                     dataSource={filteredData.map((item) => ({
//                       ...item,
//                       key: item.product_id, // Ensure the key is `product_id`
//                     }))}
//                   />
//                 </div>
//               </CCol>
//             </CRow>

//             {/* <div className="mt-3" style={{ display: 'flex', justifyContent: 'space-between' }}>
//               <CButton
//                 color="secondary"
//                 onClick={() => {
//                   handlePrev()
//                 }}
//               >
//                 Previous
//               </CButton>
//               <CButton color="primary" onClick={handleNext}>
//                 Next
//               </CButton>
//             </div> */}

//             <>
//               <h5 style={{ textAlign: 'center' }}>PREVIEW</h5>
//               <hr />
//               <>
//                 <CRow className="mt-4">
//                   <div>
//                     {/* <h1></h1> */}
//                     <DataDisplay data={formData} />
//                   </div>
//                   <div>
//                     <h3>PRESCRIPTION</h3>
//                     {row.length > 0 ? (
//                       <ul>
//                         {row.map((rowItem) => (
//                           <li key={rowItem.product_id}>
//                             <strong>{rowItem.product_name}</strong> - {rowItem.description} - Select
//                             Time:{' '}
//                             {qty[rowItem.product_id] ? qty[rowItem.product_id] : 'Not specified'}
//                           </li>
//                         ))}
//                       </ul>
//                     ) : (
//                       <p>No prescription selected</p>
//                     )}
//                   </div>
//                 </CRow>
//               </>

//               <div className="mt-5" style={{ display: 'flex', justifyContent: 'space-between' }}>
//                 <CButton
//                   color="secondary"
//                   onClick={() => {
//                     handlePrev()
//                     setRow([])
//                     setQty('')
//                   }}
//                 >
//                   Previous
//                 </CButton>

//                 <CButton color="primary" onClick={() => handleSubmit()}>
//                   Update
//                 </CButton>
//               </div>
//             </>
//           </CForm>
//         )

//       default:
//         return null
//     }
//   }

//   const renderStepBar = () => {
//     return (
//       <div className="step-bar">
//         {[1, 2, 3, 4, 5].map((e) => (
//           <div key={e} className={`step ${step === e ? 'active' : ''}`}>
//             {e}
//           </div>
//         ))}
//       </div>
//     )
//   }

//   return (
//     <div className="mx-2 py-5">
//       <ToastContainer />
//       {!loading && (
//         <>
//           {renderStepBar()}
//           {renderStepContent()}
//         </>
//       )}
//     </div>
//   )
// }

// export default AddDisease
// //