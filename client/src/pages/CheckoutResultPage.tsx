import { Link, useNavigate, useParams } from 'react-router-dom'
import { EmptyState } from '../components/ui/EmptyState'
import { ErrorState } from '../components/ui/ErrorState'
import { Spinner } from '../components/ui/Spinner'
import { useOrderResult } from '../hooks/useOrderResult'

export function CheckoutResultPage() {
  const { orderId = '' } = useParams()
  const navigate = useNavigate()
  const { data, status, error, isPolling, retry } = useOrderResult(
    orderId,
  )

  if (status === 'loading') {
    return (
      <main>
        <h1>جارٍ معالجة الطلب</h1>
        <Spinner />
      </main>
    )
  }
  if (status === 'error') {
    return (
      <ErrorState
        message={error ?? 'تعذر تحميل هذا الطلب.'}
        onRetry={retry}
      />
    )
  }
  if (!data) {
    return (
      <EmptyState
        title="هذا الطلب غير متاح."
        actionLabel="عرض الطلبات"
        onAction={() => navigate('/orders')}
      />
    )
  }
  if (data.status === 'pending') {
    return (
      <main className="space-y-md p-md">
        <h1 className="text-heading">الطلب قيد الانتظار</h1>
        <p>بانتظار تحديث حالة الطلب.</p>
        {isPolling ? <Spinner label="جارٍ التحقق من حالة الطلب" /> : null}
        <p>الطلب: {data.id}</p>
        <p>الحالة: قيد الانتظار</p>
        <p>الإجمالي: {Number(data.total).toFixed(2)}</p>
        <Link to="/library">الانتقال إلى المكتبة</Link>
      </main>
    )
  }

  return (
    <main className="space-y-md p-md">
      <h1 className="text-heading">
        {data.status === 'paid' ? 'تمت عملية الطلب بنجاح' : 'فشلت عملية الطلب'}
      </h1>
      <p>الطلب: {data.id}</p>
      <p>الحالة: {data.status === 'paid' ? 'مدفوع' : 'فشل'}</p>
      <p>الإجمالي: {Number(data.total).toFixed(2)}</p>
      <time dateTime={data.createdAt}>{data.createdAt}</time>
      <Link to="/library">الانتقال إلى المكتبة</Link>
    </main>
  )
}
