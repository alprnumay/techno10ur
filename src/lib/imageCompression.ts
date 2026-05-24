import imageCompression from 'browser-image-compression'

const webpFile = (file: File) => {
  const cleanName = file.name.replace(/\.[^.]+$/, '')
  return `${cleanName || 'product'}-${Date.now()}.webp`
}

export const compressImageBeforeUpload = async (file: File) => {
  if (!file.type.startsWith('image/')) {
    throw new Error('Please select an image file.')
  }

  const compressed = await imageCompression(file, {
    maxWidthOrHeight: 1200,
    maxSizeMB: 0.4,
    initialQuality: 0.78,
    fileType: 'image/webp',
    useWebWorker: true,
    alwaysKeepResolution: false,
  })

  return new File([compressed], webpFile(file), {
    type: 'image/webp',
    lastModified: Date.now(),
  })
}

export const compressProductImage = compressImageBeforeUpload
