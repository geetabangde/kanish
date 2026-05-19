import React from 'react'
import { AppDoctorContent, DoctorSidebar, AppFooter, DoctorHeader } from '../components/index'
import doctorroutes from "../Routes/doctorroutes"
export default function DoctorLayout() {
  return (
<div>
      <DoctorSidebar />
      <div className="wrapper d-flex flex-column min-vh-100">
        <DoctorHeader />
        <div className="body flex-grow-1">
          <AppDoctorContent routes={doctorroutes} />
        </div>
        <AppFooter />
      </div>
    </div>  )
}
