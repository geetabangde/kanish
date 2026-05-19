import OperatorDashboard from "../Pages/OperatorPages/Dashboard/Dashboard" 
import Patient from "../Pages/OperatorPages/Patient/Patient"
import Finance from "../Pages/OperatorPages/Finance/Finance"
import Addnew from "../Pages/OperatorPages/Patient/AddNew"
import PaymentSucessfull from "../Pages/OperatorPages/Patient/PaymentSucessfull"

const operatorroutes =[
    { path: '/operator-dashboard', name: 'operator Dashboard', element: Patient },
    { path: '/patient', name: 'operator Dashboard', element: Patient },
    { path: '/finance', name: 'operator Dashboard', element: Finance },
    { path: '/addNewpatient', name: 'Dashboard', element: Addnew },
    { path: '/payment-success', name: 'Dashboard', element: PaymentSucessfull },




]
export default operatorroutes
