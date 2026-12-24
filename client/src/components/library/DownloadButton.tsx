import { useState } from 'react'
import { ErrorState } from '../ui/ErrorState'
import { ApiResponseError, getDownloadLink } from '../../services/api'

interface DownloadButtonProps {
  productId: string
}

export function DownloadButton({ productId }: DownloadButtonProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleDownload() {
    setError(null)
    setIsLoading(true)
    const downloadTab = window.open('', '_blank')

    if (!downloadTab) {
      setError('اسمح بالنوافذ المنبثقة لفتح التنزيل في علامة تبويب جديدة.')
      setIsLoading(false)
      return
    }

    downloadTab.opener = null
    try {
      const link = await getDownloadLink(productId)
      downloadTab.location.href = link.url
    } catch (requestError: unknown) {
      downloadTab.close()
      let message = 'تعذر تحميل ملف التنزيل.'
      if (requestError instanceof ApiResponseError) {
        if (requestError.code === 'PRODUCT_NOT_PURCHASED') {
          message = 'لا يمكنك تنزيل هذا المنتج لعدم شرائه.'
        } else if (requestError.code === 'FILE_NOT_AVAILABLE') {
          message = 'الملف غير متاح حاليًا.'
        } else if (requestError.code === 'DOWNLOAD_LINK_INVALID') {
          message = 'انتهت صلاحية رابط التنزيل. يرجى طلب رابط جديد.'
        } else {
          message = requestError.message
        }
      }
      setError(message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div>
      <button type="button" disabled={isLoading} onClick={handleDownload}>
        {isLoading ? 'جارٍ تجهيز التنزيل' : 'تنزيل'}
      </button>
      {error ? <ErrorState message={error} onRetry={handleDownload} /> : null}
    </div>
  )
}
