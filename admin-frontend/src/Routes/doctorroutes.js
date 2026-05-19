import Dashboard from '../Pages/DoctorPages/Dashboard/Dashboard'
import NewCases from '../Pages/DoctorPages/Case/NewCases'
import CompletedCases from '../Pages/DoctorPages/Case/CompletedCases'
import AllCases from '../Pages/DoctorPages/Case/AllCases'
import Operators from '../Pages/DoctorPages/Operators/operators'
import Finance from '../Pages/DoctorPages/Finance/Finance'
import AddDisease from '../Pages/DoctorPages/Case/AddDisease'
import Disease from '../Pages/DoctorPages/Case/Disease'

const doctorroutes = [
  { path: '/doctor-dashboard', name: 'operator Dashboard', element: NewCases },
  { path: '/newcases', name: 'NewCases', element: NewCases },
  { path: '/completedcases', name: 'CompletedCases', element: CompletedCases },
  { path: '/allcases', name: 'AllCases', element: AllCases },
  { path: '/operators', name: 'Operators', element: Operators },
  { path: '/finance', name: 'Finance', element: Finance },
  { path: '/addDisease', name: 'AllCases', element: AddDisease },
  { path: '/Disease', name: 'AllCases', element: Disease },
]

export default doctorroutes
