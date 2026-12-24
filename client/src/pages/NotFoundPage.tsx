import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <main>
      <h1>الصفحة غير موجودة</h1>
      <p>تعذر العثور على الصفحة المطلوبة.</p>
      <Link to="/">العودة إلى الصفحة الرئيسية</Link>
    </main>
  )
}
