import type { OptimizedImageResult, PreparedGuestUpload } from './types'

const DEFAULT_MAX_WIDTH = 1600
const DEFAULT_TARGET_BYTES = 1_500_000

function readImage(file: File): Promise<HTMLImageElement> {
  const objectUrl = URL.createObjectURL(file)
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = () => reject(new Error('Unable to read selected image.'))
    image.src = objectUrl
  })
}

function hashBuffer(buffer: ArrayBuffer) {
  return crypto.subtle.digest('SHA-256', buffer).then((digest) => {
    const bytes = Array.from(new Uint8Array(digest))
    return `sha256-${bytes.map((value) => value.toString(16).padStart(2, '0')).join('')}`
  })
}

function canvasToBlob(canvas: HTMLCanvasElement, mimeType: string, quality: number) {
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error('Unable to compress image.'))
        return
      }
      resolve(blob)
    }, mimeType, quality)
  })
}

export async function optimizeImageForUpload(file: File, maxWidth = DEFAULT_MAX_WIDTH, targetBytes = DEFAULT_TARGET_BYTES): Promise<OptimizedImageResult> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Unsupported file type. Please choose an image.')
  }

  const image = await readImage(file)
  const scale = Math.min(1, maxWidth / image.width)
  const width = Math.max(1, Math.round(image.width * scale))
  const height = Math.max(1, Math.round(image.height * scale))

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height

  const context = canvas.getContext('2d')
  if (!context) {
    throw new Error('Image processing is unavailable on this device.')
  }

  context.drawImage(image, 0, 0, width, height)

  const preferredMimeType = file.type === 'image/png' ? 'image/png' : 'image/jpeg'
  let quality = preferredMimeType === 'image/png' ? 0.92 : 0.84
  let blob = await canvasToBlob(canvas, preferredMimeType, quality)

  while (blob.size > targetBytes && quality > 0.55 && preferredMimeType === 'image/jpeg') {
    quality -= 0.08
    blob = await canvasToBlob(canvas, preferredMimeType, quality)
  }

  const optimizedFile = new File([blob], file.name.replace(/\.[^.]+$/, preferredMimeType === 'image/png' ? '.png' : '.jpg'), {
    type: preferredMimeType,
    lastModified: Date.now(),
  })

  return {
    file: optimizedFile,
    width,
    height,
    previewUrl: URL.createObjectURL(optimizedFile),
  }
}

export async function prepareGuestUpload(file: File): Promise<PreparedGuestUpload> {
  const optimized = await optimizeImageForUpload(file)
  const imageHash = await hashBuffer(await optimized.file.arrayBuffer())

  return {
    file: optimized.file,
    previewUrl: optimized.previewUrl,
    width: optimized.width,
    height: optimized.height,
    mimeType: optimized.file.type,
    fileSizeBytes: optimized.file.size,
    imageHash,
  }
}
