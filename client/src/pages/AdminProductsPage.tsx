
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

const inputClass =
  'w-full rounded-xl border border-white/10 bg-[#101015] px-4 py-3 text-white placeholder:text-white/35 focus:border-cyan focus:outline-none'

const labelClass = 'grid gap-2 text-sm text-white/80'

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
        setSuccessMessage('Product updated successfully.')
      } else {
        await createAdminProduct(form)
        setSuccessMessage('Product created successfully.')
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
      setSuccessMessage('Product file uploaded successfully.')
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
    return (
      <ErrorState
        message={error ?? 'Unable to load admin products.'}
        onRetry={retry}
      />
    )
  }

  if (!data) {
    return <EmptyState title="Product data is unavailable." />
  }

  return (
    <main className="raqami-shell mx-auto w-full max-w-6xl px-4 py-10 md:px-6">
      <h1 className="text-[32px] font-semibold">Manage products</h1>

      {successMessage ? (
        <p
          className="mt-5 rounded-xl border border-cyan/20 bg-cyan/10 px-4 py-3 text-sm text-cyan"
          role="status"
        >
          {successMessage}
        </p>
      ) : null}

      {operationError ? (
        <div className="mt-5">
          <ErrorState message={operationError} />
        </div>
      ) : null}

      <section className="mt-7 rounded-2xl border border-white/10 bg-[#17171c] p-5 md:p-7">
        <h2 className="text-xl font-semibold">
          {editingId ? 'Edit product' : 'Create product'}
        </h2>

        <p className="mt-2 text-sm text-muted">
          {editingId
            ? 'Update the product information below.'
            : 'Add a new digital product to your marketplace.'}
        </p>

        {formMessage ? (
          <div className="mt-5">
            <ErrorState message={formMessage} />
          </div>
        ) : null}

        <form className="mt-6 grid gap-5 md:grid-cols-2" onSubmit={handleSubmit}>
          <label className={labelClass}>
            Product title
            <input
              className={inputClass}
              name="title"
              required
              value={form.title}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  title: event.target.value,
                }))
              }
            />
            <FieldErrorsList messages={fieldErrors?.title} />
          </label>

          <label className={labelClass}>
            Category
            <input
              className={inputClass}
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

          <label className={labelClass}>
            Price
            <input
              className={inputClass}
              name="price"
              inputMode="decimal"
              required
              value={form.price}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  price: event.target.value,
                }))
              }
            />
            <FieldErrorsList messages={fieldErrors?.price} />
          </label>

          <label className={labelClass}>
            Image URL
            <input
              className={inputClass}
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

          <label className={`${labelClass} md:col-span-2`}>
            Description
            <textarea
              className={`${inputClass} min-h-32 resize-y`}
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

          <label className="flex items-center gap-3 text-sm text-white/80 md:col-span-2">
            <input
              className="h-4 w-4 accent-[#7c3aed]"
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
            Active product
          </label>

          <div className="flex flex-wrap gap-3 md:col-span-2">
            <button
              className="rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
              type="submit"
            >
              {editingId ? 'Save changes' : 'Create product'}
            </button>

            {editingId ? (
              <button
                className="rounded-xl border border-white/10 px-5 py-3 text-sm text-white/80 transition hover:bg-white/5"
                type="button"
                onClick={cancelEditing}
              >
                Cancel
              </button>
            ) : null}
          </div>
        </form>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold">Product inventory</h2>

        {data.data.length === 0 ? (
          <div className="mt-5">
            <EmptyState title="No products available." />
          </div>
        ) : (
          <div className="mt-5 overflow-x-auto rounded-2xl border border-white/10 bg-[#17171c]">
            <table className="w-full min-w-[850px] border-collapse text-left">
              <thead>
                <tr>
                  <th className="border-b border-white/10 p-4">Title</th>
                  <th className="border-b border-white/10 p-4">Category</th>
                  <th className="border-b border-white/10 p-4">Price</th>
                  <th className="border-b border-white/10 p-4">Status</th>
                  <th className="border-b border-white/10 p-4">Product file</th>
                  <th className="border-b border-white/10 p-4">Actions</th>
                </tr>
              </thead>

              <tbody>
                {data.data.map((product) => (
                  <tr key={product.id}>
                    <td className="border-b border-white/5 p-4">
                      {product.title}
                    </td>

                    <td className="border-b border-white/5 p-4 text-muted">
                      {product.category}
                    </td>

                    <td className="border-b border-white/5 p-4">
                      {Number(product.price).toFixed(2)}
                    </td>

                    <td className="border-b border-white/5 p-4">
                      <span
                        className={
                          product.isActive
                            ? 'rounded-full bg-cyan/10 px-3 py-1 text-xs text-cyan'
                            : 'rounded-full bg-white/10 px-3 py-1 text-xs text-muted'
                        }
                      >
                        {product.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>

                    <td className="border-b border-white/5 p-4">
                      {product.hasFile ? 'Uploaded' : 'Not uploaded'}
                    </td>

                    <td className="border-b border-white/5 p-4">
                      <div className="grid gap-3">
                        <button
                          className="rounded-lg border border-white/10 px-3 py-2 text-sm transition hover:bg-white/5"
                          type="button"
                          onClick={() => startEditing(product)}
                        >
                          Edit
                        </button>

                        <label className="grid gap-2 text-sm">
                          Upload file
                          <input
                            aria-label={`Upload file for ${product.title}`}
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
                          <Spinner label="Uploading file..." />
                        ) : null}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="mt-6">
          <Pagination
            meta={data.meta}
            onPageChange={setPage}
            onPerPageChange={(value) => {
              setPerPage(value)
              setPage(1)
            }}
          />
        </div>
      </section>
    </main>
  )
}
