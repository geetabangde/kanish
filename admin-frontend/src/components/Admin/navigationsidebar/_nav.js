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
  cilHistory,
} from '@coreui/icons'
import { CNavGroup, CNavItem, CNavTitle } from '@coreui/react'
import { cilCalendar } from '@coreui/icons'

const _nav = [
  {
    component: CNavItem,
    name: 'Dashboard',
    to: 'admin-dashboard',
    icon: <CIcon icon={cilSpeedometer} customClassName="nav-icon" />,
  },

  {
    component: CNavTitle,
    name: 'Users',
  },
  {
    component: CNavGroup,
    name: 'Users',
    to: 'Operators',
    icon: <CIcon icon={cilPuzzle} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Operators',
        to: 'Operators',
      },
      {
        component: CNavItem,
        name: 'Doctors',
        to: 'Doctors',
      },
      {
        component: CNavItem,
        name: 'Pharamcy',
        to: 'Pharamcy',
      },
    ],
  },
  {
    component: CNavTitle,
    name: 'AppointMent',
  },
  {
    component: CNavItem,
    name: 'User Appointments',
    to: 'UserAppointment',
 icon: <CIcon icon={cilCalendar} customClassName="nav-icon" />
  },

  {
    component: CNavTitle,
    name: 'Finance',
  },
  {
    component: CNavItem,
    name: 'Finance',
    to: 'Finance',
    icon: <CIcon icon={cilCreditCard} customClassName="nav-icon" />,
  },
  {
    component: CNavItem,
    name: 'Commision',
    to: 'Commision',
    icon: <CIcon icon={cilCreditCard} customClassName="nav-icon" />,
  },
  {
    component: CNavTitle,
    name: 'Inventory',
  },
  {
    component: CNavGroup,
    name: 'Inventory',
    to: 'MedicineList',
    icon: <CIcon icon={cilInstitution} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Medicine List',
        to: 'MedicineList',
      },
      {
        component: CNavItem,
        name: 'Medicine Category',
        to: 'MedicineCategory',
      },
    ],
  },

  {
    component: CNavItem,
    name: 'Invoice',
    to: 'Invoice',
    icon: <CIcon icon={cilTruck} customClassName="nav-icon" />,
  },
  {
    component: CNavItem,
    name: 'History',
    to: 'History',
    icon: <CIcon icon={cilHistory} customClassName="nav-icon" />,
  },

  {
    component: CNavTitle,
    name: 'Reports',
  },

  {
    component: CNavGroup,
    name: 'All Reports',
    to: 'Reports',
    icon: <CIcon icon={cilDescription} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Operators',
        to: 'OperatorReports',
      },
      {
        component: CNavItem,
        name: 'Doctors',
        to: 'DoctorReports',
      },
      {
        component: CNavItem,
        name: 'Pharamcy',
        to: 'PharamcyReports',
      },
    ],
  },
  {
    component: CNavItem,
    name: 'User Activity',
    to: 'UserActivity',
    icon: <CIcon icon={cilGroup} customClassName="nav-icon" />,
  },
]

export default _nav
