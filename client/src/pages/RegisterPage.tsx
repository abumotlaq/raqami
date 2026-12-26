
import { useState, type FormEvent } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { FieldErrors as FieldErrorsList } from '../components/ui/FieldErrors'
import { ErrorState } from '../components/ui/ErrorState'
import { Spinner } from '../components/ui/Spinner'
import { useAuth } from '../context/AuthContext'
import { ApiResponseError, getErrorMessage } from '../services/api'
import type { FieldErrors, RegisterRequestBody } from '../types/api'

export function RegisterPage() {
  const {
    register,
    status,
    user,
    initializationError,
    retryInitialization,
  } = useAuth()

  const location = useLocation()

  const [values, setValues] = useState<RegisterRequestBody>({
    name: '',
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
    return <Navigate to="/" replace state={location.state} />
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setMessage(null)
    setFieldErrors(null)

    try {
      await register(values)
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
          Create an account
        </h1>

        <p className="mt-2 text-sm text-muted">
          Start building your Raqami library.
        </p>

        {message ? (
          <div className="mt-5">
            <ErrorState message={message} />
          </div>
        ) : null}

        <form className="mt-7 grid gap-5" onSubmit={handleSubmit}>
          <label className="grid gap-2 text-sm">
            Full name

            <input
              autoComplete="name"
              className="w-full min-w-0 rounded-xl border border-white/10 bg-[#101015] px-4 py-3 text-white"
              name="name"
              required
              value={values.name}
              onChange={(event) =>
                setValues((current) => ({
                  ...current,
                  name: event.target.value,
                }))
              }
            />

            <FieldErrorsList messages={fieldErrors?.name} />
          </label>

          <label className="grid gap-2 text-sm">
            Email address

            <input
              autoComplete="email"
              className="w-full min-w-0 rounded-xl border border-white/10 bg-[#101015] px-4 py-3 text-white"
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
              autoComplete="new-password"
              className="w-full min-w-0 rounded-xl border border-white/10 bg-[#101015] px-4 py-3 text-white"
              name="password"
              type="password"
              minLength={8}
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
            className="w-full rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
            type="submit"
          >
            Create account
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-muted">
          Already have an account?{' '}
          <Link className="text-cyan transition hover:underline" to="/login">
            Sign in
          </Link>
        </p>
      </section>
    </main>
  )
}
