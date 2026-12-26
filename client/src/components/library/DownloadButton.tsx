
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
      setError('Please allow pop-ups to open the download in a new tab.')
      setIsLoading(false)
      return
    }

    downloadTab.opener = null

    try {
      const link = await getDownloadLink(productId)
      downloadTab.location.href = link.url
    } catch (requestError: unknown) {
      downloadTab.close()

      let message = 'Unable to prepare the download.'

      if (requestError instanceof ApiResponseError) {
        if (requestError.code === 'PRODUCT_NOT_PURCHASED') {
          message = 'You cannot download this product because it has not been purchased.'
        } else if (requestError.code === 'FILE_NOT_AVAILABLE') {
          message = 'The file is currently unavailable.'
        } else if (requestError.code === 'DOWNLOAD_LINK_INVALID') {
          message = 'The download link has expired. Please request a new link.'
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
      <button
        className="w-full rounded-xl bg-brand px-4 py-3 text-sm font-semibold"
        type="button"
        disabled={isLoading}
        onClick={handleDownload}
      >
        {isLoading ? 'Preparing download' : 'Download'}
      </button>

      {error ? <ErrorState message={error} onRetry={handleDownload} /> : null}
    </div>
  )
}
