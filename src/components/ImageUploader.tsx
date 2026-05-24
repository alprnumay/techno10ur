import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { getCloudinaryLargeImageUrl, hasCloudinary, uploadToCloudinary } from '../lib/cloudinary'
import { compressImageBeforeUpload } from '../lib/imageCompression'

const formatFileSize = (size: number) => {
  if (size < 1024 * 1024) return `${Math.round(size / 1024)} KB`
  return `${(size / 1024 / 1024).toFixed(1)} MB`
}

export function ImageUploader({
  imageUrl,
  onUploaded,
  onManualUrl,
}: {
  imageUrl: string
  onUploaded: (image: { imageUrl: string; imagePublicId: string }) => void
  onManualUrl: (imageUrl: string) => void
}) {
  const { t } = useLanguage()
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')
  const [fileInfo, setFileInfo] = useState<{ original: string; optimized: string } | null>(null)

  const handleFile = async (file: File | undefined) => {
    if (!file) return

    setError('')
    if (!hasCloudinary) {
      setError(t.admin.cloudinaryMissing)
      return
    }
    setStatus('Compressing image before upload...')
    try {
      const optimized = await compressImageBeforeUpload(file)
      setFileInfo({
        original: formatFileSize(file.size),
        optimized: formatFileSize(optimized.size),
      })
      setStatus(`Uploading optimized WebP (${formatFileSize(optimized.size)})...`)
      const uploaded = await uploadToCloudinary(optimized)
      onUploaded(uploaded)
      setStatus('Image optimized and uploaded successfully.')
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : 'Image upload failed.')
      setStatus('')
    }
  }

  return (
    <div className="space-y-4">
      {!hasCloudinary ? (
        <div className="rounded-2xl border border-amber-300/20 bg-amber-300/10 p-3 text-sm leading-6 text-amber-100">
          {t.admin.cloudinaryMissing}
        </div>
      ) : null}
      {hasCloudinary || imageUrl ? (
        <div className="rounded-[1.15rem] border border-white/10 bg-slate-950/50 p-3">
          <div className="aspect-[4/3] overflow-hidden rounded-[0.95rem] bg-slate-900">
          {imageUrl ? (
          <img
            src={getCloudinaryLargeImageUrl(imageUrl)}
            alt="Product preview"
            width="500"
            height="500"
            loading="lazy"
            className="h-full w-full object-cover"
          />
          ) : (
            <div className="grid h-full place-items-center p-6 text-center text-sm text-slate-400">
              {t.admin.productImage}
            </div>
          )}
          </div>
        </div>
      ) : null}
      <label className="block">
        <span className="mb-2 block text-sm font-bold text-slate-300">{t.admin.uploadPhoto}</span>
        <input
          type="file"
          accept="image/*"
          disabled={!hasCloudinary}
          onChange={(event) => void handleFile(event.target.files?.[0])}
          className="field"
        />
      </label>
      <label className="block">
        <span className="mb-2 block text-sm font-bold text-slate-300">Manuel görsel URL</span>
        <input
          type="url"
          value={imageUrl}
          onChange={(event) => onManualUrl(event.target.value)}
          placeholder="https://..."
          className="field"
        />
      </label>
      <p className="rounded-2xl bg-cyan-300/10 p-3 text-sm leading-6 text-cyan-100">
        Large photos are automatically compressed before upload.
      </p>
      {fileInfo ? (
        <div className="grid grid-cols-2 gap-2 text-sm">
          <p className="rounded-2xl bg-slate-950/60 p-3 text-slate-300">
            Original: <span className="font-black text-white">{fileInfo.original}</span>
          </p>
          <p className="rounded-2xl bg-cyan-300/10 p-3 text-cyan-100">
            {t.admin.optimizedWebp}: <span className="font-black">{fileInfo.optimized}</span>
          </p>
        </div>
      ) : null}
      {status ? <p className="text-sm font-semibold text-cyan-200">{status}</p> : null}
      {error ? <p className="text-sm font-semibold text-rose-300">{error}</p> : null}
    </div>
  )
}
