import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useReducer,
  type ReactNode,
} from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  ApiResponseError,
  getCurrentUser,
  getErrorMessage,
  login as loginRequest,
  logout as logoutRequest,
  register as registerRequest,
  setUnauthenticatedHandler,
} from '../services/api'
import type {
  AuthResponse,
  LoginRequestBody,
  RegisterRequestBody,
  User,
} from '../types/api'

type AuthStatus = 'idle' | 'loading' | 'ready' | 'error'

interface AuthState {
  user: User | null
  status: AuthStatus
  initializationError: string | null
}

type AuthAction =
  | { type: 'startup-loading' }
  | { type: 'startup-anonymous' }
  | { type: 'authenticated'; user: User }
  | { type: 'startup-failed'; error: string }
  | { type: 'login-started' }
  | { type: 'anonymous' }

interface AuthContextValue extends AuthState {
  login: (body: LoginRequestBody) => Promise<void>
  register: (body: RegisterRequestBody) => Promise<void>
  logout: () => Promise<void>
  retryInitialization: () => void
}

const initialState: AuthState = {
  user: null,
  status: 'idle',
  initializationError: null,
}

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'startup-loading':
      return { ...state, status: 'loading', initializationError: null }
    case 'startup-anonymous':
    case 'anonymous':
      return { user: null, status: 'ready', initializationError: null }
    case 'authenticated':
      return {
        user: action.user,
        status: 'ready',
        initializationError: null,
      }
    case 'startup-failed':
      return {
        ...state,
        status: 'error',
        initializationError: action.error,
      }
    case 'login-started':
      return { ...state, status: 'loading', initializationError: null }
  }
}

const AuthContext = createContext<AuthContextValue | null>(null)

interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [state, dispatch] = useReducer(authReducer, initialState)
  const [initializationAttempt, setInitializationAttempt] = useReducer(
    (attempt: number) => attempt + 1,
    0,
  )
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(
    () =>
      setUnauthenticatedHandler(() => {
        dispatch({ type: 'anonymous' })
        const from = `${location.pathname}${location.search}${location.hash}`
        navigate('/login', {
          replace: true,
          state: {
            from:
              location.pathname === '/login' || location.pathname === '/register'
                ? '/'
                : from,
          },
        })
      }),
    [location.hash, location.pathname, location.search, navigate],
  )

  useEffect(() => {
    let active = true
    dispatch({ type: 'startup-loading' })
    void getCurrentUser()
      .then((user) => {
        if (active) {
          dispatch({ type: 'authenticated', user })
        }
      })
      .catch((error: unknown) => {
        if (!active) return

        if (
          error instanceof ApiResponseError &&
          error.status === 401 &&
          error.code === 'UNAUTHENTICATED'
        ) {
          dispatch({ type: 'startup-anonymous' })
          return
        }

        dispatch({ type: 'startup-failed', error: getErrorMessage(error) })
      })

    return () => {
      active = false
    }
  }, [initializationAttempt])

  const retryInitialization = useCallback(() => {
    setInitializationAttempt()
  }, [])

  const authenticate = useCallback(
    async (requestAuth: () => Promise<AuthResponse>) => {
      dispatch({ type: 'login-started' })
      try {
        const response = await requestAuth()
        dispatch({
          type: 'authenticated',
          user: response.user,
        })
      } catch (error) {
        dispatch({ type: 'anonymous' })
        throw error
      }
    },
    [],
  )

  const login = useCallback(
    (body: LoginRequestBody) => authenticate(() => loginRequest(body)),
    [authenticate],
  )

  const register = useCallback(
    (body: RegisterRequestBody) => authenticate(() => registerRequest(body)),
    [authenticate],
  )

  const logout = useCallback(async () => {
    try {
      await logoutRequest()
      dispatch({ type: 'anonymous' })
    } catch (error: unknown) {
      if (
        error instanceof ApiResponseError &&
        error.status === 401 &&
        error.code === 'UNAUTHENTICATED'
      ) {
        dispatch({ type: 'anonymous' })
        return
      }
      throw error
    }
  }, [])

  return (
    <AuthContext.Provider
      value={{ ...state, login, register, logout, retryInitialization }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider.')
  }
  return context
}
