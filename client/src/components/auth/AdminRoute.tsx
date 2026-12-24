import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { Spinner } from '../ui/Spinner'
import { ErrorState } from '../ui/ErrorState'
import { useAuth } from '../../context/AuthContext'

export function AdminRoute() {
  const { status, user, initializationError, retryInitialization } = useAuth()
  const location = useLocation()

  if (status !== 'ready') {
    if (status === 'error') {
      return (
        <ErrorState
          message={initializationError ?? 'تعذر التحقق من جلستك.'}
          onRetry={retryInitialization}
        />
      )
    }
    return <Spinner />
  }
  if (!user) {
    const requestedPath = `${location.pathname}${location.search}${location.hash}`
    return (
      <Navigate
        to="/login"
        state={{ from: requestedPath }}
        replace
      />
    )
  }
  if (user?.role !== 'admin') {
    return <p role="alert">تم رفض الوصول</p>
  }

  return <Outlet />
}
