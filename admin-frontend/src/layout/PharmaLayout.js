import React from 'react'
import { AppPharmaContent, PharmaSidebar, AppFooter, PharmaHeader } from '../components/index'
import Pharmaroutes from '../Routes/Pharmaroutes'
export default function DoctorLayout() {
  return (
<div>
      <PharmaSidebar />
      <div className="wrapper d-flex flex-column min-vh-100">
        <PharmaHeader />
        <div className="body flex-grow-1">
          <AppPharmaContent routes={Pharmaroutes} />
        </div>
        <AppFooter />
      </div>
    </div>  )
}
