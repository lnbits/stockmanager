const {readFileSync} = require('node:fs')
const {join} = require('node:path')
const {test} = require('node:test')
const assert = require('node:assert/strict')
const vm = require('node:vm')

function gallery(request) {
  const context = {bridge: {request}, fileToBase64: async blob => blob.content}
  vm.runInNewContext(readFileSync(join(__dirname, 'assets.js'), 'utf8'), context)
  return context
}

const id = 'ab'.repeat(16)
test('saved IDs survive save retries and uploads require explicit publication', async () => {
  const calls = []
  const {savePhoto} = gallery(async message => {
    calls.push(message)
    return {id}
  })
  const photo = {file: {name: 'coffee.jpg'}}
  assert.equal(await savePhoto(photo, false), id)
  assert.equal(await savePhoto(photo, false), id)
  assert.equal(calls.length, 1)
  assert.equal(calls[0].action, 'assets.upload')
  assert.equal(calls[0].isPublic, false)
  await savePhoto({file: {}}, true)
  assert.equal(calls[1].isPublic, true)
})

test('asset thumbnails fall back to originals only when no thumbnail exists', async () => {
  const calls = []
  const {imagePreview} = gallery(async message => {
    calls.push(message.action)
    assert.equal(message.assetId, id)
    return message.action === 'assets.get_thumbnail'
      ? {size: 0}
      : {size: 10, type: 'image/png', content: 'image-data'}
  })
  assert.equal(await imagePreview(id), 'image-data')
  assert.deepEqual(calls, ['assets.get_thumbnail', 'assets.get_data'])
})

test('inaccessible IDs and URLs remain hidden, inline images still display', async () => {
  let count = 0
  const {imagePreview, savePhoto} = gallery(async () => {
    count++
    throw new Error('Forbidden')
  })
  assert.equal(await imagePreview(id), null)
  assert.equal(await imagePreview('https://example.org/a.png'), null)
  const inline = 'data:image/png;base64,QQ=='
  assert.equal(await imagePreview(inline), inline)
  assert.equal(await savePhoto({assetId: id, preview: null}), id)
  assert.equal(count, 1)
})
