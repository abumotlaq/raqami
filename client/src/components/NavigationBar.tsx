import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getErrorMessage } from '../services/api'
import { ErrorState } from './ui/ErrorState'

export function NavigationBar() {
  const { user, status, logout } = useAuth()
  const [logoutError, setLogoutError] = useState<string | null>(null)
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  async function handleLogout() {
    if (isLoggingOut) return
    setLogoutError(null)
    setIsLoggingOut(true)
    try {
      await logout()
    } catch (error: unknown) {
      setLogoutError(getErrorMessage(error))
    } finally {
      setIsLoggingOut(false)
    }
  }

  return (
    <header className="space-y-sm border-b border-border bg-surface p-md">
      <nav aria-label="التنقل الرئيسي" className="flex flex-wrap items-center gap-md">
        <Link className="text-subheading" to="/">
          رَقْمي
        </Link>
        {user ? (
          <>
            <Link to="/cart">السلة</Link>
            <Link to="/orders">الطلبات</Link>
            <Link to="/library">المكتبة</Link>
            {user.role === 'admin' ? (
              <>
                <Link to="/admin/products">إدارة المنتجات</Link>
                <Link to="/admin/orders">إدارة الطلبات</Link>
              </>
            ) : null}
            <button
              className="rounded-control border border-border px-md py-sm"
              type="button"
              disabled={status !== 'ready' || isLoggingOut}
              onClick={() => void handleLogout()}
            >
              {isLoggingOut ? 'جارٍ تسجيل الخروج' : 'تسجيل الخروج'}
            </button>
          </>
        ) : (
          <>
            <Link to="/login">تسجيل الدخول</Link>
            <Link to="/register">إنشاء حساب</Link>
          </>
        )}
      </nav>
      {logoutError ? <ErrorState message={logoutError} /> : null}
    </header>
  )
}
