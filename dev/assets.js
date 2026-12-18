// A thumbnail is display-only. Always retain the original value for saving.
async function imagePreview(value) {
  if (typeof value !== 'string') return null
  if (/^data:image\/(png|jpeg|webp);base64,/.test(value)) return value
  if (!/^[0-9a-f]{32}$/.test(value)) return null
  try {
    let blob = await bridge.request({action: 'assets.get_thumbnail', assetId: value})
    if (!blob.size) {
      blob = await bridge.request({action: 'assets.get_data', assetId: value})
    }
    if (!blob.size || !['image/png', 'image/jpeg', 'image/webp'].includes(blob.type)) return null
    return await fileToBase64(blob)
  } catch {
    // Removed images and private assets outside this account stay hidden.
    return null
  }
}

function galleryPhoto(assetId) {
  const photo = Vue.reactive({assetId, preview: null, file: null, isNew: false})
  imagePreview(assetId).then(src => { photo.preview = src })
  return photo
}

async function savePhoto(photo, isPublic) {
  if (photo.assetId) return photo.assetId
  if (!photo.file) return photo.preview
  const result = await bridge.request({action: 'assets.upload', file: photo.file, isPublic})
  if (!/^[0-9a-f]{32}$/.test(result?.id)) throw new Error('Invalid asset ID')
  // An item save can fail independently of its upload. Reuse it on retry.
  photo.assetId = result.id
  photo.file = null
  return result.id
}
