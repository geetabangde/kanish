import React, { useEffect, useState } from 'react'
import {
  CButton,
  CForm,
  CFormInput,
  CFormLabel,
  CCol,
  CRow,
  CFormCheck,
  CFormSelect,
  CFormTextarea,
} from '@coreui/react'
import { Divider, Radio, Table } from 'antd'
import axios from 'axios'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import './Case.css'
import { useLocation } from 'react-router-dom'
const AddDisease = ({ visible, onClose }) => {
  const token = localStorage.getItem('token')
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [formData, setFormData] = useState({
    ALERRGIC_RHINITIS_since: [],
    Leucorrhea_Since_Mouth: [],
    Headache_Since: [],
    Piles_since: [],
    Fistula_since: [],
    Fissures_since: [],
    NOSE_COMPLAINTS: [],
    EYE_COMPLAINTS: [],
    THROAT_COMPLAINTS: [],

    Nose_Aggravation: {
      Time: [],
      Season: [],
    },

    miscellaneous: [],
    Amelioration: {
      Time: [],
      Season: [],
      miscellaneous: [],
    },
    Loction: {
      Temple: [],
      Supra_orbital: [],
      frontal: [],
      miscellaneous: [],
      Vertex: [],
      Occipital: [],
      Both_Side: [],
      Whole_Head: [],
      Spinal_and_Cervical: [],
    },

    SENSATION: [],
    DISCHARGES: [],
    Pain: [],
    swelling: [],
    Itching: [],
    Protruding: [],
    EYE: {
      Lacrimation: [],
      miscellaneous: [],
      Amelioration: [],
      Redness_of_eys: [],
      Modality: [],
    },

    Eye_Aggravation: {
      Time: [],
      Season: [],
    },

    THROAT: {
      Throat_complaint: [],
      Pain: [],
      Discharges: [],
      Sides: [],
      miscellaneous: [],
      Ameloration: [],
    },
    THROAT_Aggravation: {
      Time: [],
      Season: [],
    },
    THROAT_Amelioration: {
      Time: [],
      Season: [],
    },
    BREATH: {
      modalities: [],
      miscellaneous: [],
    },
    BREATH_Aggravation: {
      Time: [],
      Season: [],
    },
    BREATH_Amelioration: {
      Time: [],
      Season: [],
    },

    EAR: {
      Pain: [],
      Deafness: [],
      Tinnitus: [],
      Discharge: [],
    },
    HEADACHE: [],
    // CONCOMITANTS: [],

    TYPE_OF_LEUCORAHEA: [],

    MODALITIES: {
      After_menses: [],
      modalities: [],
    },
    MENSES: {
      Blood: [],
      Flow: [],
      Day_cycle: [],
    },

    Causes: [],

    modalities: {
      AGGRAVATIONS: [],
      AGGRAVATIONS_Time: [],
      AMELIORATIONS: [],
      AMELIORATIONS_Time: [],
      CONCOMITANTS: [],
      CONCOMITANTS_Ear: [],
      CONCOMITANTS_Eyes: [],

      STOOLS: [],
    },

    SYMPTOMS: {
      Pain: [],
      Bleeding: [],
      Burning: [],
      Protruding: [],
      Discharge: [],
      swelling: [],
      tching: [],
      Itching: [],
    },
    // mmmm
    ModalitieS: {
      Aggravations: [],
      Ameliorations: [],
    },

    Other_Complaints: {
      Pain: [],
    },
    CONCOMITANTS: [],
    STOOLS: [],
    FAMILY: {
      Paternal_Father: [],
      Father: [],
      Paternal_Grand_Father: [],
      Paternal_Grand_Mother: [],
      Mother: [],

      Maternal_Grand_Father: [],
      Maternal_Grand_Mother: [],
      Maternal: [],
      Siblings_Brother: [],
      Siblings_sister: [],
      Current_Illness: [],
      History_Disease: [],
      History_Illness: [],
    },
    PHYSICAL_GENERALS: {
      Addiction: [],
      Appetite: [],
      Desires: [],
      Periphotons: [],
      Sleep: [],
      Stoop: [],
      Stools: [],
      Thermals: [],
      Thirst: [],
      Tongue: [],
      Perspirations: [],
      Perspiration_Stains: [],
      Perspiration_Location: [],
      Urine: [],
      mental_Generals: [],
    },
    Ameliorations: [],
    Advice: [],
    Diagnosis: [],
    Description: '', // <-- ✅ add this
  })

  const [aLLERGICdata, setALLERGICData] = useState([])
  const [searchValue, setSearchValue] = useState('')
  const [selectedPeriods, setSelectedPeriods] = useState({})
  const [aLLERGICdata2, setALLERGICData2] = useState([])
  const [aLLERGICdata3, setALLERGICData3] = useState([])
  const [lEUCORRHEAdata, setLEUCORRHEAData] = useState([])
  const [lEUCORRHEAdata2, setLEUCORRHEAData2] = useState([])
  const [lEUCORRHEAdata3, setLEUCORRHEAData3] = useState([])
  const [mIGRAINEdata, setMIGRAINEData] = useState([])
  const [pilesdata, setPILESData] = useState([])
  const [pilesdata3, setPILESData3] = useState([])
  const [mIGRAINEdata2, setMIGRAINEData2] = useState([])
  const [row, setRow] = useState([])
  const [mIGRAINEdata3, setMIGRAINEData3] = useState([])
  const [tableData, setTableData] = useState([])
  const [filteredData, setFilteredData] = useState([])
  const [qty, setQty] = useState([])
  const [forceRender, setForceRender] = useState(false)

  const placeholderMap = {
    'Homeopathy-Years': 'Enter Homeopathy years',
    'Ayurvedic-Years': 'Enter Ayurvedic years',
    'Allopathy-Years': 'Enter Allopathy years',
  }
  console.log(lEUCORRHEAdata)

  // const handleTimeChange = (e, productId) => {
  //   const newQty = e.target.value

  //   // Update qty state based on productId
  //   setQty((prevQty) => ({
  //     ...prevQty,
  //     [productId]: newQty,
  //   }))
  // }
  const handleCheckboxChang = (e, productId, time) => {
    setQty((prevQty) => {
      const selectedTimes = prevQty[productId] || []

      // If the checkbox is checked, add the time to the selectedTimes array, otherwise remove it
      const updatedTimes = e.target.checked
        ? [...selectedTimes, time] // Add time if checked
        : selectedTimes.filter((t) => t !== time) // Remove time if unchecked

      return {
        ...prevQty,
        [productId]: updatedTimes,
      }
    })
  }

  const handleCheckboxChangess = (e, productId, time) => {
    setQty((prevQty) => {
      const selectedTimes = prevQty[productId] || [] // Get current selected times for the product

      // Update the selected times based on the checkbox state
      const updatedTimes = e.target.checked
        ? [...new Set([...selectedTimes, time])] // Add time if checked and ensure no duplicates
        : selectedTimes.filter((t) => t !== time) // Remove time if unchecked

      // Return the new state with the updated selected times for the product
      return {
        ...prevQty,
        [productId]: updatedTimes,
      }
    })
  }

  const handleDeleteRow = (product_id) => {
    setRow((prevRows) => prevRows.filter((rowItem) => rowItem.product_id !== product_id))
  }

  const rowSelection = {
    onChange: (selectedRowKeys) => {
      console.log(`selectedRowKeys: ${selectedRowKeys}`)

      setRow((prevSelectedRows) => {
        // Create a Set for quick lookup of currently selected keys
        const selectedKeysSet = new Set(selectedRowKeys)

        // Create a Map to store selected rows
        const selectedRowsMap = new Map(prevSelectedRows.map((row) => [row.key, row]))

        // Iterate over all possible rows in your dataSource to check their selection state
        const updatedRows = filteredData
          .map((item) => {
            const isSelected = selectedKeysSet.has(item.product_id) // Check if the row is currently selected
            if (isSelected) {
              // If the row is selected, add or update it in the Map
              selectedRowsMap.set(item.product_id, {
                ...item,
                key: item.product_id,
              })
            } else {
              // If the row is not selected, remove it from the Map
              selectedRowsMap.delete(item.product_id)
            }
            return selectedRowsMap.get(item.product_id) // Return the row, which can be undefined if not selected
          })
          .filter(Boolean) // Filter out any undefined values (unselected rows)

        return Array.from(selectedRowsMap.values()) // Return updated selected rows
      })
    },
    getCheckboxProps: (record) => ({
      disabled: record.name === 'Disabled User',
      name: record.product_name,
    }),
  }

  const columns1 = [
    {
      key: 'product_id',
      title: 'Medicine Name',
      dataIndex: 'product_name',
      render: (text) => <a>{text}</a>,
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: 'Select Time',
      key: 'select_time',
      render: (text, record) => (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
          {['OD', 'BD', 'TDS', 'QD', 'OW'].map((time) => (
            <label key={time}>
              <input
                type="checkbox"
                checked={qty[record.product_id]?.includes(time) || false} // Check if time is selected
                onChange={(e) => handleCheckboxChangess(e, record.product_id, time)} // Handle change
              />
              {time}
            </label>
          ))}
        </div>
      ),
    },
  ]

  const location = useLocation()
  const disease = location?.state.value || ''
  const Enquiry_Id = location?.state.enquiryId
  useEffect(() => {
    fetchData()
    MedicinceData()
  }, [token])
  const fetchData = async () => {
    try {
      const res = await axios.post(
        `${import.meta.env.REACT_APP_API_URL}/disease/miscellaneous`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      )
      console.log('helloooooo', res)
      setALLERGICData(res.data.data.FOR_ALLERGIC_RHINITIS.Page_1)
      setALLERGICData2(res.data.data.FOR_ALLERGIC_RHINITIS.Page_2)
      setALLERGICData3(res.data.data.FOR_ALLERGIC_RHINITIS.Page_3)
      setLEUCORRHEAData(res.data.data.LEUCORRHEA.Page_1)
      // setLEUCORRHEAData2(res.data.data.LEUCORRHEA.Page_2)
      setLEUCORRHEAData3(res.data.data.LEUCORRHEA.Page_3)
      setMIGRAINEData(res.data.data.MIGRAINE.Page_1)
      // setMIGRAINEData2(res.data.data.MIGRAINE.Page_2)
      setMIGRAINEData3(res.data.data.MIGRAINE.Page_3)
      setPILESData(res.data.data.PILES_OR_FISTULA_OR_FISSURES.Page_1)
      setPILESData3(res.data.data.PILES_OR_FISTULA_OR_FISSURES.Page_3)
    } catch (error) {
      setError(error)
    } finally {
      setLoading(false)
    }
  }

  const DataDisplay = ({ data }) => {
    const renderData = (key, value) => {
      if (Array.isArray(value) && value.length > 0) {
        return (
          <div key={key}>
            <h4>{key}</h4>
            <ul>
              {value.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        )
      } else if (typeof value === 'object' && Object.keys(value).length > 0) {
        const nestedItems = Object.entries(value).filter(
          ([, nestedValue]) =>
            (Array.isArray(nestedValue) && nestedValue.length > 0) ||
            (typeof nestedValue === 'object' && Object.keys(nestedValue).length > 0),
        )

        if (nestedItems.length > 0) {
          return (
            <div key={key}>
              <h4>{key}</h4>
              {nestedItems.map(([nestedKey, nestedValue]) => renderData(nestedKey, nestedValue))}
            </div>
          )
        }
      }
      return null
    }

    return <div>{Object.entries(data).map(([key, value]) => renderData(key, value))}</div>
  }

  const MedicinceData = () => {
    axios
      .post(
        `${import.meta.env.REACT_APP_API_URL}/product/list`,

        { search_string: '' },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      )
      .then((res) => {
        const responseData = res.data.data
        setTableData(responseData)
      })
      .catch((error) => {
        console.error('Error fetching data:', error)
      })
  }

  const handleNext = () => {
    setStep(step + 1)
    // window.screenTop(0, 0)
  }
  const handlePrev = () => setStep(step - 1)

  const handleCheckboxChange = (e, category, subcategory) => {
    console.log('event', e)
    console.log('category', category)
    console.log('subcategory', subcategory)

    const { value, checked } = e.target

    setFormData((prevState) => {
      let updatedCategory
      if (subcategory) {
        updatedCategory = {
          ...prevState[category],
          [subcategory]: checked
            ? [...prevState[category][subcategory], value]
            : prevState[category][subcategory].filter((item) => item !== value),
        }
      } else {
        updatedCategory = checked
          ? [...prevState[category], value]
          : prevState[category].filter((item) => item !== value)
      }

      return {
        ...prevState,
        [category]: updatedCategory,
      }
    })
  }

  const handleDropdownChange = (e, category, subcategory, index) => {
    const { value } = e.target // Get the selected value

    setFormData((prevState) => {
      const updatedCategory = {
        ...prevState[category],
        [subcategory]: [...prevState[category][subcategory]], // Copy the current array
      }

      // Update the specific index with the new value
      updatedCategory[subcategory][index] = value

      return {
        ...prevState,
        [category]: updatedCategory, // Update the category with the new value
      }
    })
  }

  const handleTextboxChange = (e, category, subcategory, index, key) => {
    const { value } = e.target // Get the input value

    setFormData((prevState) => {
      const updatedCategory = {
        ...prevState[category], // Spread the current category state
        [subcategory]: [...prevState[category][subcategory]], // Copy the current subcategory array
      }

      // Get the existing value at the specified index
      const existingValue = updatedCategory[subcategory][index]

      // Check if the key is already part of the value
      if (existingValue && existingValue.startsWith(key + ' : ')) {
        // If the key is already part of the value, update only the value part (after the key)
        updatedCategory[subcategory][index] = value
      } else {
        // If the key is not part of the value, concatenate the key and value
        updatedCategory[subcategory][index] = key + ' : ' + value
      }

      return {
        ...prevState,
        [category]: updatedCategory, // Update the category with the new value
      }
    })
  }
  const handleInputChange = (event, index, field) => {
    const { value } = event.target
    setFormData((prevData) => {
      const updatedField = [...prevData[field]]
      updatedField[index] = value
      return {
        ...prevData,
        [field]: updatedField,
      }
    })
  }
  const handleInputChangenew = (event, index, section, field) => {
    const updatedFormData = { ...formData }
    updatedFormData[section][field][index] = event.target.value
    setFormData(updatedFormData)
  }

  const handlePeriodChange = (values, key) => {
    setSelectedPeriods({
      ...selectedPeriods,
      [key]: values,
    })
  }

  useEffect(() => {
    setFilteredData(tableData)
  }, [tableData])
  const handleSearch = (value) => {
    setSearchValue(value)
    const filtered = tableData.filter((item) =>
      item.product_name.toLowerCase().includes(value.toLowerCase()),
    )
    setFilteredData(filtered)
  }
  const handleSubmit = async () => {
    try {
      const drugs = row.map((rowItem, index) => ({
        product_id: rowItem.product_id,
        product_name: rowItem.product_name,
        // select_time: qty[rowItem.product_id],
        select_time: qty[rowItem.product_id] || 'Not specified',
      }))
      axios
        .post(
          `${import.meta.env.REACT_APP_API_URL}/patients/enquiry/symptoms-update`,
          { enquiry_id: Enquiry_Id, enquiry_symptoms: formData },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        )
        .then(() => {
          axios
            .post(
              `${import.meta.env.REACT_APP_API_URL}/patients/enquiry/drugs-update`,
              { enquiry_id: Enquiry_Id, drugs: drugs },
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              },
            )
            .then(() => {
              toast.success('Symtomps & Drugs Updated Successfully')
              // navigate('/#/doctor/newcases')
              window.location.href = '/#/doctor/newcases'
            })
        })
    } catch (error) {
      toast.error('Something Went Wrong')
    }
  }
  console.log('Submitting formData:', formData)

  if (loading) {
    return <div>Loading...</div> // Show a loading indicator while data is being fetched
  }

  if (error) {
    return <div>Error fetching data: {error.message}</div> // error message if the request fails
  }
  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <>
            {disease == 'FOR ALLERGIC RHINITIS' ? (
              <CForm>
                <h5 style={{ textAlign: 'center' }}>PRESENTING COMPLAINT</h5>
                <hr />
                <>
                  <CRow className="mt-5">
                    <CCol md={4}>
                      <CFormLabel className="Cform_Title">
                        <span className="Cform_Title"> Description</span>
                      </CFormLabel>
                    </CCol>
                    <CCol md={4}>
                      <div className="input-grid">
                        <CRow>
                          <CFormTextarea
                            id="Description"
                            rows={6}
                            placeholder="Enter Description here..."
                            value={formData.Description}
                            onChange={(e) =>
                              setFormData({ ...formData, Description: e.target.value })
                            }
                          />
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>

                  <CRow className="mt-5">
                    <CCol md={4}>
                      <CFormLabel className="Cform_Title">
                        <span className="Cform_Title"> (A)ALERRGIC RHINITIS since</span>
                      </CFormLabel>
                    </CCol>

                    <CCol md={4}>
                      <div className="input-grid">
                        <CRow>
                          {aLLERGICdata.ALERRGIC_RHINITIS_since.map((option, index) => (
                            <CFormInput
                              key={index}
                              value={formData.ALERRGIC_RHINITIS_since[index] || ''}
                              placeholder={option}
                              onChange={(event) =>
                                handleInputChange(event, index, 'ALERRGIC_RHINITIS_since')
                              }
                              className="me-2 mb-2" // Adds margin between inputs
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>

                    <CCol md={4}></CCol>
                  </CRow>
                  <CRow className="mt-4">
                    <CCol md={4}>
                      <CFormLabel>
                        <span> NOSE COMPLAINTS</span>
                      </CFormLabel>
                    </CCol>
                    <CCol md={4}>
                      <CRow md={8}>
                        {aLLERGICdata?.A_NOSE_COMPLAINTS.sort((a, b) => a.localeCompare(b)).map(
                          (e) => (
                            <CFormCheck
                              inline
                              key={e}
                              value={e}
                              label={e}
                              checked={formData.NOSE_COMPLAINTS.includes(e)}
                              onChange={(event) => handleCheckboxChange(event, 'NOSE_COMPLAINTS')}
                            />
                          ),
                        )}
                      </CRow>
                    </CCol>
                  </CRow>
                  <CRow className="mt-4">
                    <CCol md={4}>
                      <h6 className="pb-4">
                        <span> MODALITIES</span>
                        <br />
                        <br />
                        <u>Aggravation</u>
                      </h6>
                    </CCol>
                    <CCol md={4} className="mt-5">
                      <CFormLabel className="Cform_SubTitle">
                        <b>Time</b>
                      </CFormLabel>
                    </CCol>
                    <CCol md={4} className="mt-5">
                      {aLLERGICdata?.MODALITIES.Aggravation.Time.sort((a, b) =>
                        a.localeCompare(b),
                      ).map((option) => (
                        <div className="checkbox-grid">
                          <CFormCheck
                            inline
                            key={option}
                            value={option}
                            label={option}
                            checked={formData.Nose_Aggravation.Time.includes(option)}
                            onChange={(event) =>
                              handleCheckboxChange(event, 'Nose_Aggravation', 'Time')
                            }
                          />
                        </div>
                      ))}
                    </CCol>
                  </CRow>
                  <CRow className="mt-4">
                    <CCol md={4}></CCol>
                    <CCol md={4}>
                      <CFormLabel className="Cform_SubTitle">
                        <b>Season</b>
                      </CFormLabel>
                    </CCol>
                    <CCol md={4}>
                      <CRow md={12}>
                        {aLLERGICdata?.MODALITIES.Aggravation.Season.sort((a, b) =>
                          a.localeCompare(b),
                        ).map((option) => (
                          <div className="checkbox-grid">
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.Nose_Aggravation.Season.includes(option)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'Nose_Aggravation', 'Season')
                              }
                            />
                          </div>
                        ))}
                      </CRow>
                    </CCol>
                  </CRow>

                  <CRow className="mt-4">
                    <CCol md={4}>
                      <h6 className="pb-4">
                        <u>Miscellaneous</u>
                      </h6>
                    </CCol>
                    <CCol md={8}>
                      <div className="checkbox-grid">
                        <CRow>
                          {/* Filter out duplicates and 'Thunder_Storm_Before_During' */}
                          {Array.from(
                            new Set(
                              aLLERGICdata.MODALITIES.Miscellaneous.filter(
                                (option) =>
                                  option !== 'Thunder_Storm_Before_During' &&
                                  option !== 'washing' &&
                                  option !== 'warmth' &&
                                  option !== 'Heat',
                              ),
                            ),
                          )

                            .map((option) => (
                              <CFormCheck
                                inline
                                key={option}
                                value={option}
                                label={option}
                                checked={formData.miscellaneous.includes(option)}
                                onChange={(event) => handleCheckboxChange(event, 'miscellaneous')}
                              />
                            ))}

                          {/* Unique Thunder Storm Options */}

                          <CFormCheck
                            inline
                            key="washing, water" // Use a unique key for this option
                            value="washing, water" // Value for the new option
                            label="washing, water" // Label for the new option
                            checked={formData.miscellaneous.includes('washing, water')} // Check if it’s included in formData
                            onChange={(event) => handleCheckboxChange(event, 'miscellaneous')} // Handle change event
                          />
                          <CFormCheck
                            inline
                            key="warmth, Heat" // Use a unique key for this option
                            value="warmth, Heat" // Value for the new option
                            label="warmth, Heat" // Label for the new option
                            checked={formData.miscellaneous.includes('warmth, Heat')} // Check if it’s included in formData
                            onChange={(event) => handleCheckboxChange(event, 'miscellaneous')} // Handle change event
                          />

                          <CFormCheck
                            inline
                            key="Thunder storm Before" // Use a unique key for this option
                            value="Thunder storm Before" // Value for the new option
                            label="Thunder storm Before" // Label for the new option
                            checked={formData.miscellaneous.includes('Thunder storm Before')} // Check if it’s included in formData
                            onChange={(event) => handleCheckboxChange(event, 'miscellaneous')} // Handle change event
                          />

                          <CFormCheck
                            inline
                            key="Thunder storm after" // Use a unique key for this option
                            value="Thunder storm after" // Value for the new option
                            label="Thunder storm after" // Label for the new option
                            checked={formData.miscellaneous.includes('Thunder storm after')} // Check if it’s included in formData
                            onChange={(event) => handleCheckboxChange(event, 'miscellaneous')} // Handle change event
                          />
                        </CRow>
                      </div>
                    </CCol>

                    <CRow className="mt-4">
                      <CCol md={4}>
                        <h6 className="pb-4">
                          <u>Ameloration</u>
                        </h6>
                      </CCol>
                      <CCol md={4}>
                        <CFormLabel className="Cform_SubTitle">
                          <b>Time</b>
                        </CFormLabel>
                      </CCol>
                      <CCol md={4}>
                        <div className="checkbox-grid">
                          <CRow>
                            {/* Unique Time options */}
                            {Array.from(new Set(aLLERGICdata.MODALITIES.Amelioration.Time))

                              .map((option) => (
                                <CFormCheck
                                  inline
                                  key={option}
                                  value={option}
                                  label={option}
                                  checked={formData.Amelioration.Time.includes(option)}
                                  onChange={(event) =>
                                    handleCheckboxChange(event, 'Amelioration', 'Time')
                                  }
                                />
                              ))}
                          </CRow>
                        </div>
                      </CCol>
                    </CRow>

                    <CRow className="mt-4">
                      <CCol md={4}></CCol>
                      <CCol md={4}>
                        <CFormLabel className="Cform_SubTitle ">
                          <b>Season</b>
                        </CFormLabel>
                      </CCol>
                      <CCol md={4}>
                        <CRow>
                          {/* Unique Season options */}
                          {Array.from(new Set(aLLERGICdata.MODALITIES.Amelioration.Season))

                            .map((option) => (
                              <CFormCheck
                                inline
                                key={option}
                                value={option}
                                label={option}
                                checked={formData.Amelioration.Season.includes(option)}
                                onChange={(event) =>
                                  handleCheckboxChange(event, 'Amelioration', 'Season')
                                }
                              />
                            ))}
                        </CRow>
                      </CCol>
                    </CRow>
                  </CRow>
                  <CRow className="mt-4">
                    <CCol md={4}>
                      <h6 className="pb-4">
                        <u>Miscellaneous</u>
                      </h6>
                    </CCol>
                    <CCol md={8}>
                      <div className="checkbox-grid">
                        <CRow>
                          {/* Unique Open Air options */}
                          {[
                            'open air',
                            'warm air',
                            'Cold air',
                            'Bathing',
                            'Buring into nose',
                            'Breakfast After',
                            'Coffee',
                            'Cold',
                            'Coughing',
                            'Day during',
                            'Drinks',
                            'Eructations',
                            'Mountains',
                            'Lying',
                            'Rest',
                            'Rising',
                            'Room close in',
                            'Shaving after',
                            'sleep',
                            'Sweat',
                            'Strom after',
                            'Touch',
                            'Uncovering',
                            'warmth Heat',
                            'water Hot',
                            'water Cold',
                          ].map((option) => (
                            <CFormCheck
                              inline
                              key={option} // Unique key for each option
                              value={option} // Value for the option
                              label={option} // Label for the option
                              checked={formData.Amelioration.miscellaneous.includes(option)} // Check if it's included in formData
                              onChange={(event) =>
                                handleCheckboxChange(event, 'Amelioration', 'miscellaneous')
                              } // Handle change event
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>

                  <CRow className="mt-4">
                    <CCol md={4}>
                      <h6 className="pb-4">
                        {' '}
                        <u>SENSATION</u>
                      </h6>
                    </CCol>
                    <CCol md={8}>
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {aLLERGICdata.MODALITIES.SENSATION.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.SENSATION.includes(option)}
                              onChange={(event) => handleCheckboxChange(event, 'SENSATION')}
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>
                  <CRow className="mt-4">
                    <CCol md={4}>
                      <h6 className="pb-4">
                        <u>DISCHARGES</u>
                      </h6>
                    </CCol>
                    <CCol md={8}>
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {aLLERGICdata.MODALITIES.DISCHARGES.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.DISCHARGES.includes(option)}
                              onChange={(event) => handleCheckboxChange(event, 'DISCHARGES')}
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>
                </>
                <hr />
                {/* //2nd Complaint */}
                <>
                  <CRow className="mt-4">
                    <CCol md={12} style={{ textAlign: 'center' }}>
                      <CFormLabel className="Cform_Title">
                        <span className="Cform_Title"> (B). EYE COMPLAINT</span>
                      </CFormLabel>
                    </CCol>
                  </CRow>
                  <CRow className="mt-4">
                    <CCol md={4}>
                      <h6 className="pb-4">
                        <u>Lacrimation</u>
                      </h6>
                    </CCol>
                    <CCol md={8}>
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {aLLERGICdata.EYE_COMPLAINTS.Lacrimation.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.EYE.Lacrimation.includes(option)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'EYE', 'Lacrimation')
                              }
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>
                  <CRow className="mt-4">
                    <CCol md={4}>
                      <h6 className="pb-4">
                        <u>Redness of Eye</u>
                      </h6>
                    </CCol>
                    <CCol md={8}>
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {aLLERGICdata.EYE_COMPLAINTS.Redness_of_eyes.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.EYE.Redness_of_eys.includes(option)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'EYE', 'Redness_of_eys')
                              }
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>
                  <CRow className="mt-4">
                    <CCol md={4}>
                      <h6 className="pb-4">
                        <span> MODALITIES</span>
                        <br />
                        <br />
                        <u className="">Aggravation</u>
                      </h6>
                    </CCol>
                    <CCol md={4} className="mt-5">
                      <CFormLabel className="Cform_SubTitle">
                        <b>Time</b>
                      </CFormLabel>
                    </CCol>
                    <CCol md={4} className="mt-5">
                      <div className="checkbox-grid">
                        <CRow md={12}>
                          {aLLERGICdata.EYE_COMPLAINTS.Aggravation.Time.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.Eye_Aggravation.Time.includes(option)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'Eye_Aggravation', 'Time')
                              }
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>
                  <CRow className="mt-4">
                    <CCol md={4}></CCol>
                    <CCol md={4}>
                      <CFormLabel className="Cform_SubTitle">
                        <b>Season</b>
                      </CFormLabel>
                    </CCol>
                    <CCol md={4}>
                      <div className="checkbox-grid">
                        <CRow md={12}>
                          {aLLERGICdata.EYE_COMPLAINTS.Aggravation.Season.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.Eye_Aggravation.Season.includes(option)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'Eye_Aggravation', 'Season')
                              }
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>
                  <CRow className="mt-4">
                    <CCol md={4}>
                      <h6 className="pb-4">
                        {' '}
                        <u>Amelioration</u>
                      </h6>
                    </CCol>
                    <CCol md={4}>
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {aLLERGICdata.EYE_COMPLAINTS.Amelioration.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.EYE.Amelioration.includes(option)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'EYE', 'Amelioration')
                              }
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>

                  <CRow className="mt-4">
                    <CCol md={4}>
                      <h6 className="pb-4">
                        <u>Miscellaneous</u>
                      </h6>
                    </CCol>
                    <CCol md={4}>
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {aLLERGICdata.EYE_COMPLAINTS.Miscellaneous.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.EYE.miscellaneous.includes(option)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'EYE', 'miscellaneous')
                              }
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>

                  {/* <CRow className="mt-4">
                    <CCol md={4}>
                      <h6 className="pb-4">
                        {' '}
                        <u>Modality</u>
                      </h6>
                    </CCol>
                    <CCol md={8}>
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {aLLERGICdata.EYE_COMPLAINTS.modality_.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.EYE.Modality.includes(option)}
                              onChange={(event) => handleCheckboxChange(event, 'EYE', 'Modality')}
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow> */}
                </>
                <hr />
                {/* //3th Complaint */}
                <>
                  <CRow className="mt-4">
                    <CCol md={12} style={{ textAlign: 'center' }}>
                      <CFormLabel className="Cform_Title">
                        <span className="Cform_Title"> (C). THROAT COMPLAINTS</span>
                      </CFormLabel>
                    </CCol>
                    {/* <CCol md={12}>
                  {aLLERGICdata.THROAT_COMPLAINTS.Sides.map((option) => (
                    <CFormCheck
                      inline
                      
                      key={option.value}
                      value={option.value}
                      label={option.label}
                      // onChange={handleCheckboxChange}
                    />
                  ))}
                </CCol> */}
                  </CRow>

                  <CRow className="mt-4">
                    <CCol md={4}>
                      <h6 className="pb-4">
                        <u>Sides</u>
                      </h6>
                    </CCol>
                    <CCol md={8}>
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {aLLERGICdata.THROAT_COMPLAINTS.Sides.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.THROAT.Sides.includes(option)}
                              onChange={(event) => handleCheckboxChange(event, 'THROAT', 'Sides')}
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>
                  <CRow className="mt-4">
                    <CCol md={4}>
                      <h6 className="pb-4">
                        <u>Pain</u>
                      </h6>
                    </CCol>
                    <CCol md={8}>
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {aLLERGICdata.THROAT_COMPLAINTS.Pain.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.THROAT.Pain.includes(option)}
                              onChange={(event) => handleCheckboxChange(event, 'THROAT', 'Pain')}
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>
                  <CRow className="mt-4">
                    <CCol md={4}>
                      <h6 className="pb-4">
                        <u></u>
                      </h6>
                    </CCol>
                    <CCol md={8}>
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {aLLERGICdata.THROAT_COMPLAINTS.Throat_complaint.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.THROAT.Throat_complaint.includes(option)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'THROAT', 'Throat_complaint')
                              }
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>
                  <CRow className="mt-4">
                    <CCol md={4}>
                      <h6 className="pb-4">
                        <u>Discharges</u>
                      </h6>
                    </CCol>
                    <CCol md={4}>
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {aLLERGICdata.THROAT_COMPLAINTS.Discharges.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.THROAT.Discharges.includes(option)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'THROAT', 'Discharges')
                              }
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>

                  <CRow className="mt-4">
                    <CCol md={4}>
                      <h6 className="pb-4">
                        <span> MODALITIES</span>
                        <br />
                        <br />
                        <u>Aggravation</u>
                      </h6>
                    </CCol>
                    <CCol md={4} className="mt-5">
                      <CFormLabel className="Cform_SubTitle">
                        <b>Time</b>
                      </CFormLabel>
                    </CCol>
                    <CCol md={4} className="mt-5">
                      <div className="checkbox-grid">
                        <CRow>
                          {aLLERGICdata.THROAT_COMPLAINTS.Aggravation.Time.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.THROAT_Aggravation.Time.includes(option)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'THROAT_Aggravation', 'Time')
                              }
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>
                  <CRow className="mt-4">
                    <CCol md={4}></CCol>
                    <CCol md={4}>
                      <CFormLabel className="Cform_SubTitle">
                        <b>Season</b>
                      </CFormLabel>
                    </CCol>
                    <CCol md={4}>
                      <div className="checkbox-grid">
                        <CRow>
                          {aLLERGICdata.THROAT_COMPLAINTS.Aggravation.Season.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.THROAT_Aggravation.Season.includes(option)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'THROAT_Aggravation', 'Season')
                              }
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>
                  <CRow className="mt-4">
                    <CCol md={4}>
                      <h6 className="pb-4">
                        <u>Ameloration</u>
                      </h6>
                    </CCol>
                    <CCol md={4}>
                      <CFormLabel className="Cform_SubTitle">
                        <b>Time</b>
                      </CFormLabel>
                    </CCol>
                    <CCol md={4}>
                      <div className="checkbox-grid">
                        <CRow>
                          {aLLERGICdata.MODALITIES.Amelioration.Time.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.THROAT_Amelioration.Time.includes(option)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'THROAT_Amelioration', 'Time')
                              }
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>
                  <CRow className="mt-4">
                    <CCol md={4}></CCol>
                    <CCol md={4}>
                      <CFormLabel className="Cform_SubTitle ">
                        <b>Season</b>
                      </CFormLabel>
                    </CCol>
                    <CCol md={4}>
                      <CRow>
                        {aLLERGICdata.MODALITIES.Amelioration.Season.map((option) => (
                          <CFormCheck
                            inline
                            key={option}
                            value={option}
                            label={option}
                            checked={formData.THROAT_Amelioration.Season.includes(option)}
                            onChange={(event) =>
                              handleCheckboxChange(event, 'THROAT_Amelioration', 'Season')
                            }
                          />
                        ))}
                      </CRow>
                    </CCol>
                  </CRow>
                  <CRow className="mt-4">
                    <CCol md={4}>
                      <h6 className="pb-4">
                        {' '}
                        <u>miscellaneous </u>
                      </h6>
                    </CCol>
                    <CCol md={8}>
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {aLLERGICdata.THROAT_COMPLAINTS.miscellaneous.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.THROAT.miscellaneous.includes(option)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'THROAT', 'miscellaneous')
                              }
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>
                </>
                <hr />
                {/* //4th Complaint */}
                <>
                  <CRow className="mt-4">
                    <CRow>
                      <CCol md={12} style={{ textAlign: 'center' }}>
                        <CFormLabel className="Cform_Title">
                          <span className="Cform_Title"> (D). BREATHLESSNESS</span>
                        </CFormLabel>
                      </CCol>
                    </CRow>
                    <CCol md={4}>
                      <h6 className="pb-4">
                        <span> MODALITIES</span>
                        <br />
                        <br />
                        <u>Aggravation</u>
                      </h6>
                    </CCol>
                    <CCol md={4} className="mt-5">
                      <CFormLabel className="Cform_SubTitle">
                        <b>Time</b>
                      </CFormLabel>
                    </CCol>
                    <CCol md={4} className="mt-5">
                      <div className="checkbox-grid">
                        <CRow md={12}>
                          {aLLERGICdata.MODALITIES.Aggravation.Time.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.BREATH_Aggravation.Time.includes(option)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'BREATH_Aggravation', 'Time')
                              }
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>
                  <CRow className="mt-4">
                    <CCol md={4}></CCol>
                    <CCol md={4}>
                      <CFormLabel className="Cform_SubTitle">
                        <b>Season</b>
                      </CFormLabel>
                    </CCol>
                    <CCol md={4}>
                      <div className="checkbox-grid">
                        <CRow md={12}>
                          {aLLERGICdata.MODALITIES.Aggravation.Season.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.BREATH_Aggravation.Season.includes(option)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'BREATH_Aggravation', 'Season')
                              }
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>

                  <CRow className="mt-4">
                    <CCol md={4}>
                      <h6 className="pb-4">
                        <u>Ameloration</u>
                      </h6>
                    </CCol>
                    <CCol md={4}>
                      <CFormLabel className="Cform_SubTitle">
                        <b>Time</b>
                      </CFormLabel>
                    </CCol>
                    <CCol md={4}>
                      <div className="checkbox-grid">
                        <CRow>
                          {aLLERGICdata.MODALITIES.Amelioration.Time.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.BREATH_Amelioration.Time.includes(option)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'BREATH_Amelioration', 'Time')
                              }
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>
                  <CRow className="mt-4">
                    <CCol md={4}></CCol>
                    <CCol md={4}>
                      <CFormLabel className="Cform_SubTitle ">
                        <b>Season</b>
                      </CFormLabel>
                    </CCol>
                    <CCol md={4}>
                      <CRow>
                        {aLLERGICdata.MODALITIES.Amelioration.Season.map((option) => (
                          <CFormCheck
                            inline
                            key={option}
                            value={option}
                            label={option}
                            checked={formData.BREATH_Amelioration.Season.includes(option)}
                            onChange={(event) =>
                              handleCheckboxChange(event, 'BREATH_Amelioration', 'Season')
                            }
                          />
                        ))}
                      </CRow>
                    </CCol>
                  </CRow>

                  {/* <CCol md={8}>hhh
                      <CRow md={8}>
                        {aLLERGICdata.BREATHLESSNESS.modalities.map((option) => (
                          <CFormCheck
                            inline
                            key={option}
                            value={option}
                            label={option}
                            checked={formData.BREATH.modalities.includes(option)}
                            onChange={(event) =>
                              handleCheckboxChange(event, 'BREATH', 'modalities')
                            }
                          />
                        ))}
                      </CRow>
                    </CCol> */}

                  {/* handleCheckboxChange(event, 'BREATH', 'modalities') */}
                  <CRow className="mt-4">
                    <CCol md={4}>
                      <h6 className="pb-4">
                        <u>Miscellaneous</u>
                      </h6>
                    </CCol>
                    <CCol md={4}>
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {[
                            ...aLLERGICdata.BREATHLESSNESS.miscellaneous,
                            'Open air',
                            'Bathing',
                            'Coffee',
                            'Cough',
                            'Fruits',
                            'Head uncovering',
                            'Laundary work',
                            'Over heating',
                            'Rest',
                            'Rising',
                            'Shaving After',
                            'Sleep after',
                            'Smoking',
                            'Snow',
                            'Spices',
                            'Stimulants',
                            'Stooping',
                            'Storm Before',
                            'Sun',
                            'Sweets',
                            'Tea',
                            'Thunder storm Before During',
                            'Uncovering',
                            'Vaccination After',
                            'Warmth of Bed',
                            'Warmth, Heat',
                            'Washing, water',
                            'Water',
                            'Yearly',
                            'Menses',
                          ].map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.BREATH.miscellaneous.includes(option)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'BREATH', 'miscellaneous')
                              }
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>
                </>
                <hr />
                <>
                  <CRow className="mt-4">
                    <CRow>
                      <CCol md={4}>
                        <CFormLabel className="Cform_Title">
                          <span className="Cform_Title"> (D). EAR</span>
                        </CFormLabel>
                      </CCol>
                    </CRow>
                    <CCol md={4} className="mt-4">
                      <h6 className="pb-4">
                        <u> Pain</u>
                      </h6>
                    </CCol>
                    <CCol md={8}>
                      <div className="checkbox-grid">
                        <CRow md={8} className="mt-4">
                          {aLLERGICdata.EAR.Pain.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.EAR.Pain.includes(option)}
                              onChange={(event) => handleCheckboxChange(event, 'EAR', 'Pain')}
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>

                  <CRow className="mt-4">
                    <CCol md={4}>
                      <h6 className="pb-4">
                        <u>Deafness</u>
                      </h6>
                    </CCol>
                    <CCol md={8}>
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {aLLERGICdata.EAR.Deafness.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.EAR.Deafness.includes(option)}
                              onChange={(event) => handleCheckboxChange(event, 'EAR', 'Deafness')}
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>
                  <CRow className="mt-4">
                    <CCol md={4}>
                      <h6 className="pb-4">
                        {' '}
                        <u>Discharge</u>
                      </h6>
                    </CCol>

                    <CCol md={8}>
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {aLLERGICdata.EAR.Discharge.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.EAR.Discharge.includes(option)}
                              onChange={(event) => handleCheckboxChange(event, 'EAR', 'Discharge')}
                            />
                          ))}
                          {/* Adding 'Right' and 'Left' checkboxes */}
                          <CFormCheck
                            inline
                            value="Right"
                            label="Right"
                            checked={formData.EAR.Discharge.includes('Right')}
                            onChange={(event) => handleCheckboxChange(event, 'EAR', 'Discharge')}
                          />
                          <CFormCheck
                            inline
                            value="Left"
                            label="Left"
                            checked={formData.EAR.Discharge.includes('Left')}
                            onChange={(event) => handleCheckboxChange(event, 'EAR', 'Discharge')}
                          />
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>
                  <CRow className="mt-4">
                    <CCol md={4}>
                      <h6 className="pb-4">
                        <u>Tinnitus</u>
                      </h6>
                    </CCol>
                    <CCol md={8}>
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {aLLERGICdata.EAR.Tinnitus.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.EAR.Tinnitus.includes(option)}
                              onChange={(event) => handleCheckboxChange(event, 'EAR', 'Tinnitus')}
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>

                  <CRow className="mt-4">
                    <CCol md={4}>
                      <h6 className="pb-4">
                        <u>HEADACHE</u>
                      </h6>
                    </CCol>
                    <CCol md={4}>
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {[...aLLERGICdata.HEADACHE, 'FRONTAL']
                            .filter((option) => option !== 'FROM_TAL')

                            .map((option) => (
                              <CFormCheck
                                inline
                                key={option}
                                value={option}
                                label={option}
                                checked={formData.HEADACHE.includes(option)}
                                onChange={(event) => handleCheckboxChange(event, 'HEADACHE')}
                              />
                            ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>
                </>

                <CButton color="primary" className="mt-3" onClick={handleNext}>
                  Next
                </CButton>
              </CForm>
            ) : disease == 'LEUCORRHEA' ? (
              <CForm>
                <h5 style={{ textAlign: 'center' }}>PRESENTING COMPLAINTS </h5>
                <hr />
                <>
                  <CRow className="mt-5">
                    <CCol md={4}>
                      <CFormLabel className="Cform_Title">
                        <span className="Cform_Title"> Description</span>
                      </CFormLabel>
                    </CCol>
                    <CCol md={4}>
                      <div className="input-grid">
                        <CRow>
                          <CFormTextarea
                            id="Description"
                            rows={6}
                            placeholder="Enter Description here..."
                            value={formData.Description}
                            onChange={(e) =>
                              setFormData({ ...formData, Description: e.target.value })
                            }
                          />
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>
                  <CRow className="mt-4">
                    <CCol md={4}>
                      <CFormLabel className="Cform_Title">
                        <span className="Cform_Title"> (A).Leucorrhea since... Mouth</span>
                      </CFormLabel>
                    </CCol>
                    <CCol md={4}>
                      <div className="input-grid">
                        {/* <CRow>
                       
                          {lEUCORRHEAdata.Leucorrhea_Since_Mouth.map((option, index) => (
                            <CFormInput
                              key={index}
                              value={formData.Leucorrhea_Since_Mouth[index] || ''}
                              placeholder={option}
                              onChange={(event) =>
                                handleInputChange(event, index, 'Leucorrhea_Since_Mouth')
                              }
                              className="me-2 mb-2" // Adds margin between inputs
                            />
                          ))}
                        </CRow> */}

                        <CRow>
                          {lEUCORRHEAdata.Leucorrhea_Since_Months?.map((option, index) => (
                            <CFormInput
                              key={index}
                              value={formData.Leucorrhea_Since_Months?.[index] || ''}
                              placeholder={option}
                              onChange={(event) =>
                                handleInputChange(event, index, 'Leucorrhea_Since_Months')
                              }
                              className="me-2 mb-2"
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                    <CCol md={4}></CCol>
                  </CRow>

                  <CRow className="mt-4">
                    {/* <CCol md={6}>
    <h6 className="pb-4" style={{ textAlign: 'center' }}>
      <u>MODALITIES</u>
    </h6>
    <div className="checkbox-grid">
      {lEUCORRHEAdata.MODALITIES.map((option) => (
        <CFormCheck
          inline
          key={option}
          value={option}
          label={option}
          // onChange={handleCheckboxChange}
        />
      ))}
    </div>
  </CCol> */}

                    <CCol md={4}>
                      <h6 className="pb-4">
                        <u>TYPE_OF_LEUCORRHEA</u>
                      </h6>
                    </CCol>
                    <CCol md={8}>
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {lEUCORRHEAdata.TYPE_OF_LEUCORRHEA?.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.TYPE_OF_LEUCORRHEA?.includes(option)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'TYPE_OF_LEUCORRHEA')
                              }
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>

                  <CRow className="mt-4">
                    <CCol md={4}>
                      <h6 className="pb-4">
                        <u>MODALITIES</u>
                      </h6>
                    </CCol>
                    <CCol md={4}>
                      <CFormLabel className="Cform_SubTitle">
                        <b>After_menses</b>
                      </CFormLabel>
                    </CCol>
                    <CCol md={4}>
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {lEUCORRHEAdata.MODALITIES.After_menses.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.MODALITIES.After_menses.includes(option)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'MODALITIES', 'After_menses')
                              }
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>
                  <CRow>
                    <CCol md={4}></CCol>
                    <CCol md={8}>
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {lEUCORRHEAdata.MODALITIES.modalities.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.MODALITIES.modalities.includes(option)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'MODALITIES', 'modalities')
                              }
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>

                  <CRow className="mt-4">
                    <CCol md={4}>
                      <h6 className="pb-4">
                        <u>MENSES</u>
                      </h6>
                    </CCol>
                    <CCol md={4}>
                      <CFormLabel className="Cform_SubTitle">
                        <b>Day_cycle</b>
                      </CFormLabel>
                    </CCol>
                    <CCol md={4}>
                      <div className="input-grid">
                        <CRow>
                          {lEUCORRHEAdata.MENSES.Day_cycle.map((option, index) => (
                            <CFormInput
                              key={index}
                              value={formData.MENSES.Day_cycle[index] || ''}
                              placeholder={option}
                              onChange={(event) =>
                                handleInputChangenew(event, index, 'MENSES', 'Day_cycle')
                              }
                              className="me-2 mb-2" // Adds margin between inputs
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>

                  <CRow className="mt-4">
                    <CCol md={4}></CCol>
                    <CCol md={4}>
                      <CFormLabel className="Cform_SubTitle">
                        <b>Flow</b>
                      </CFormLabel>
                    </CCol>
                    <CCol md={4}>
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {lEUCORRHEAdata.MENSES.Flow.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.MENSES.Flow.includes(option)}
                              onChange={(event) => handleCheckboxChange(event, 'MENSES', 'Flow')}
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>

                  <CRow className="mt-4">
                    <CCol md={4}></CCol>
                    <CCol md={4}>
                      <CFormLabel className="Cform_SubTitle">
                        <b>Blood</b>
                      </CFormLabel>
                    </CCol>
                    <CCol md={4}>
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {lEUCORRHEAdata.MENSES.Blood.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.MENSES.Blood.includes(option)}
                              onChange={(event) => handleCheckboxChange(event, 'MENSES', 'Blood')}
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>

                  <CRow className="mt-4">
                    <CCol md={4}>
                      <h6 className="pb-4">
                        <u>Other_Complaints</u>
                      </h6>
                    </CCol>
                    <CCol md={4}>
                      <CFormLabel className="Cform_SubTitle">
                        <b>Pain</b>
                      </CFormLabel>
                    </CCol>
                    <CCol md={4}>
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {lEUCORRHEAdata.MENSES.Other_Complaints.Pain.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.Other_Complaints.Pain.includes(option)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'Other_Complaints', 'Pain')
                              }
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>
                  <CRow className="mt-4">
                    <CCol md={4}>
                      <CFormLabel className="Cform_Title">
                        <span className="Cform_Title"> (A).CONCOMITANTS</span>
                      </CFormLabel>
                    </CCol>
                    <CCol md={8}>
                      <CRow md={8}>
                        {lEUCORRHEAdata.CONCOMITANTS.map((e) => (
                          <CFormCheck
                            inline
                            key={e}
                            value={e}
                            label={e}
                            checked={formData.CONCOMITANTS.includes(e)}
                            onChange={(event) => handleCheckboxChange(event, 'CONCOMITANTS')}
                          />
                        ))}
                      </CRow>
                    </CCol>
                  </CRow>
                </>
                <hr />
                <CButton color="primary" className="mt-3" onClick={handleNext}>
                  Next
                </CButton>
              </CForm>
            ) : disease == 'MIGRAINE' ? (
              <CForm>
                <h5 style={{ textAlign: 'center' }}>PRESENTING COMPLAINT</h5>
                <hr />
                <>
                  <CRow className="mt-5">
                    <CCol md={4}>
                      <CFormLabel className="Cform_Title">
                        <span className="Cform_Title"> Description</span>
                      </CFormLabel>
                    </CCol>
                    <CCol md={4}>
                      <div className="input-grid">
                        <CRow>
                          <CFormTextarea
                            id="Description"
                            rows={6}
                            placeholder="Enter Description here..."
                            value={formData.Description}
                            onChange={(e) =>
                              setFormData({ ...formData, Description: e.target.value })
                            }
                          />
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>
                  {/* <CRow className="mt-4">
                    <CCol md={4}>
                      <CFormLabel className="Cform_Title">
                        <span className="Cform_Title">AMELIORATIONS</span>
                      </CFormLabel>
                    </CCol>
                    <CCol md={8}>
                      <CRow md={8}>
                        {mIGRAINEdata.AMELIORATIONS.map((e) => (
                          <CFormCheck
                            inline
                            key={e}
                            value={e}
                            label={e}
                            checked={formData.Amelioration.includes(e)}
                            onChange={(event) => handleCheckboxChange(event, 'Amelioration')}
                          />
                        ))}
                      </CRow>
                    </CCol>
                  </CRow> */}
                  <CRow className="mt-4">
                    <CCol md={4}>
                      <CFormLabel className="Cform_Title">
                        <span className="Cform_Title">(A). Headache_Since... Months</span>
                      </CFormLabel>
                    </CCol>
                    <CCol md={4}>
                      <div className="input-grid">
                        <CRow>
                          {mIGRAINEdata.Headache_Since.map((option, index) => (
                            <CFormSelect
                              key={index}
                              value={formData.Headache_Since[index] || ''}
                              onChange={(event) =>
                                handleInputChange(event, index, 'Headache_Since', 'Months')
                              }
                              className="me-2 mb-2" // Adds margin between selects
                            >
                              <option value="" disabled>
                                Select Duration
                              </option>
                              <option value="15 days">15 days</option>
                              <option value="1 Month">1 Month</option>
                              <option value="2 Months">2 Months</option>
                              <option value="3 Months">3 Months</option>
                              <option value="4 Months">4 Months</option>
                              <option value="5 Months">5 Months</option>
                              <option value="6 Months">6 Months</option>
                              <option value="7 Months">7 Months</option>
                              <option value="8 Months">8 Months</option>
                              <option value="9 Months">9 Months</option>
                              <option value="10 Months">10 Months</option>
                              <option value="11 Months">11 Months</option>
                              <option value="1 year">1 year</option>
                              <option value="2 years">2 years</option>
                              <option value="3 years">3 years</option>
                              <option value="4 years">4 years</option>
                              <option value="5 years">5 years</option>
                              <option value="6 years">6 years</option>
                              <option value="7 years">7 years</option>
                              <option value="8 years">8 years</option>
                              <option value="9 years">9 years</option>
                              <option value="10 years">10 years</option>
                              <option value="10+ years">10+ years</option>
                            </CFormSelect>
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                    <CCol md={4}></CCol>
                  </CRow>
                  <CRow className="mt-4">
                    <CCol md={4}>
                      <CFormLabel className="Cform_Title">
                        <span className="Cform_Title">LOCATION</span>
                      </CFormLabel>
                    </CCol>
                    <CCol md={4}>
                      <CFormLabel className="Cform_SubTitle">
                        <b>Frontal</b>
                      </CFormLabel>
                    </CCol>
                    <CCol md={4}>
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {mIGRAINEdata.LOCATION.frontal.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.Loction.frontal.includes(option)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'Loction', 'frontal')
                              }
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>
                  <CRow className="mt-4">
                    {' '}
                    <CCol md={4}></CCol>
                    <CCol md={4}>
                      <CFormLabel className="Cform_SubTitle">
                        <b>Temple</b>
                      </CFormLabel>
                    </CCol>
                    <CCol md={4}>
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {mIGRAINEdata.LOCATION.Temple.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.Loction.Temple.includes(option)}
                              onChange={(event) => handleCheckboxChange(event, 'Loction', 'Temple')}
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>
                  <CRow className="mt-4">
                    {' '}
                    <CCol md={4}></CCol>
                    <CCol md={4}>
                      <CFormLabel className="Cform_SubTitle">
                        <b>Supra_orbital</b>
                      </CFormLabel>
                    </CCol>
                    <CCol md={4}>
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {mIGRAINEdata.LOCATION.Supra_orbital.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.Loction.Supra_orbital.includes(option)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'Loction', 'Supra_orbital')
                              }
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>
                  <CRow className="mt-4">
                    {' '}
                    <CCol md={4}> </CCol>
                    <CCol md={4}>
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {mIGRAINEdata.LOCATION.Occipital.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.Loction.Occipital.includes(option)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'Loction', 'Occipital')
                              }
                            />
                          ))}
                          {mIGRAINEdata.LOCATION.Vertex.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.Loction.Vertex.includes(option)}
                              onChange={(event) => handleCheckboxChange(event, 'Loction', 'Vertex')}
                            />
                          ))}
                          {mIGRAINEdata.LOCATION.Both_Side.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.Loction.Both_Side.includes(option)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'Loction', 'Both_Side')
                              }
                            />
                          ))}
                          {mIGRAINEdata.LOCATION.Whole_Head.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.Loction.Whole_Head.includes(option)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'Loction', 'Whole_Head')
                              }
                            />
                          ))}
                          {mIGRAINEdata.LOCATION.Spinal_and_Cervical.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.Loction.Spinal_and_Cervical.includes(option)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'Loction', 'Spinal_and_Cervical')
                              }
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                    <CCol md={4}></CCol>
                  </CRow>
                  <CRow className="mt-4">
                    <CCol md={4}>
                      <CFormLabel className="Cform_Title">
                        <span className="Cform_Title">SENSATION</span>
                      </CFormLabel>
                    </CCol>
                    <CCol md={8}>
                      {/* <h6 className="pb-4" style={{ textAlign: 'center' }}>
                        <u>Causes</u>
                      </h6> */}
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {mIGRAINEdata.SENSATION.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.SENSATION.includes(option)}
                              onChange={(event) => handleCheckboxChange(event, 'SENSATION')}
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>
                  <CRow className="mt-4">
                    <CCol md={4}>
                      <CFormLabel className="Cform_Title">
                        <span className="Cform_Title">TYPE OF HEADACHE</span>
                      </CFormLabel>
                    </CCol>
                    <CCol md={8}>
                      {/* <h6 className="pb-4" style={{ textAlign: 'center' }}>
                        <u>Causes</u>
                      </h6> */}
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {mIGRAINEdata.TYPE_OF_HEADACHE.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.HEADACHE.includes(option)}
                              onChange={(event) => handleCheckboxChange(event, 'HEADACHE')}
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>

                  <CRow className="mt-4">
                    <CCol md={4}>
                      <CFormLabel className="Cform_Title">
                        <span className="Cform_Title">Causes</span>
                      </CFormLabel>
                    </CCol>
                    <CCol md={8}>
                      {/* <h6 className="pb-4" style={{ textAlign: 'center' }}>
                        <u>Causes</u>
                      </h6> */}
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {mIGRAINEdata.Causes.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.Causes.includes(option)}
                              onChange={(event) => handleCheckboxChange(event, 'Causes')}
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>
                  <CRow className="mt-4">
                    <CCol md={4}>
                      <CFormLabel className="Cform_Title">
                        <span className="Cform_Title">AGGRAVATIONS</span>
                      </CFormLabel>
                    </CCol>
                    <CCol md={4}>
                      <CFormLabel className="Cform_SubTitle">
                        <b>Time</b>
                      </CFormLabel>
                    </CCol>
                    <CCol md={4}>
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {mIGRAINEdata.modalities.AGGRAVATIONS_Time.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.modalities.AGGRAVATIONS_Time.includes(option)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'modalities', 'AGGRAVATIONS_Time')
                              }
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>

                  <CRow>
                    <CCol md={4}></CCol>
                    <CCol md={8}>
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {mIGRAINEdata.modalities.AGGRAVATIONS.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.modalities.AGGRAVATIONS.includes(option)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'modalities', 'AGGRAVATIONS')
                              }
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>

                  <CRow className="mt-4">
                    <CCol md={4}>
                      <CFormLabel className="Cform_Title">
                        <span className="Cform_Title">AMELIORATIONS</span>
                      </CFormLabel>
                    </CCol>
                    <CCol md={4}>
                      <CFormLabel className="Cform_SubTitle">
                        <b>Time</b>
                      </CFormLabel>
                    </CCol>
                    <CCol md={4}>
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {mIGRAINEdata.modalities.AMELIORATIONS_Time.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.modalities.AMELIORATIONS_Time.includes(option)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'modalities', 'AMELIORATIONS_Time')
                              }
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>
                  <CRow>
                    <CCol md={4}></CCol>
                    <CCol md={8}>
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {mIGRAINEdata.modalities.AMELIORATIONS.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.modalities.AMELIORATIONS.includes(option)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'modalities', 'AMELIORATIONS')
                              }
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>

                  <CRow className="mt-4">
                    <CCol md={4}>
                      <CFormLabel className="Cform_Title">
                        <span className="Cform_Title">CONCOMITANTS</span>
                      </CFormLabel>
                    </CCol>
                    <CCol md={4}>
                      {' '}
                      <CFormLabel className="Cform_SubTitle">
                        <b>Ear</b>
                      </CFormLabel>
                    </CCol>
                    <CCol md={4}>
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {mIGRAINEdata.modalities.CONCOMITANTS_Ear.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.modalities.CONCOMITANTS_Ear.includes(option)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'modalities', 'CONCOMITANTS_Ear')
                              }
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>
                  <CRow className="mt-4">
                    <CCol md={4}></CCol>
                    <CCol md={4}>
                      {' '}
                      <CFormLabel className="Cform_SubTitle">
                        <b>Eyes</b>
                      </CFormLabel>
                    </CCol>
                    <CCol md={4}>
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {mIGRAINEdata.modalities.CONCOMITANTS_Eyes.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.modalities.CONCOMITANTS_Eyes.includes(option)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'modalities', 'CONCOMITANTS_Eyes')
                              }
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>

                  <CRow className="mt-4">
                    <CCol md={4}></CCol>

                    <CCol md={8}>
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {mIGRAINEdata.modalities.CONCOMITANTS.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.modalities.CONCOMITANTS.includes(option)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'modalities', 'CONCOMITANTS')
                              }
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>
                </>
                <hr />

                <CButton color="primary" className="mt-3" onClick={handleNext}>
                  Next
                </CButton>
              </CForm>
            ) : disease == 'PILES OR FISTULA OR FISSURES' ? (
              <CForm>
                <h5 style={{ textAlign: 'center' }}>PRESENTING COMPLAINT</h5>
                <hr />
                <>
                  <CRow className="mt-5">
                    <CCol md={4}>
                      <CFormLabel className="Cform_Title">
                        <span className="Cform_Title"> Description</span>
                      </CFormLabel>
                    </CCol>
                    <CCol md={4}>
                      <div className="input-grid">
                        <CRow>
                          <CFormTextarea
                            id="Description"
                            rows={6}
                            placeholder="Enter Description here..."
                            value={formData.Description}
                            onChange={(e) =>
                              setFormData({ ...formData, Description: e.target.value })
                            }
                          />
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>
                  <>
                    <CRow className="mt-4">
                      <CCol md={4}>
                        {' '}
                        <CFormLabel className="Cform_Title">
                          <span className="Cform_Title">(A). Piles_Since... Months</span>{' '}
                        </CFormLabel>
                      </CCol>{' '}
                      <CCol md={4}>
                        {' '}
                        <div className="input-grid">
                          {' '}
                          <CRow>
                            {pilesdata.Piles_since.map((option, index) => (
                              <CFormSelect
                                key={index}
                                value={formData.Piles_since[index] || ''}
                                onChange={(event) =>
                                  handleInputChange(event, index, 'Piles_since', 'months')
                                }
                                className="me-2 mb-2" // Adds margin between selects
                              >
                                <option value="" disabled>
                                  Select Duration
                                </option>
                                <option value="15 days">15 days</option>
                                <option value="1 Month">1 Month</option>
                                <option value="2 Months">2 Months</option>
                                <option value="3 Months">3 Months</option>
                                <option value="4 Months">4 Months</option>
                                <option value="5 Months">5 Months</option>
                                <option value="6 Months">6 Months</option>
                                <option value="7 Months">7 Months</option>
                                <option value="8 Months">8 Months</option>
                                <option value="9 Months">9 Months</option>
                                <option value="10 Months">10 Months</option>
                                <option value="11 Months">11 Months</option>
                                <option value="1 year">1 year</option>
                                <option value="2 years">2 years</option>
                                <option value="3 years">3 years</option>
                                <option value="4 years">4 years</option>
                                <option value="5 years">5 years</option>
                                <option value="6 years">6 years</option>
                                <option value="7 years">7 years</option>
                                <option value="8 years">8 years</option>
                                <option value="9 years">9 years</option>
                                <option value="10 years">10 years</option>
                                <option value="10+ years">10+ years</option>
                              </CFormSelect>
                            ))}
                          </CRow>
                        </div>
                      </CCol>
                      <CCol md={4}></CCol>
                    </CRow>
                    <CRow className="mt-4">
                      <CCol md={4}>
                        <CFormLabel className="Cform_Title">
                          <span className="Cform_Title">(B). Fistula_Since... Months</span>
                        </CFormLabel>
                      </CCol>
                      <CCol md={4}>
                        <div className="input-grid">
                          <CRow>
                            {pilesdata.Fistula_since.map((option, index) => (
                              <CFormSelect
                                key={index}
                                value={formData.Fistula_since[index] || ''}
                                onChange={(event) =>
                                  handleInputChange(event, index, 'Fistula_since', 'months')
                                }
                                className="me-2 mb-2" // Adds margin between selects
                              >
                                <option value="" disabled>
                                  Select Duration
                                </option>
                                <option value="15 days">15 days</option>
                                <option value="1 Month">1 Month</option>
                                <option value="2 Months">2 Months</option>
                                <option value="3 Months">3 Months</option>
                                <option value="4 Months">4 Months</option>
                                <option value="5 Months">5 Months</option>
                                <option value="6 Months">6 Months</option>
                                <option value="7 Months">7 Months</option>
                                <option value="8 Months">8 Months</option>
                                <option value="9 Months">9 Months</option>
                                <option value="10 Months">10 Months</option>
                                <option value="11 Months">11 Months</option>
                                <option value="1 year">1 year</option>
                                <option value="2 years">2 years</option>
                                <option value="3 years">3 years</option>
                                <option value="4 years">4 years</option>
                                <option value="5 years">5 years</option>
                                <option value="6 years">6 years</option>
                                <option value="7 years">7 years</option>
                                <option value="8 years">8 years</option>
                                <option value="9 years">9 years</option>
                                <option value="10 years">10 years</option>
                                <option value="10+ years">10+ years</option>
                              </CFormSelect>
                            ))}
                          </CRow>
                        </div>
                      </CCol>
                      <CCol md={4}></CCol>
                    </CRow>
                    <CRow className="mt-4">
                      <CCol md={4}>
                        <CFormLabel className="Cform_Title">
                          <span className="Cform_Title">(C). Fissures_Since... Months</span>
                        </CFormLabel>
                      </CCol>
                      <CCol md={4}>
                        <div className="input-grid">
                          <CRow>
                            {pilesdata.Fissures_since.map((option, index) => (
                              <CFormSelect
                                key={index}
                                value={formData.Fissures_since[index] || ''}
                                onChange={(event) =>
                                  handleInputChange(event, index, 'Fissures_since', 'months')
                                }
                                className="me-2 mb-2" // Adds margin between selects
                              >
                                <option value="" disabled>
                                  Select Duration
                                </option>
                                <option value="15 days">15 days</option>
                                <option value="1 Month">1 Month</option>
                                <option value="2 Months">2 Months</option>
                                <option value="3 Months">3 Months</option>
                                <option value="4 Months">4 Months</option>
                                <option value="5 Months">5 Months</option>
                                <option value="6 Months">6 Months</option>
                                <option value="7 Months">7 Months</option>
                                <option value="8 Months">8 Months</option>
                                <option value="9 Months">9 Months</option>
                                <option value="10 Months">10 Months</option>
                                <option value="11 Months">11 Months</option>
                                <option value="1 year">1 year</option>
                                <option value="2 years">2 years</option>
                                <option value="3 years">3 years</option>
                                <option value="4 years">4 years</option>
                                <option value="5 years">5 years</option>
                                <option value="6 years">6 years</option>
                                <option value="7 years">7 years</option>
                                <option value="8 years">8 years</option>
                                <option value="9 years">9 years</option>
                                <option value="10 years">10 years</option>
                                <option value="10+ years">10+ years</option>
                              </CFormSelect>
                            ))}
                          </CRow>
                        </div>
                      </CCol>
                      <CCol md={4}></CCol>
                    </CRow>
                    <hr></hr>

                    <CRow className="mt-4">
                      <CCol md={4}>
                        {' '}
                        <h6 className="pb-4">
                          <u>SYMPTOMS</u>
                        </h6>
                      </CCol>
                      <CCol md={4}>
                        <h6 className="pb-4">
                          <b>Pain</b>
                        </h6>
                      </CCol>
                      <CCol md={4}>
                        <div className="checkbox-grid">
                          <CRow md={8}>
                            {pilesdata.SYMPTOMS.Pain.map((option) => (
                              <CFormCheck
                                inline
                                key={option}
                                value={option}
                                label={option}
                                checked={formData.SYMPTOMS.Pain.includes(option)}
                                onChange={(event) =>
                                  handleCheckboxChange(event, 'SYMPTOMS', 'Pain')
                                }
                              />
                            ))}

                            <div className="dropdown-grid mt-2">
                              {pilesdata.SYMPTOMS.Pain.filter(
                                (option) => option === 'Pain', // Only include the "Time" option
                              ).map((option, index) => (
                                <CCol md={8} key={index}>
                                  <CFormLabel htmlFor={`Pain-${index}`}>{option}</CFormLabel>
                                  <CFormSelect
                                    id={`Pain-${index}`}
                                    value={formData.SYMPTOMS.Pain[index] || ''}
                                    onChange={(event) =>
                                      handleDropdownChange(event, 'SYMPTOMS', 'Pain', index)
                                    }
                                  >
                                    <option value="">Select</option>
                                    <option value={`${option} : 1`}>1</option>
                                    <option value={`${option} : 2`}>2</option>
                                    <option value={`${option} : 3`}>3</option>
                                    <option value={`${option} : 4`}>4</option>
                                    <option value={`${option} : 5`}>5</option>
                                    <option value={`${option} : 6`}>6</option>
                                    <option value={`${option} : 7`}>7</option>
                                    <option value={`${option} : 8`}>8</option>
                                    <option value={`${option} : 9`}>9</option>
                                    <option value={`${option} : 10`}>10</option>
                                  </CFormSelect>
                                </CCol>
                              ))}
                            </div>
                          </CRow>
                        </div>
                      </CCol>
                    </CRow>
                    <CRow className="mt-4">
                      <CCol md={4}></CCol>
                      <CCol md={4}>
                        <h6 className="pb-4">
                          <b>Discharge</b>
                        </h6>
                      </CCol>
                      <CCol md={4}>
                        <div className="checkbox-grid">
                          <CRow md={8}>
                            {pilesdata.SYMPTOMS.Discharge.map((option) => (
                              <CFormCheck
                                inline
                                key={option}
                                value={option}
                                label={option}
                                checked={formData.SYMPTOMS.Discharge.includes(option)}
                                onChange={(event) =>
                                  handleCheckboxChange(event, 'SYMPTOMS', 'Discharge')
                                }
                              />
                            ))}
                          </CRow>
                        </div>
                      </CCol>
                    </CRow>
                    <CRow className="mt-4">
                      <CCol md={4}></CCol>

                      <CCol md={4}>
                        <h6 className="pb-4">
                          <b>Bleeding</b>
                        </h6>
                      </CCol>
                      <CCol md={4}>
                        <div className="checkbox-grid">
                          <CRow md={8}>
                            {pilesdata.SYMPTOMS.Bleeding.map((option) => (
                              <CFormCheck
                                inline
                                key={option}
                                value={option}
                                label={option}
                                checked={formData.SYMPTOMS.Bleeding.includes(option)}
                                onChange={(event) =>
                                  handleCheckboxChange(event, 'SYMPTOMS', 'Bleeding')
                                }
                              />
                            ))}
                          </CRow>
                        </div>
                      </CCol>
                    </CRow>
                    <CRow className="mt-4">
                      <CCol md={4}></CCol>

                      <CCol md={4}>
                        <h6 className="pb-4">
                          <b>Protruding</b>
                        </h6>
                      </CCol>
                      <CCol md={4}>
                        <div className="checkbox-grid">
                          <CRow md={8}>
                            {pilesdata.SYMPTOMS.Protruding.map((option) => (
                              <CFormCheck
                                inline
                                key={option}
                                value={option}
                                label={option}
                                checked={formData.SYMPTOMS.Protruding.includes(option)}
                                onChange={(event) =>
                                  handleCheckboxChange(event, 'SYMPTOMS', 'Protruding')
                                }
                              />
                            ))}
                          </CRow>
                        </div>
                      </CCol>
                    </CRow>
                    <CRow className="mt-4">
                      <CCol md={4}></CCol>

                      <CCol md={4}>
                        <h6 className="pb-4">
                          <b>Swelling</b>
                        </h6>
                      </CCol>
                      <CCol md={4}>
                        <div className="checkbox-grid">
                          <CRow md={8}>
                            {pilesdata.SYMPTOMS.swelling.map((option) => (
                              <CFormCheck
                                inline
                                key={option}
                                value={option}
                                label={option}
                                checked={formData.SYMPTOMS.swelling.includes(option)}
                                // onChange={handleCheckboxChange}
                                onChange={(event) =>
                                  handleCheckboxChange(event, 'SYMPTOMS', 'swelling')
                                }
                              />
                            ))}
                          </CRow>
                        </div>
                      </CCol>
                    </CRow>
                    <CRow className="mt-4">
                      <CCol md={4}></CCol>

                      <CCol md={4}>
                        <h6 className="pb-4">
                          <b>Itching</b>
                        </h6>
                      </CCol>
                      <CCol md={4}>
                        <div className="checkbox-grid">
                          <CRow md={8}>
                            {pilesdata.SYMPTOMS.Itching.map((option) => (
                              <CFormCheck
                                inline
                                key={option}
                                value={option}
                                label={option}
                                checked={formData.SYMPTOMS.Itching.includes(option)}
                                onChange={(event) =>
                                  handleCheckboxChange(event, 'SYMPTOMS', 'Itching')
                                }
                              />
                            ))}
                          </CRow>
                        </div>
                      </CCol>
                    </CRow>
                    <CRow className="mt-4">
                      <CCol md={4}></CCol>

                      <CCol md={4}>
                        <h6 className="pb-4">
                          <b>Burning</b>
                        </h6>
                      </CCol>
                      <CCol md={4}>
                        <div className="checkbox-grid">
                          <CRow md={8}>
                            {pilesdata.SYMPTOMS.Burning.map((option) => (
                              <CFormCheck
                                inline
                                key={option}
                                value={option}
                                label={option}
                                checked={formData.SYMPTOMS.Burning.includes(option)}
                                onChange={(event) =>
                                  handleCheckboxChange(event, 'SYMPTOMS', 'Burning')
                                }
                              />
                            ))}
                          </CRow>
                        </div>
                      </CCol>
                    </CRow>
                    <CRow className="mt-4">
                      <CCol md={4}>
                        <h6 className="pb-4">
                          <u>MODALITIES</u>
                        </h6>
                      </CCol>

                      <CCol md={4}>
                        <CFormLabel className="Cform_SubTitle">
                          <b>Aggravations</b>
                        </CFormLabel>
                      </CCol>
                      <CCol md={4}>
                        <CRow md={8}>
                          {pilesdata.ModalitieS.Aggravations.map((e) => (
                            <CFormCheck
                              inline
                              key={e}
                              value={e}
                              label={e}
                              checked={formData.ModalitieS.Aggravations.includes(e)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'ModalitieS', 'Aggravations')
                              }
                            />
                          ))}
                        </CRow>
                      </CCol>
                    </CRow>
                    <CRow className="mt-4">
                      <CCol md={4}></CCol>
                      <CCol md={4}>
                        <CFormLabel className="Cform_SubTitle">
                          <b>Ameliorations</b>
                        </CFormLabel>
                      </CCol>
                      <CCol md={4}>
                        <CRow md={8}>
                          {pilesdata.ModalitieS.Ameliorations.map((e) => (
                            <CFormCheck
                              inline
                              key={e}
                              value={e}
                              label={e}
                              checked={formData.ModalitieS.Ameliorations.includes(e)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'ModalitieS', 'Ameliorations')
                              }
                            />
                          ))}
                        </CRow>
                      </CCol>
                    </CRow>
                    <CRow className="mt-4">
                      <CCol md={4}>
                        <h6 className="pb-4">
                          <u>Concomitants</u>
                        </h6>
                      </CCol>
                      <CCol md={8}>
                        <CRow md={8}>
                          {pilesdata.CONCOMITANTS.map((e) => (
                            <CFormCheck
                              inline
                              key={e}
                              value={e}
                              label={e}
                              checked={formData.CONCOMITANTS.includes(e)}
                              onChange={(event) => handleCheckboxChange(event, 'CONCOMITANTS')}
                            />
                          ))}
                        </CRow>
                      </CCol>
                    </CRow>
                    <CRow className="mt-4">
                      <CCol md={4}>
                        <h6 className="pb-4">
                          <u>Stools</u>
                        </h6>
                      </CCol>
                      <CCol md={8}>
                        <CRow md={8}>
                          {pilesdata.STOOLS.map((e) => (
                            <CFormCheck
                              inline
                              key={e}
                              value={e}
                              label={e}
                              checked={formData.STOOLS.includes(e)}
                              onChange={(event) => handleCheckboxChange(event, 'STOOLS')}
                            />
                          ))}
                        </CRow>
                      </CCol>
                    </CRow>
                  </>
                </>
                <hr />

                <CButton color="primary" className="mt-3" onClick={handleNext}>
                  Next
                </CButton>
              </CForm>
            ) : disease == 'OTHER' ? (
              <CForm>
                <h5 style={{ textAlign: 'center' }}>PRESENTING COMPLAINTS </h5>
                <hr />
                <>
                  <CRow className="mt-5">
                    <CCol md={4}>
                      <CFormLabel className="Cform_Title">
                        <span className="Cform_Title"> Description</span>
                      </CFormLabel>
                    </CCol>
                    <CCol md={4}>
                      <div className="input-grid">
                        <CRow>
                          <CFormTextarea
                            id="Description"
                            rows={6}
                            placeholder="Enter Description here..."
                            value={formData.Description}
                            onChange={(e) =>
                              setFormData({ ...formData, Description: e.target.value })
                            }
                          />
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>
{/*                            */}






                </>
                <hr />
                <CButton color="primary" className="mt-3" onClick={handleNext}>
                  Next
                </CButton>
              </CForm>
            ) : null}
          </>
        )
      case 2:
        return (
          // <div>
          //     <h5>Payment Gateway</h5>
          //     <CButton color="primary" onClick={() => setFormData({ ...formData, payment: 'Razorpay' })}>
          //         Pay with Razorpay
          //     </CButton>
          //     <div className="mt-3" style={{ display: "flex", justifyContent: "space-between" }}>
          //         <CButton color="secondary" onClick={handlePrev}>Previous</CButton>
          //         <CButton color="primary" onClick={handleNext}>Next</CButton>
          //     </div>
          // </div>
          <>
            <CForm>
              <h5 style={{ textAlign: 'center' }}>HISTORY & PHYSCIAL GENERALS COMPLAINT</h5>
              <hr />

              <>
                <CRow className="mt-4">
                  <CCol md={12} style={{ textAlign: 'center' }}>
                    <CFormLabel className="Cform_Title">
                      <span className="Cform_Title">Family History</span>
                    </CFormLabel>
                  </CCol>
                </CRow>

                <CRow className="mt-4">
                  <CCol md={4}>
                    <span style={{ font: 'caption' }}> Paternal :-</span>
                    <br />
                    <h6 className="mt-2">
                      <u> Father</u>
                    </h6>
                  </CCol>
                  <CCol md={8}>
                    <div className="checkbox-grid">
                      <CRow md={8} className="mt-5">
                        {[...aLLERGICdata2.FAMILY_HISTORY.Paternal_Father, 'LIVE', 'DEAD'].map(
                          (option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.FAMILY.Father.includes(option)}
                              onChange={(event) => handleCheckboxChange(event, 'FAMILY', 'Father')}
                            />
                          ),
                        )}
                      </CRow>
                    </div>
                  </CCol>
                </CRow>
                <CRow className="mt-4">
                  <CCol md={4}>
                    <h6 className="pb-4">
                      <u>Grand Father</u>
                    </h6>
                  </CCol>
                  <CCol md={4}>
                    <div className="checkbox-grid">
                      <CRow md={8}>
                        {[...aLLERGICdata2.FAMILY_HISTORY.Paternal_Father, 'LIVE', 'DEAD'].map(
                          (option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.FAMILY.Paternal_Grand_Father.includes(option)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'FAMILY', 'Paternal_Grand_Father')
                              }
                            />
                          ),
                        )}
                      </CRow>
                    </div>
                  </CCol>
                </CRow>
                <CRow className="mt-4">
                  <CCol md={4}>
                    <h6 className="pb-4">
                      <u>Grand Mother</u>
                    </h6>
                  </CCol>
                  <CCol md={8}>
                    <div className="checkbox-grid">
                      <CRow md={8}>
                        {[...aLLERGICdata2.FAMILY_HISTORY.Paternal_Father, 'LIVE', 'DEAD'].map(
                          (option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.FAMILY.Paternal_Grand_Mother.includes(option)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'FAMILY', 'Paternal_Grand_Mother')
                              }
                            />
                          ),
                        )}
                      </CRow>
                    </div>
                  </CCol>
                </CRow>

                <CRow className="mt-4">
                  <CCol md={4}>
                    <h6>
                      <span style={{ font: 'caption' }}> Maternal :-</span>
                      <br />
                      <br />

                      <u>Mother</u>
                    </h6>
                  </CCol>
                  <CCol md={8}>
                    <div className="checkbox-grid">
                      <CRow md={8} className="mt-5">
                        {[...aLLERGICdata2.FAMILY_HISTORY.Mother, 'LIVE', 'DEAD'].map((option) => (
                          <CFormCheck
                            inline
                            key={option}
                            value={option}
                            label={option}
                            checked={formData.FAMILY.Mother.includes(option)}
                            onChange={(event) => handleCheckboxChange(event, 'FAMILY', 'Mother')}
                          />
                        ))}
                      </CRow>
                    </div>
                  </CCol>
                </CRow>
                <CRow className="mt-4">
                  <CCol md={4}>
                    <h6 className="pb-4">
                      <u>Grand Father</u>
                    </h6>
                  </CCol>
                  <CCol md={4}>
                    <div className="checkbox-grid">
                      <CRow md={8}>
                        {[...aLLERGICdata2.FAMILY_HISTORY.Mother, 'LIVE', 'DEAD'].map((option) => (
                          <CFormCheck
                            inline
                            key={option}
                            value={option}
                            label={option}
                            checked={formData.FAMILY.Maternal_Grand_Father.includes(option)}
                            onChange={(event) =>
                              handleCheckboxChange(event, 'FAMILY', 'Maternal_Grand_Father')
                            }
                          />
                        ))}
                      </CRow>
                    </div>
                  </CCol>
                </CRow>
                <CRow className="mt-4">
                  <CCol md={4}>
                    <h6 className="pb-4">
                      <u>Grand Mother</u>
                    </h6>
                  </CCol>
                  <CCol md={8}>
                    <div className="checkbox-grid">
                      <CRow md={8}>
                        {[...aLLERGICdata2.FAMILY_HISTORY.Mother, 'LIVE', 'DEAD'].map((option) => (
                          <CFormCheck
                            inline
                            key={option}
                            value={option}
                            label={option}
                            checked={formData.FAMILY.Maternal_Grand_Mother.includes(option)}
                            onChange={(event) =>
                              handleCheckboxChange(event, 'FAMILY', 'Maternal_Grand_Mother')
                            }
                          />
                        ))}
                      </CRow>
                    </div>
                  </CCol>
                </CRow>
                <CRow className="mt-4">
                  <CCol md={4}>
                    {' '}
                    <h6>
                      <span style={{ font: 'caption' }}>Siblings :-</span>
                      <br />
                      <br />

                      <u>Brother</u>
                    </h6>
                  </CCol>
                  <CCol md={8}>
                    <div className="checkbox-grid">
                      <CRow md={8} className="mt-5">
                        {[...aLLERGICdata2.FAMILY_HISTORY.Maternal, 'LIVE', 'DEAD'].map(
                          (option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.FAMILY.Siblings_Brother.includes(option)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'FAMILY', 'Siblings_Brother')
                              }
                            />
                          ),
                        )}
                      </CRow>
                    </div>
                  </CCol>
                </CRow>
                <CRow className="mt-4">
                  <CCol md={4}>
                    <h6 className="pb-4">
                      {' '}
                      <u>sister</u>
                    </h6>
                  </CCol>
                  <CCol md={8}>
                    <div className="checkbox-grid">
                      <CRow md={8}>
                        {[...aLLERGICdata2.FAMILY_HISTORY.Maternal, 'LIVE', 'DEAD'].map(
                          (option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.FAMILY.Siblings_sister.includes(option)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'FAMILY', 'Siblings_sister')
                              }
                            />
                          ),
                        )}
                      </CRow>
                    </div>
                  </CCol>
                </CRow>
              </>

              {/* //2nd Complaint */}
              <>
                <CRow className="mt-4">
                  <CCol md={4}>
                    <h6 className="pb-4">
                      <u>HISTORY OF ANY OTHER ILLNESS</u>
                    </h6>
                  </CCol>
                  <CCol md={8}>
                    {/* <CFormLabel className="Cform_SubTitle">
                    <b>Time</b>
                  </CFormLabel> */}
                    <div className="checkbox-grid">
                      <CRow md={8}>
                        {[...aLLERGICdata2.HISTORY_OF_ANY_OTHER_ILLNESS, 'Joint_Complaint']
                          .filter(
                            (option) =>
                              option !== 'Allopathy-years' &&
                              option !== 'Ayurvedic-Years' &&
                              option !== 'Homeopathy-Years' &&
                              // option !== 'Gall_Stone' &&
                              // option !== 'Gastric_issues' &&
                              // option !== 'Gyne_Complaints' &&
                              // option !== 'Kidney_issues' &&
                              // option !== 'Renal_Store' &&
                              // option !== 'Sexual_Complaints' &&
                              // option !== 'Skin_Complaint' &&

                              option !== 'Jamb_problem',
                          )

                          .map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.FAMILY.History_Illness.includes(option)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'FAMILY', 'History_Illness')
                              }
                            />
                          ))}
                      </CRow>
                    </div>
                  </CCol>
                </CRow>
                <CRow className="mt-4">
                  <CCol md={4}>
                    <h6 className="mt-4">
                      <u>Any Treatment History For Same Diease</u>
                    </h6>
                  </CCol>
                  <CCol md={8}>
                    <div className="form-grid">
                      <CRow md={4}>
                        {[...aLLERGICdata2.HISTORY_OF_ANY_OTHER_ILLNESS]
                          .filter(
                            (option) =>
                              option !== 'Gall_Stone' &&
                              option !== 'Gastric_issues' &&
                              option !== 'Renal_Store' &&
                              option !== 'Skin_Complaint' &&
                              option !== 'Jamb_problem' &&
                              option !== 'Kidney_issues' &&
                              option !== 'Sexual_Complaints' &&
                              option !== 'TYPHOID' &&
                              option !== 'PNEUMONIA' &&
                              option !== 'JAUNDICE' &&
                              option !== 'MALARIA' &&
                              option !== 'Chickenguinea' &&
                              option !== 'Dengue' &&
                              option !== 'Covid' &&
                              option !== 'Injury' &&
                              option !== 'Any_Hospitalization ' &&
                              option !== 'Joint_Complaint' &&
                              option !== 'Renal_Stone' &&
                              option !== 'Gyne_Complaints',
                          )
                          .map((option, index) => (
                            <CCol key={option} md={6} className="mt-3">
                              <CFormLabel htmlFor={`History_Disease-${index}`}>{option}</CFormLabel>
                              <CFormInput
                                type="text"
                                id={`History_Disease-${index}`} // Unique ID using index
                                value={formData.FAMILY.History_Disease[index] || ''} // Correctly reference the value using index
                                onChange={(event) =>
                                  handleTextboxChange(
                                    event,
                                    'FAMILY',
                                    'History_Disease',
                                    index,
                                    option,
                                  )
                                } // Pass the index to handleTextboxChange
                                placeholder={`Enter years ${option}`} // Placeholder text
                              />
                            </CCol>
                          ))}
                      </CRow>
                    </div>
                  </CCol>
                </CRow>
                {/* Allopathy Years Input */}
                {/* <CRow>
                  <CCol md={4}></CCol>
                  <CCol md={4} className="mt-1">
                    <CFormLabel htmlFor="Allopathy-years">Allopathy-Years</CFormLabel>
                  </CCol>
                  <CCol md={4}>
                    <CFormInput
                      type="text"
                      id="Allopathy-years"
                      value={formData.FAMILY.Allopathy_Years || ''}
                      onChange={(event) => handleTextbox(event, 'FAMILY', 'Allopathy_Years')}
                      placeholder="Enter years"
                    />
                  </CCol>
                </CRow>
                <CRow>
                  <CCol md={4}></CCol>
                  <CCol md={4}>
                    <CFormLabel htmlFor="Homeopathy_Years">Homeopathy-Years</CFormLabel>
                  </CCol>
                  <CCol md={4}>
                    <CFormInput
                      type="text"
                      id="Homeopathy_Years"
                      value={formData.FAMILY.Homeopathy_Years || ''}
                      onChange={(event) => handleTextbox(event, 'FAMILY', 'Homeopathy_Years')}
                      placeholder="Enter years"
                    />
                  </CCol>
                </CRow>
                <CRow>
                  <CCol md={4}></CCol>
                  <CCol md={4}>
                    <CFormLabel htmlFor="Ayurvedic_Years">Ayurvedic - Years</CFormLabel>
                  </CCol>
                  <CCol md={4}>
                    <CFormInput
                      type="text"
                      id="Ayurvedic_Years"
                      value={formData.FAMILY.Ayurvedic_Years || ''}
                      onChange={(event) => handleTextbox(event, 'FAMILY', 'Ayurvedic_Years')}
                      placeholder="Enter years"
                    />
                  </CCol> 
                </CRow>*/}
                <CRow className="mt-5">
                  <CCol md={4}>
                    <h6 className="pb-4">
                      <u>ANY OTHER Current ILLNESS</u>
                    </h6>
                  </CCol>
                  <CCol md={8}>
                    <div className="checkbox-grid">
                      <CRow md={8}>
                        {[...aLLERGICdata2.HISTORY_OF_ANY_OTHER_ILLNESS, 'Joint_complaints ']
                          .filter(
                            (option) =>
                              option !== 'Allopathy-years' &&
                              option !== 'Ayurvedic-Years' &&
                              option !== 'Homeopathy-Years' &&
                              option !== 'Any_Hospitalization ' &&
                              option !== 'Chicken_guinea' &&
                              option !== 'Covid' &&
                              option !== 'Dengue' &&
                              option !== 'Injury' &&
                              option !== 'JAUNDICE' &&
                              option !== 'Jamb_problem' &&
                              option !== 'MALARIA' &&
                              option !== 'PNEUMONIA' &&
                              option !== 'TYPHOID',
                          )

                          .map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.FAMILY.Current_Illness.includes(option)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'FAMILY', 'Current_Illness')
                              }
                            />
                          ))}
                      </CRow>
                    </div>
                  </CCol>
                </CRow>
                <hr />
                <CRow className="mt-4">
                  <CCol md={12} style={{ textAlign: 'center' }}>
                    <CFormLabel className="Cform_Title">
                      <span className="Cform_Title">PHYSICAL GENERALS</span>
                    </CFormLabel>
                  </CCol>
                </CRow>
                <CRow className="mt-4">
                  <CCol md={4}>
                    <h6 className="pb-4">
                      {' '}
                      <u>Appetite</u>
                    </h6>
                  </CCol>
                  <CCol md={8}>
                    <div className="checkbox-grid">
                      <CRow md={8}>
                        {aLLERGICdata2.PHYSICAL_GENERALS.Appetite.map((option) => (
                          <CFormCheck
                            inline
                            key={option}
                            value={option}
                            label={option}
                            checked={formData.PHYSICAL_GENERALS.Appetite.includes(option)}
                            onChange={(event) =>
                              handleCheckboxChange(event, 'PHYSICAL_GENERALS', 'Appetite')
                            }
                          />
                        ))}
                      </CRow>
                    </div>
                  </CCol>
                </CRow>
                <CRow className="mt-4">
                  <CCol md={4}>
                    <h6 className="pb-4">
                      <u>Thirst</u>
                    </h6>
                  </CCol>
                  <CCol md={4}>
                    <div className="checkbox-grid">
                      <CRow md={8}>
                        {[
                          ...aLLERGICdata2.PHYSICAL_GENERALS.Thirst,
                          'want at repeated short intervals',
                          'Large Quantity at Large Intervals',
                          'Cold water',
                          'icy cold water',
                          'Hot water',
                        ].map((option) => (
                          <CFormCheck
                            inline
                            key={option}
                            value={option}
                            label={option}
                            checked={formData.PHYSICAL_GENERALS.Thirst.includes(option)}
                            onChange={(event) =>
                              handleCheckboxChange(event, 'PHYSICAL_GENERALS', 'Thirst')
                            }
                          />
                        ))}
                      </CRow>
                    </div>
                  </CCol>
                </CRow>
                <CRow className="mt-4">
                  <CCol md={4}>
                    <h6 className="pb-4">
                      {' '}
                      <u>Urine</u>
                    </h6>
                  </CCol>
                  <CCol md={8}>
                    <div className="checkbox-grid">
                      <CRow md={8}>
                        {aLLERGICdata2.PHYSICAL_GENERALS.Urine.filter(
                          (option) => option !== 'Day_time' && option !== 'Night_Time ',
                        ).map((option) => (
                          <CFormCheck
                            inline
                            key={option}
                            value={option}
                            label={option}
                            checked={formData.PHYSICAL_GENERALS.Urine.includes(option)}
                            onChange={(event) =>
                              handleCheckboxChange(event, 'PHYSICAL_GENERALS', 'Urine')
                            }
                          />
                        ))}
                      </CRow>
                    </div>
                    <div className="dropdown-grid mt-2">
                      {aLLERGICdata2.PHYSICAL_GENERALS.Urine.filter(
                        (option) =>
                          option !== 'flow_normal' &&
                          option !== 'flow_obstructed' &&
                          option !== 'yellow_Color' &&
                          option !== 'offensive' &&
                          option !== 'Bloody' &&
                          option !== 'Straw_like_Color' &&
                          option !== 'Watery' &&
                          option !== 'Flow_Repeated ',
                      ).map((option, index) => (
                        <CCol md={4} key={index}>
                          <CFormLabel htmlFor={`Urine-${index}`}>{option}</CFormLabel>
                          <CFormSelect
                            id={`Urine-${index}`}
                            value={formData.PHYSICAL_GENERALS.Urine[index] || ''}
                            onChange={(event) =>
                              handleDropdownChange(event, 'PHYSICAL_GENERALS', 'Urine', index)
                            }
                          >
                            <option value="">Select</option>
                            <option value={`${option} : 1`}>1</option>
                            <option value={`${option} : 2`}>2</option>
                            <option value={`${option} : 3`}>3</option>
                            <option value={`${option} : 4`}>4</option>
                            <option value={`${option} : 5`}>5</option>
                            <option value={`${option} : 6`}>6</option>
                            <option value={`${option} : 7`}>7</option>
                            <option value={`${option} : 8`}>8</option>
                            <option value={`${option} : 9`}>9</option>
                            <option value={`${option} : 10`}>10</option>
                            <option value={`${option} : 11`}>11</option>
                            <option value={`${option} : 12`}>12</option>
                            <option value={`${option} : 13`}>13</option>
                            <option value={`${option} : 14`}>14</option>
                            <option value={`${option} : 15`}>15</option>
                            <option value={`${option} : 16`}>16</option>
                            <option value={`${option} : 17`}>17</option>
                            <option value={`${option} : 18`}>18</option>
                            <option value={`${option} : 19`}>19</option>
                            <option value={`${option} : 10`}>20</option>
                          </CFormSelect>
                        </CCol>
                      ))}
                    </div>
                  </CCol>

                  <CCol md={4} className="mt-5">
                    <h6 className="pb-4">
                      {' '}
                      <u>Stools</u>
                    </h6>
                  </CCol>
                  <CCol md={8} className="mt-5">
                    <div className="checkbox-grid">
                      <CRow md={8}>
                        {aLLERGICdata2.PHYSICAL_GENERALS.Stools.filter(
                          (option) => option !== 'Time',
                        ).map((option) => (
                          <CFormCheck
                            inline
                            key={option}
                            value={option}
                            label={option}
                            checked={formData.PHYSICAL_GENERALS.Stools.includes(option)}
                            onChange={(event) =>
                              handleCheckboxChange(event, 'PHYSICAL_GENERALS', 'Stools')
                            }
                          />
                        ))}

                        <div className="dropdown-grid mt-2">
                          {aLLERGICdata2.PHYSICAL_GENERALS.Stools.filter(
                            (option) => option === 'Time', // Only include the "Time" option
                          ).map((option, index) => (
                            <CCol md={8} key={index}>
                              <CFormLabel htmlFor={`Stools-${index}`}>{option}</CFormLabel>
                              <CFormSelect
                                id={`Stools-${index}`}
                                value={formData.PHYSICAL_GENERALS.Stools[index] || ''}
                                onChange={(event) =>
                                  handleDropdownChange(event, 'PHYSICAL_GENERALS', 'Stools', index)
                                }
                              >
                                <option value="">Select</option>
                                <option value={`${option} : 1`}>1</option>
                                <option value={`${option} : 2`}>2</option>
                                <option value={`${option} : 3`}>3</option>
                                <option value={`${option} : 4`}>4</option>
                                <option value={`${option} : 5`}>5</option>
                                <option value={`${option} : 6`}>6</option>
                                <option value={`${option} : 7`}>7</option>
                                <option value={`${option} : 8`}>8</option>
                                <option value={`${option} : 9`}>9</option>
                                <option value={`${option} : 10`}>10</option>
                                <option value={`${option} : 11`}>11</option>
                                <option value={`${option} : 12`}>12</option>
                                <option value={`${option} : 13`}>13</option>
                                <option value={`${option} : 14`}>14</option>
                                <option value={`${option} : 15`}>15</option>
                                <option value={`${option} : 16`}>16</option>
                                <option value={`${option} : 17`}>17</option>
                                <option value={`${option} : 18`}>18</option>
                                <option value={`${option} : 19`}>19</option>
                                <option value={`${option} : 10`}>20</option>
                              </CFormSelect>
                            </CCol>
                          ))}
                        </div>
                      </CRow>
                    </div>
                  </CCol>
                </CRow>
                <CRow className="mt-4">
                  <CCol md={4}>
                    <h6 className="pb-4">
                      {' '}
                      <u>Sleep</u>
                    </h6>
                  </CCol>
                  <CCol md={8}>
                    <div className="checkbox-grid">
                      <CRow md={8}>
                        {aLLERGICdata2.PHYSICAL_GENERALS.Sleep.map((option) => (
                          <CFormCheck
                            inline
                            key={option}
                            value={option}
                            label={option}
                            checked={formData.PHYSICAL_GENERALS.Sleep.includes(option)}
                            onChange={(event) =>
                              handleCheckboxChange(event, 'PHYSICAL_GENERALS', 'Sleep')
                            }
                          />
                        ))}
                      </CRow>
                    </div>
                  </CCol>
                  <CCol md={4} className="mt-5">
                    <h6 className="pb-4">
                      {' '}
                      {/* jata da */}
                      <u>Desires </u>
                    </h6>
                  </CCol>
                  <CCol md={8} className="mt-5">
                    <div className="dropdown-grid">
                      <CRow md={8}>
                        {aLLERGICdata2.PHYSICAL_GENERALS.Desires.map(
                          (
                            option,
                            index, // Add index to map function
                          ) => (
                            <CCol md={4} key={index}>
                              {' '}
                              {/* Use index as key */}
                              <CFormLabel htmlFor={`desire-${index}`}>{option}</CFormLabel>
                              <br></br>
                              <CRow md={2}>
                                {' '}
                                <CFormSelect
                                  id={`desire-${index}`} // Adjusted to match the format
                                  value={formData.PHYSICAL_GENERALS.Desires[index] || ''} // Ensure value is correctly fetched from formData
                                  onChange={
                                    (event) =>
                                      handleDropdownChange(
                                        event,
                                        'PHYSICAL_GENERALS',
                                        'Desires',
                                        index,
                                      ) // Pass 'Desires' and index for correct handling
                                  }
                                >
                                  <option value="">Select</option>
                                  <option value={`${option} : +1`}>+1</option>
                                  <option value={`${option} : +2`}>+2</option>
                                  <option value={`${option} : +3`}>+3</option>
                                </CFormSelect>
                              </CRow>
                            </CCol>
                          ),
                        )}
                      </CRow>
                    </div>
                  </CCol>
                </CRow>
                <CRow className="mt-4">
                  <CCol md={4}>
                    <h6 className="pb-4">
                      {' '}
                      <u>Tongue</u>
                    </h6>
                  </CCol>
                  <CCol md={8}>
                    <div className="checkbox-grid">
                      <CRow md={8}>
                        {[...aLLERGICdata2.PHYSICAL_GENERALS.Tongue, 'Moist']
                          .filter((option) => option !== 'Mash')
                          .map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.PHYSICAL_GENERALS.Tongue.includes(option)}
                              onChange={(event) =>
                                handleCheckboxChange(event, 'PHYSICAL_GENERALS', 'Tongue')
                              }
                            />
                          ))}
                      </CRow>
                    </div>
                  </CCol>
                  <CCol md={4} className="mt-4">
                    <h6 className="pb-4">
                      <u>Thermals</u>
                    </h6>
                  </CCol>
                  <CCol md={8} className="mt-4">
                    <div className="dropdown-grid">
                      <CRow md={8}>
                        {aLLERGICdata2.PHYSICAL_GENERALS.Thermals.map((option, index) => (
                          <CCol md={4} key={index}>
                            <CFormLabel htmlFor={`thermal-${index}`}>{option}</CFormLabel>
                            <CFormSelect
                              id={`thermal-${index}`}
                              value={formData.PHYSICAL_GENERALS.Thermals[index] || ''}
                              onChange={(event) =>
                                handleDropdownChange(event, 'PHYSICAL_GENERALS', 'Thermals', index)
                              }
                            >
                              <option value="">Select</option>
                              <option value={`${option} : +1`}>+1</option>
                              <option value={`${option} : +2`}>+2</option>
                              <option value={`${option} : +3`}>+3</option>
                            </CFormSelect>
                          </CCol>
                        ))}
                      </CRow>
                    </div>
                  </CCol>
                </CRow>

                <CRow className="mt-4">
                  <CCol md={4}>
                    <h6 className="pb-4">
                      {' '}
                      <u>Perspiration</u>
                    </h6>
                  </CCol>
                  <CCol md={8}>
                    <div className="checkbox-grid">
                      <CRow md={8}>
                        {' '}
                        {aLLERGICdata2.PHYSICAL_GENERALS.Perspirations.filter(
                          (option) => option !== 'offensive',
                        ).map((option) => (
                          <CFormCheck
                            inline
                            key={option}
                            value={option}
                            label={option}
                            checked={formData.PHYSICAL_GENERALS.Perspirations.includes(option)}
                            onChange={(event) =>
                              handleCheckboxChange(event, 'PHYSICAL_GENERALS', 'Perspirations')
                            } // onChange={handleCheckboxChange}
                          />
                        ))}
                        <div className="dropdown-grid">
                          {aLLERGICdata2.PHYSICAL_GENERALS.Perspirations.filter(
                            (option) =>
                              option !== 'Profuse' &&
                              option !== 'Scanty' &&
                              option !== 'No_Perspiration',
                          ).map((option, index) => (
                            <CCol md={8} className="mt-1" key={index}>
                              <CFormLabel htmlFor={`Perspirations-${index}`}>{option}</CFormLabel>
                              <CFormSelect
                                id={`Perspirations-${index}`}
                                value={formData.PHYSICAL_GENERALS.Perspirations[index] || ''}
                                onChange={(event) =>
                                  handleDropdownChange(
                                    event,
                                    'PHYSICAL_GENERALS',
                                    'Perspirations',
                                    index,
                                  )
                                }
                              >
                                <option value="">Select</option>
                                <option value={`${option} : +1`}>+1</option>
                                <option value={`${option} : +2`}>+2</option>
                                <option value={`${option} : +3`}>+3</option>
                              </CFormSelect>
                            </CCol>
                          ))}
                        </div>
                      </CRow>
                    </div>
                  </CCol>
                </CRow>
                <CRow className="mt-4">
                  <CCol md={4}></CCol>
                  <CCol md={4} className="mt-2">
                    <CFormLabel className="Cform_SubTitle">
                      <b>Stains</b>
                    </CFormLabel>
                  </CCol>
                  <CCol md={4}>
                    <div className="checkbox-grid">
                      <CRow md={8}>
                        {aLLERGICdata2.PHYSICAL_GENERALS.Perspiration_Stains.map((option) => (
                          <CFormCheck
                            inline
                            key={option}
                            value={option}
                            label={option}
                            checked={formData.PHYSICAL_GENERALS.Perspiration_Stains.includes(
                              option,
                            )}
                            onChange={(event) =>
                              handleCheckboxChange(
                                event,
                                'PHYSICAL_GENERALS',
                                'Perspiration_Stains',
                              )
                            }
                          />
                        ))}
                      </CRow>
                    </div>
                  </CCol>
                </CRow>
                <CRow className="mt-4">
                  <CCol md={4}></CCol>
                  <CCol md={4} className="mt-3">
                    <CFormLabel className="Cform_SubTitle">
                      <b>Location</b>
                    </CFormLabel>
                  </CCol>
                  <CCol md={4}>
                    <div className="checkbox-grid">
                      <CRow md={8}>
                        {aLLERGICdata2.PHYSICAL_GENERALS.Perspiration_Location.map((option) => (
                          <CFormCheck
                            inline
                            key={option}
                            value={option}
                            label={option}
                            checked={formData.PHYSICAL_GENERALS.Perspiration_Location.includes(
                              option,
                            )}
                            onChange={(event) =>
                              handleCheckboxChange(
                                event,
                                'PHYSICAL_GENERALS',
                                'Perspiration_Location',
                              )
                            }
                          />
                        ))}
                      </CRow>
                    </div>
                  </CCol>
                </CRow>
                <CRow className="mt-4">
                  <CCol md={4}>
                    <h6 className="pb-4">
                      {' '}
                      <u>Addiction</u>
                    </h6>
                  </CCol>
                  <CCol md={8}>
                    <div className="checkbox-grid">
                      <CRow md={8}>
                        {aLLERGICdata2.PHYSICAL_GENERALS.Addiction.map((option) => (
                          <CFormCheck
                            inline
                            key={option}
                            value={option}
                            label={option}
                            checked={formData.PHYSICAL_GENERALS.Addiction.includes(option)}
                            onChange={(event) =>
                              handleCheckboxChange(event, 'PHYSICAL_GENERALS', 'Addiction')
                            } // onChange={handleCheckboxChange}
                          />
                        ))}
                      </CRow>
                    </div>
                  </CCol>
                </CRow>
                <CRow className="mt-4">
                  <CCol md={4}>
                    <h6 className="pb-4">
                      {' '}
                      <u>Mental Generals</u>
                    </h6>
                  </CCol>
                  <CCol md={8}>
                    <div className="checkbox-grid">
                      <CRow md={8}>
                        {aLLERGICdata2?.PHYSICAL_GENERALS?.mental_Generals.map((option) => (
                          <CFormCheck
                            inline
                            key={option}
                            value={option}
                            label={option}
                            checked={formData.PHYSICAL_GENERALS.mental_Generals.includes(option)}
                            onChange={(event) =>
                              handleCheckboxChange(event, 'PHYSICAL_GENERALS', 'mental_Generals')
                            }
                          />
                        ))}
                      </CRow>
                    </div>
                  </CCol>
                </CRow>
              </>

              <div className="mt-3" style={{ display: 'flex', justifyContent: 'space-between' }}>
                <CButton color="secondary" onClick={handlePrev}>
                  Previous
                </CButton>
                <CButton color="primary" onClick={handleNext}>
                  Next
                </CButton>
              </div>
            </CForm>
          </>
        )
      case 3:
        return (
          <>
            {disease == 'FOR ALLERGIC RHINITIS' ? (
              <CForm>
                <h5>ADVICE & DIAGNOSIS</h5>
                <hr />
                <>
                  <CRow className="mt-4">
                    <CCol md={4}>
                      <h6 className="pb-4">
                        <u>Advice</u>
                      </h6>
                    </CCol>
                    <CCol md={8}>
                      {/* <CFormLabel className="Cform_SubTitle">
                    <b>Time</b>
                  </CFormLabel> */}
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {[...aLLERGICdata3.Advice, 'AEC', 'Serum IgE', 'Xray Adenoid']
                            .filter(
                              (option) =>
                                option !== 'AFL' &&
                                option !== 'Scrum_Ige' &&
                                option !== 'Xxy_Adenoid',
                            )

                            .map((option) => (
                              <CFormCheck
                                inline
                                key={option}
                                value={option}
                                label={option}
                                checked={formData.Advice.includes(option)}
                                onChange={(event) => handleCheckboxChange(event, 'Advice')}
                              />
                            ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>
                  <CRow className="mt-4">
                    <CCol md={4}>
                      <h6 className="pb-4">
                        <u>Diagnosis</u>
                      </h6>
                    </CCol>
                    <CCol md={4}>
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {aLLERGICdata3.Diagnosis.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.Diagnosis.includes(option)}
                              onChange={(event) => handleCheckboxChange(event, 'Diagnosis')}
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>
                </>

                <div className="mt-3" style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <CButton color="secondary" onClick={handlePrev}>
                    Previous
                  </CButton>
                  <CButton color="primary" onClick={handleNext}>
                    Next
                  </CButton>
                </div>
              </CForm>
            ) : disease == 'LEUCORRHEA' ? (
              <CForm>
                <h5 style={{ textAlign: 'center' }}>ADVICE & DIAGNOSIS</h5>
                <hr />
                <>
                  <CRow className="mt-4">
                    <CCol md={4}>
                      <h6 className="pb-4">
                        <u>Advice</u>
                      </h6>
                    </CCol>
                    <CCol md={8}>
                      {/* <CFormLabel className="Cform_SubTitle">
                  <b>Time</b>
                </CFormLabel> */}
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {lEUCORRHEAdata3.Advice.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.Advice.includes(option)}
                              onChange={(event) => handleCheckboxChange(event, 'Advice')}
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>
                  <CRow className="mt-4">
                    <CCol md={4}>
                      <h6 className="pb-4">
                        <u>Diagnosis</u>
                      </h6>
                    </CCol>
                    <CCol md={8}>
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {lEUCORRHEAdata3.Diagnosis.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.Diagnosis.includes(option)}
                              onChange={(event) => handleCheckboxChange(event, 'Diagnosis')}
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>
                </>

                <div className="mt-3" style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <CButton color="secondary" onClick={handlePrev}>
                    Previous
                  </CButton>
                  <CButton color="primary" onClick={handleNext}>
                    Next
                  </CButton>
                </div>
              </CForm>
            ) : disease == 'MIGRAINE' ? (
              <CForm>
                <h5 style={{ textAlign: 'center' }}>ADVICE & DIAGNOSIS </h5>
                <hr />
                <>
                  <CRow className="mt-4">
                    <CCol md={4}>
                      <h6 className="pb-4">
                        <u>Advice</u>
                      </h6>
                    </CCol>
                    <CCol md={8}>
                      {/* <CFormLabel className="Cform_SubTitle">
                <b>Time</b>
              </CFormLabel> */}
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {mIGRAINEdata3.Advice.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.Advice.includes(option)}
                              onChange={(event) => handleCheckboxChange(event, 'Advice')}
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>{' '}
                  <CRow className="mt-4">
                    <CCol md={4}>
                      <h6 className="pb-4">
                        <u>Diagnosis</u>
                      </h6>
                    </CCol>
                    <CCol md={8}>
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {mIGRAINEdata3.Diagnosis.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.Diagnosis.includes(option)}
                              onChange={(event) => handleCheckboxChange(event, 'Diagnosis')}
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>
                </>

                <div className="mt-3" style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <CButton color="secondary" onClick={handlePrev}>
                    Previous
                  </CButton>
                  <CButton color="primary" onClick={handleNext}>
                    Next
                  </CButton>
                </div>
              </CForm>
            ) : disease == 'PILES OR FISTULA OR FISSURES' ? (
              <CForm>
                <h5 style={{ textAlign: 'center' }}>ADVICE & DIAGNOSIS</h5>
                <hr />
                <>
                  <CRow className="mt-4">
                    <CCol md={4}>
                      <h6 className="pb-4">
                        <u>Advice</u>
                      </h6>
                    </CCol>
                    <CCol md={8}>
                      {/* <CFormLabel className="Cform_SubTitle">
                  <b>Time</b>
                </CFormLabel> */}
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {pilesdata3.ADVICE.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.Advice.includes(option)}
                              onChange={(event) => handleCheckboxChange(event, 'Advice')}
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>

                    <CCol md={4} className="mt-4">
                      <h6 className="pb-4">
                        <u>Diagnosis</u>
                      </h6>
                    </CCol>
                    <CCol md={4}>
                      <div className="checkbox-grid">
                        <CRow md={8} className="mt-4">
                          {pilesdata3.DIAGNOSIS.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.Diagnosis.includes(option)}
                              onChange={(event) => handleCheckboxChange(event, 'Diagnosis')}
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>
                </>

                <div className="mt-3" style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <CButton color="secondary" onClick={handlePrev}>
                    Previous
                  </CButton>
                  <CButton color="primary" onClick={handleNext}>
                    Next
                  </CButton>
                </div>
              </CForm>
            ) : disease == 'OTHER' ? (
              <CForm>
                <h5 style={{ textAlign: 'center' }}>ADVICE & DIAGNOSIS </h5>
                <hr />
                <>
                  <CRow className="mt-4">
                    <CCol md={4}>
                      <h6 className="pb-4">
                        <u>Advice</u>
                      </h6>
                    </CCol>
                    <CCol md={8}>
                      {/* <CFormLabel className="Cform_SubTitle">
                <b>Time</b>
              </CFormLabel> */}
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {mIGRAINEdata3.Advice.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.Advice.includes(option)}
                              onChange={(event) => handleCheckboxChange(event, 'Advice')}
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>{' '}
                  <CRow className="mt-4">
                    <CCol md={4}>
                      <h6 className="pb-4">
                        <u>Diagnosis</u>
                      </h6>
                    </CCol>
                    <CCol md={8}>
                      <div className="checkbox-grid">
                        <CRow md={8}>
                          {mIGRAINEdata3.Diagnosis.map((option) => (
                            <CFormCheck
                              inline
                              key={option}
                              value={option}
                              label={option}
                              checked={formData.Diagnosis.includes(option)}
                              onChange={(event) => handleCheckboxChange(event, 'Diagnosis')}
                            />
                          ))}
                        </CRow>
                      </div>
                    </CCol>
                  </CRow>
                </>

                <div className="mt-3" style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <CButton color="secondary" onClick={handlePrev}>
                    Previous
                  </CButton>
                  <CButton color="primary" onClick={handleNext}>
                    Next
                  </CButton>
                </div>
              </CForm>
            )  : null}
          </>
        )

      case 4:
        return (
          <CForm>
            <h5 style={{ textAlign: 'center' }}>PREVIEW</h5>
            <hr />
            <CRow className="mt-4">
              <div>
                <DataDisplay data={formData} />
                {formData.Description && (
                  <div className="mt-4">
                    <h6>
                      <strong>Description :</strong>
                    </h6>
                    <p>{formData.Description}</p>
                  </div>
                )}
              </div>

              <div>
                {row.length > 0 ? (
                  <ul>
                    {row.map((rowItem) => (
                      <li key={rowItem.product_id}>
                        <strong>{rowItem.product_name}</strong> - {rowItem.description} - Time:{' '}
                        {qty[rowItem.product_id] ? qty[rowItem.product_id] : 'Not specified'}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p></p>
                )}
              </div>
            </CRow>

            <div className="mt-5" style={{ display: 'flex', justifyContent: 'space-between' }}>
              <CButton
                color="secondary"
                onClick={() => {
                  handlePrev()
                  setRow([])
                  setQty({})
                }}
              >
                Previous
              </CButton>
              <CButton color="primary" onClick={handleNext}>
                Next
              </CButton>
            </div>
          </CForm>
        )

      case 5:
        return (
          <CForm>
            <h5 style={{ textAlign: 'center' }}>PRESCRIPTION</h5>
            <hr />
            <CRow className="mt-4">
              <CCol md={7}></CCol>
              <CCol md={5}>
                <CFormInput
                  type="text"
                  placeholder="Search for medicine names"
                  value={searchValue}
                  onChange={(e) => handleSearch(e.target.value)}
                />
              </CCol>
            </CRow>

            <CRow className="mt-4">
              <CCol md={12}>
                <div>
                  <Table
                    rowSelection={{
                      type: 'checkbox',
                      ...rowSelection,
                    }}
                    columns={columns1}
                    dataSource={filteredData.map((item) => ({
                      ...item,
                      key: item.product_id, // Ensure the key is `product_id`
                    }))}
                  />
                </div>
              </CCol>
            </CRow>

            {/* <div className="mt-3" style={{ display: 'flex', justifyContent: 'space-between' }}>
              <CButton
                color="secondary"
                onClick={() => {
                  handlePrev()
                }}
              >
                Previous
              </CButton>
              <CButton color="primary" onClick={handleNext}>
                Next
              </CButton>
            </div> */}

            <>
              <h5 style={{ textAlign: 'center' }}>PREVIEW</h5>
              <hr />
              <>
                <CRow className="mt-4">
                  <div>
                    {/* <h1></h1> */}
                    <DataDisplay data={formData} />
                    {formData.Description && formData.Description.trim() !== '' && (
                      <div className="mt-4">
                        <h6>
                          <strong>Description </strong>
                        </h6>
                        <div
                          style={{
                            background: '#f8f9fa',
                            padding: '10px',
                            borderRadius: '5px',
                            whiteSpace: 'pre-wrap',
                          }}
                        >
                          {formData.Description}
                        </div>
                      </div>
                    )}
                  </div>
                  <div>
                    <h3>PRESCRIPTION</h3>
                    {row.length > 0 ? (
                      <ul>
                        {row.map((rowItem) => (
                          <li className="mt-3" key={rowItem.product_id}>
                            <strong>{rowItem.product_name}</strong> - {rowItem.description} - Select
                            Time:
                            {/* Display selected times or 'Not specified' */}
                            {qty[rowItem.product_id] && qty[rowItem.product_id].length > 0
                              ? qty[rowItem.product_id].join(', ') // Join the selected times with a comma separator
                              : 'Not specified'}
                            {/* Add a delete button for each row */}
                            <CButton
                              color="secondary"
                              onClick={() => handleDeleteRow(rowItem.product_id)}
                              style={{
                                marginLeft: '10px',
                                borderRadius: '70px',
                                textAlign: 'center',
                                height: '35px',
                              }}
                            >
                              delete
                            </CButton>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p>No prescription selected</p>
                    )}
                  </div>
                </CRow>
              </>

              <div className="mt-5" style={{ display: 'flex', justifyContent: 'space-between' }}>
                <CButton
                  color="secondary"
                  onClick={() => {
                    handlePrev()
                    setRow([])
                    setQty('')
                  }}
                >
                  Previous
                </CButton>

                <CButton color="primary" onClick={() => handleSubmit()}>
                  Update
                </CButton>
              </div>
            </>
          </CForm>
        )

      default:
        return null
    }
  }

  const renderStepBar = () => {
    return (
      <div className="step-bar">
        {[1, 2, 3, 4, 5].map((e) => (
          <div key={e} className={`step ${step === e ? 'active' : ''}`}>
            {e}
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="mx-2 py-5">
      <ToastContainer />
      {!loading && (
        <>
          {renderStepBar()}
          {renderStepContent()}
        </>
      )}
    </div>
  )
}

export default AddDisease
