import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { Spinner } from '../ui/Spinner'
import { ErrorState } from '../ui/ErrorState'
import { useAuth } from '../../context/AuthContext'

export function ProtectedRoute() {
  const { status, user, initializationError, retryInitialization } = useAuth()
  const location = useLocation()
  const requestedPath = `${location.pathname}${location.search}${location.hash}`

  if (status !== 'ready') {
    if (status === 'error') {
      return (
        <ErrorState
          message={initializationError ?? 'Unable to verify your session.'}
          onRetry={retryInitialization}
        />
      )
    }
    return <Spinner />
  }

  if (!user) {
    return (
      <Navigate
        to="/login"
        state={{ from: requestedPath }}
        replace
      />
    )
  }

  return <Outlet />
}
