import React from 'react'
import CIcon from '@coreui/icons-react'
import {
  cilBell,
  cilCalculator,
  cilChartPie,
  cilCursor,
  cilDescription,
  cilDrop,
  cilNotes,
  cilPencil,
  cilPuzzle,
  cilSpeedometer,
  cilStar,
  cilGroup,
  cilInstitution,
  cilTruck,
  cilCreditCard,
} from '@coreui/icons'
import { CNavGroup, CNavItem, CNavTitle } from '@coreui/react'

const _nav = [
  {
    component: CNavItem,
    name: 'Dashboard',
    to: 'pharma-dashboard',
    icon: <CIcon icon={cilSpeedometer} customClassName="nav-icon" />,
  },

//   {
//     component: CNavTitle,
//     name: 'Cases',
//   },
//   {
//     component: CNavGroup,
//     name: 'Cases',
//     to: 'newcases',
//     icon: <CIcon icon={cilPuzzle} customClassName="nav-icon" />,
//     items: [
//       {
//         component: CNavItem,
//         name: 'New Cases',
//         to: 'newcases',
//       },
//       {
//         component: CNavItem,
//         name: 'Completed',
//         to: 'completedcases',
//       },
//       {
//         component: CNavItem,
//         name: 'All Cases',
//         to: 'allcases',
//       },
//     ],
//   },
//   {
//     component: CNavTitle,
//     name: 'Finance',
//   },
  {
    component: CNavItem,
    name: 'Patient',
    to: 'patient',
    icon: <CIcon icon={cilTruck} customClassName="nav-icon" />,
  },
//   {
//     component: CNavItem,
//     name: 'Finance',
//     to: 'finance',
//     icon: <CIcon icon={cilCreditCard} customClassName="nav-icon" />,
//   },
//   {
//     component: CNavTitle,
//     name: 'Inventory',
//   },
//   {
//     component: CNavGroup,
//     name: 'Inventory',
//     to: 'MedicineList',
//     icon: <CIcon icon={cilInstitution} customClassName="nav-icon" />,
//     items: [
//       {
//         component: CNavItem,
//         name: 'Medicine List',
//         to: 'MedicineList',
//       },
//       {
//         component: CNavItem,
//         name: 'Medicine Category',
//         to: 'MedicineCategory',
//       },
//     ],
//   },

//   {
//     component: CNavItem,
//     name: 'Orders',
//     to: 'Orders',
//     icon: <CIcon icon={cilTruck} customClassName="nav-icon" />,
//   },
//   {
//     component: CNavItem,
//     name: 'Reports',
//     to: 'Reports',
//     icon: <CIcon icon={cilDescription} customClassName="nav-icon" />,
//   },
//   {
//     component: CNavItem,
//     name: 'User Activity',
//     to: 'UserActivity',
//     icon: <CIcon icon={cilGroup} customClassName="nav-icon" />,
//   },
]

export default _nav
