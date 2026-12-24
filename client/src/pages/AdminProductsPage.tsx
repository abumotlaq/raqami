import { useCallback, useState, type FormEvent } from 'react'
import { EmptyState } from '../components/ui/EmptyState'
import { ErrorState } from '../components/ui/ErrorState'
import { FieldErrors as FieldErrorsList } from '../components/ui/FieldErrors'
import { Pagination } from '../components/ui/Pagination'
import { Spinner } from '../components/ui/Spinner'
import { useApiResource } from '../hooks/useApiResource'
import {
  ApiResponseError,
  createAdminProduct,
  getAdminProducts,
  getErrorMessage,
  updateAdminProduct,
  uploadAdminProductFile,
} from '../services/api'
import type {
  AdminProduct,
  AdminProductCreateRequestBody,
  FieldErrors,
} from '../types/api'

interface ProductFormValues extends AdminProductCreateRequestBody {
  isActive: boolean
}

function emptyForm(): ProductFormValues {
  return {
    title: '',
    category: '',
    price: '',
    description: '',
    imageUrl: '',
    isActive: true,
  }
}

export function AdminProductsPage() {
  const [page, setPage] = useState(1)
  const [perPage, setPerPage] = useState(12)
  const [form, setForm] = useState<ProductFormValues>(emptyForm)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formMessage, setFormMessage] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<FieldErrors | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)
  const [busyProductId, setBusyProductId] = useState<string | null>(null)
  const [operationError, setOperationError] = useState<string | null>(null)
  const loadProducts = useCallback(
    () => getAdminProducts({ page, per_page: perPage }),
    [page, perPage],
  )
  const { data, status, error, retry } = useApiResource(loadProducts)

  function startEditing(product: AdminProduct) {
    setEditingId(product.id)
    setForm({
      title: product.title,
      category: product.category,
      price: product.price,
      description: product.description,
      imageUrl: product.imageUrl,
      isActive: product.isActive,
    })
    setFormMessage(null)
    setFieldErrors(null)
    setSuccessMessage(null)
  }

  function cancelEditing() {
    setEditingId(null)
    setForm(emptyForm())
    setFormMessage(null)
    setFieldErrors(null)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormMessage(null)
    setFieldErrors(null)
    setOperationError(null)
    setSuccessMessage(null)

    try {
      if (editingId) {
        await updateAdminProduct(editingId, form)
        setSuccessMessage('تم تحديث المنتج.')
      } else {
        await createAdminProduct(form)
        setSuccessMessage('تم إنشاء المنتج.')
      }
      cancelEditing()
      retry()
    } catch (requestError: unknown) {
      setFormMessage(getErrorMessage(requestError))
      if (requestError instanceof ApiResponseError) {
        setFieldErrors(requestError.errors)
      }
    }
  }

  async function handleUpload(productId: string, file: File | undefined) {
    if (!file) return
    setOperationError(null)
    setSuccessMessage(null)
    setBusyProductId(productId)
    try {
      await uploadAdminProductFile(productId, file)
      setSuccessMessage('تم رفع ملف المنتج.')
      retry()
    } catch (requestError: unknown) {
      setOperationError(getErrorMessage(requestError))
    } finally {
      setBusyProductId(null)
    }
  }

  if (status === 'loading') {
    return <Spinner />
  }
  if (status === 'error') {
    return <ErrorState message={error ?? 'تعذر تحميل منتجات الإدارة.'} onRetry={retry} />
  }
  if (!data) {
    return <EmptyState title="بيانات المنتج غير متاحة." />
  }

  return (
    <main className="space-y-md p-md">
      <h1 className="text-heading">إدارة المنتجات</h1>
      {successMessage ? <p role="status">{successMessage}</p> : null}
      {operationError ? <ErrorState message={operationError} /> : null}

      <section className="space-y-md rounded-card border border-border bg-surface p-md">
        <h2 className="text-subheading">
          {editingId ? 'تعديل المنتج' : 'إنشاء منتج'}
        </h2>
        {formMessage ? <ErrorState message={formMessage} /> : null}
        <form className="grid gap-md" onSubmit={handleSubmit}>
          <label className="grid gap-xs">
            العنوان
            <input
              className="rounded-control border border-border bg-surface px-md py-sm"
              name="title"
              required
              value={form.title}
              onChange={(event) =>
                setForm((current) => ({ ...current, title: event.target.value }))
              }
            />
            <FieldErrorsList messages={fieldErrors?.title} />
          </label>
          <label className="grid gap-xs">
            التصنيف
            <input
              className="rounded-control border border-border bg-surface px-md py-sm"
              name="category"
              required
              value={form.category}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  category: event.target.value,
                }))
              }
            />
            <FieldErrorsList messages={fieldErrors?.category} />
          </label>
          <label className="grid gap-xs">
            السعر
            <input
              className="rounded-control border border-border bg-surface px-md py-sm"
              name="price"
              inputMode="decimal"
              required
              value={form.price}
              onChange={(event) =>
                setForm((current) => ({ ...current, price: event.target.value }))
              }
            />
            <FieldErrorsList messages={fieldErrors?.price} />
          </label>
          <label className="grid gap-xs">
            الوصف
            <textarea
              className="rounded-control border border-border bg-surface px-md py-sm"
              name="description"
              required
              value={form.description}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  description: event.target.value,
                }))
              }
            />
            <FieldErrorsList messages={fieldErrors?.description} />
          </label>
          <label className="grid gap-xs">
            رابط الصورة
            <input
              className="rounded-control border border-border bg-surface px-md py-sm"
              name="imageUrl"
              type="url"
              required
              value={form.imageUrl}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  imageUrl: event.target.value,
                }))
              }
            />
            <FieldErrorsList messages={fieldErrors?.imageUrl} />
          </label>
          <label className="flex items-center gap-sm">
            <input
              name="isActive"
              type="checkbox"
              checked={form.isActive}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  isActive: event.target.checked,
                }))
              }
            />
            نشط
          </label>
          <div className="flex flex-wrap gap-sm">
            <button
              className="rounded-control bg-primary px-md py-sm text-primary-foreground"
              type="submit"
            >
              {editingId ? 'حفظ التغييرات' : 'إنشاء منتج'}
            </button>
            {editingId ? (
              <button
                className="rounded-control border border-border px-md py-sm"
                type="button"
                onClick={cancelEditing}
              >
                إلغاء
              </button>
            ) : null}
          </div>
        </form>
      </section>

      {data.data.length === 0 ? (
        <EmptyState title="لا توجد منتجات متاحة." />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-right">
            <thead>
              <tr>
                <th className="border-b border-border p-sm">العنوان</th>
                <th className="border-b border-border p-sm">التصنيف</th>
                <th className="border-b border-border p-sm">السعر</th>
                <th className="border-b border-border p-sm">نشط</th>
                <th className="border-b border-border p-sm">تم رفع الملف</th>
                <th className="border-b border-border p-sm">الإجراءات</th>
              </tr>
            </thead>
            <tbody>
              {data.data.map((product) => (
                <tr key={product.id}>
                  <td className="border-b border-border p-sm">{product.title}</td>
                  <td className="border-b border-border p-sm">{product.category}</td>
                  <td className="border-b border-border p-sm">
                    {Number(product.price).toFixed(2)}
                  </td>
                  <td className="border-b border-border p-sm">
                    {product.isActive ? 'نعم' : 'لا'}
                  </td>
                  <td className="border-b border-border p-sm">
                    {product.hasFile ? 'نعم' : 'لا'}
                  </td>
                  <td className="border-b border-border p-sm">
                    <div className="grid gap-sm">
                      <button
                        className="rounded-control border border-border px-md py-sm"
                        type="button"
                        onClick={() => startEditing(product)}
                      >
                        تعديل
                      </button>
                      <label className="grid gap-xs">
                        رفع ملف
                        <input
                          aria-label={`رفع ملف لـ ${product.title}`}
                          type="file"
                          disabled={busyProductId === product.id}
                          onChange={(event) => {
                            const file = event.target.files?.[0]
                            void handleUpload(product.id, file)
                            event.currentTarget.value = ''
                          }}
                        />
                      </label>
                      {busyProductId === product.id ? (
                        <Spinner label="جارٍ رفع الملف" />
                      ) : null}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Pagination
        meta={data.meta}
        onPageChange={setPage}
        onPerPageChange={(value) => {
          setPerPage(value)
          setPage(1)
        }}
      />
    </main>
  )
}
