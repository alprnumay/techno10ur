const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET

export const hasCloudinary = Boolean(cloudName && uploadPreset)
export const cloudinarySetupMessage =
  'Cloudinary setup is missing. Please add VITE_CLOUDINARY_CLOUD_NAME and VITE_CLOUDINARY_UPLOAD_PRESET to .env.'

export const cloudinaryImage = (
  imageUrl: string,
  options: { width?: number; height?: number; crop?: 'fill' | 'limit' } = {},
) => {
  if (!imageUrl || !imageUrl.includes('/upload/')) return imageUrl

  const width = options.width ?? 500
  const height = options.height ?? width
  const crop = options.crop ?? 'fill'
  const transform = `f_auto,q_auto,c_${crop},w_${width},h_${height}`

  return imageUrl.replace('/upload/', `/upload/${transform}/`)
}

export const getCloudinaryProductCardUrl = (imageUrl: string) =>
  cloudinaryImage(imageUrl, { width: 500, height: 500, crop: 'fill' })

export const getCloudinaryLargeImageUrl = (imageUrl: string) =>
  cloudinaryImage(imageUrl, { width: 1000, height: 1000, crop: 'limit' })

export const uploadToCloudinary = async (file: File) => {
  if (!hasCloudinary) {
    throw new Error(cloudinarySetupMessage)
  }

  const formData = new FormData()
  formData.append('file', file)
  formData.append('upload_preset', uploadPreset)
  formData.append('folder', 'techno10ur/products')

  const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
    method: 'POST',
    body: formData,
  })

  if (!response.ok) {
    throw new Error('Cloudinary upload failed.')
  }

  const data = (await response.json()) as { secure_url: string; public_id: string }
  return { imageUrl: data.secure_url, imagePublicId: data.public_id }
}
