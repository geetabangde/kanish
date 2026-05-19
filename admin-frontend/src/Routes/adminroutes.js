// import AdminDashboard from '../layout/AdminLayout'
import AdminDashboard from '../Pages/AdminPages/Dashboard'
import Finanace from '../Pages/AdminPages/Finanace'
import Operators from '../Pages/AdminPages/Operators/Operators'
import Doctors from '../Pages/AdminPages/Doctors/Doctors'
import Pharamcy from '../Pages/AdminPages/Pharamcy/Pharamcy'
import MedicineList from '../Pages/AdminPages/Inventory/MedicineList'
import MedicineCategory from '../Pages/AdminPages/Inventory/MedicineCategory'
import Orders from '../Pages/AdminPages/Orders/Orders'
import History from '../Pages/AdminPages/Inventory/History/History'
import Invoice from '../Pages/AdminPages/Inventory/Invoice/InvoiceList'
import UserActivity from '../Pages/AdminPages/UserActivity/UserActivity'
import OperatorReports from '../Pages/AdminPages/Reports/OperatorReports'
import DoctorReports from '../Pages/AdminPages/Reports/DoctorReports'
import pharamcyReports from '../Pages/AdminPages/Reports/pharamcyReports'
import Commission from '../Pages/AdminPages/Commision'
import UserAppointment from '../Pages/AdminPages/Appointment/UserAppointment'
// routes/adminRoutes.js
const adminRoutes = [
  { path: '/admin-dashboard', name: 'Admin Dashboard', element: AdminDashboard },
  { path: '/Finance', name: 'Fianace', element: Finanace },
  { path: '/Commision', name: 'Commision', element: Commission },

  { path: '/Operators', name: 'Operators', element: Operators },
  { path: '/UserAppointment', name: 'UserAppointment', element: UserAppointment },

  { path: '/Doctors', name: 'Doctors', element: Doctors },
  { path: '/Pharamcy', name: 'Pharamcy', element: Pharamcy },

  { path: '/MedicineList', name: 'Doctors', element: MedicineList },

  { path: '/MedicineCategory', name: 'MedicineCategory', element: MedicineCategory },

  { path: '/Invoice', name: 'Orders', element: Invoice },
  { path: '/History', name: 'History', element: History },
  { path: '/UserActivity', name: 'UserActivity', element: UserActivity },

  { path: '/OperatorReports', name: 'OperatorReports', element: OperatorReports },

  { path: '/DoctorReports', name: 'DoctorReports', element: DoctorReports },

  { path: '/pharamcyReports', name: 'pharamcyReports', element: pharamcyReports },

  // other admin routes
]

export default adminRoutes
