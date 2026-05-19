// AdminLayout.js
import React from 'react'
import {
  AppAdminContent,
  AdminSidebar,
  AppFooter,
  AppHeader,
  AppBreadcrumb,
} from '../components/index'
import adminRoutes from '../Routes/adminroutes'

const AdminLayout = () => {
  return (
    <div>
      <AdminSidebar />
      <div className="wrapper d-flex flex-column min-vh-100">
        <AppHeader />
        <div className="body flex-grow-1">
          <AppAdminContent routes={adminRoutes} />
        </div>
        <AppFooter />
      </div>
    </div>
  )
}

export default AdminLayout
