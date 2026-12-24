import { useState, type FormEvent } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { FieldErrors as FieldErrorsList } from '../components/ui/FieldErrors'
import { ErrorState } from '../components/ui/ErrorState'
import { Spinner } from '../components/ui/Spinner'
import { useAuth } from '../context/AuthContext'
import { ApiResponseError, getErrorMessage } from '../services/api'
import type { FieldErrors, LoginRequestBody } from '../types/api'

function getReturnPath(state: unknown): string {
  if (typeof state !== 'object' || state === null || !('from' in state)) {
    return '/'
  }
  const from = state.from
  return typeof from === 'string' && from.startsWith('/') && !from.startsWith('//')
    ? from
    : '/'
}

export function LoginPage() {
  const {
    login,
    status,
    user,
    initializationError,
    retryInitialization,
  } = useAuth()
  const location = useLocation()
  const [values, setValues] = useState<LoginRequestBody>({
    email: '',
    password: '',
  })
  const [message, setMessage] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<FieldErrors | null>(null)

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
  if (user) {
    return <Navigate to={getReturnPath(location.state)} replace />
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setMessage(null)
    setFieldErrors(null)
    try {
      await login(values)
    } catch (requestError: unknown) {
      setMessage(getErrorMessage(requestError))
      if (requestError instanceof ApiResponseError) {
        setFieldErrors(requestError.errors)
      }
    }
  }

  return (
    <main className="space-y-md p-md">
      <h1 className="text-heading">تسجيل الدخول</h1>
      {message ? <ErrorState message={message} /> : null}
      <form className="grid gap-md" onSubmit={handleSubmit}>
        <label className="grid gap-xs">
          البريد الإلكتروني
          <input
            autoComplete="email"
            className="rounded-control border border-border bg-surface px-md py-sm"
            name="email"
            type="email"
            required
            value={values.email}
            onChange={(event) =>
              setValues((current) => ({ ...current, email: event.target.value }))
            }
          />
          <FieldErrorsList messages={fieldErrors?.email} />
        </label>
        <label className="grid gap-xs">
          كلمة المرور
          <input
            autoComplete="current-password"
            className="rounded-control border border-border bg-surface px-md py-sm"
            name="password"
            type="password"
            required
            value={values.password}
            onChange={(event) =>
              setValues((current) => ({
                ...current,
                password: event.target.value,
              }))
            }
          />
          <FieldErrorsList messages={fieldErrors?.password} />
        </label>
        <button
          className="rounded-control bg-primary px-md py-sm text-primary-foreground"
          type="submit"
        >
          تسجيل الدخول
        </button>
      </form>
      <p>
        <Link to="/register">إنشاء حساب</Link>
      </p>
    </main>
  )
}
