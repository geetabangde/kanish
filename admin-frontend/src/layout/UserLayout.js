// UserLayout.js
import React from 'react'
import { AppOperatorContent, OperatorSidebar, AppFooter, OperatorHeader } from '../components/index'
import operatorroutes from '../Routes/operatorroutes'
const UserLayout = () => {
  return (
    <div>
      <OperatorSidebar />
      <div className="wrapper d-flex flex-column min-vh-100">
        <OperatorHeader />
        <div className="body flex-grow-1">
          <AppOperatorContent routes={operatorroutes} />
        </div>
        <AppFooter />
      </div>
    </div>
  )
}

export default UserLayout
