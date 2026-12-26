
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
        <main className="raqami-shell box-border flex w-screen min-w-0 flex-1 flex-col items-center justify-center px-4 py-14">
          <div
            className="box-border min-w-0 max-w-full"
            style={{ width: 'min(28rem, calc(100vw - 2rem))' }}
          >
            <ErrorState
              message={initializationError ?? 'Unable to verify your session.'}
              onRetry={retryInitialization}
            />
          </div>
        </main>
      )
    }

    return (
      <main className="raqami-shell box-border flex w-screen min-w-0 flex-1 flex-col items-center justify-center px-4">
        <Spinner label="Checking your session..." />
      </main>
    )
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
    <main className="raqami-shell box-border flex w-screen min-w-0 flex-1 flex-col items-center justify-center px-4 py-14">
      <section
        className="box-border min-w-0 max-w-full rounded-2xl border border-white/10 bg-[#17171c] p-6 shadow-[0_18px_40px_rgba(0,0,0,.32)] md:p-8"
        style={{ width: 'min(28rem, calc(100vw - 2rem))' }}
      >
        <h1 className="text-[32px] font-semibold">
          Sign in
        </h1>

        <p className="mt-2 text-sm text-muted">
          Welcome back to Raqami.
        </p>

        {message ? (
          <div className="mt-5">
            <ErrorState message={message} />
          </div>
        ) : null}

        <form className="mt-7 grid gap-5" onSubmit={handleSubmit}>
          <label className="grid gap-2 text-sm">
            Email address

            <input
              autoComplete="email"
              className="rounded-xl border border-white/10 bg-[#101015] px-4 py-3 text-white"
              name="email"
              type="email"
              required
              value={values.email}
              onChange={(event) =>
                setValues((current) => ({
                  ...current,
                  email: event.target.value,
                }))
              }
            />

            <FieldErrorsList messages={fieldErrors?.email} />
          </label>

          <label className="grid gap-2 text-sm">
            Password

            <input
              autoComplete="current-password"
              className="rounded-xl border border-white/10 bg-[#101015] px-4 py-3 text-white"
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
            className="rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
            type="submit"
          >
            Sign in
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-muted">
          New to Raqami?{' '}
          <Link className="text-cyan hover:underline" to="/register">
            Create an account
          </Link>
        </p>
      </section>
    </main>
  )
}
