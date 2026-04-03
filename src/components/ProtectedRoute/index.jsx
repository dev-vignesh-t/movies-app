// Write your code here
import Cookies from 'js-cookie'
import {Navigate, Outlet} from 'react-router'

import './index.css'

const ProtectedRoute = () => {
  const token = Cookies.get('jwt_token')
  if (!token) {
    return <Navigate to="/login" replace />
  }
  return <Outlet />
}

export default ProtectedRoute