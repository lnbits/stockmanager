import assert from 'node:assert/strict'
import {randomUUID} from 'node:crypto'
import {createRequire} from 'node:module'
const {BASE_URL: base, ADMIN_TOKEN: owner, LNBITS_CORE_PATH: core} = process.env
assert.ok(base.startsWith('http://127.0.0.1:'))
async function http(path, method = 'GET', body, token = owner, key = null) {
  const res = await fetch(base + path, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? {Authorization: 'Bearer ' + token} : {}),
      ...(key ? {'X-Api-Key': key} : {})
    },
    body: JSON.stringify(body)
  })
  assert.ok(res.ok, method + ' ' + path + ' ' + res.status)
  return res.json()
}
const endpoint = '/api/v1/ext/stockmanager'
const {chromium}=createRequire(core+'/package.json')('playwright')
const call=(path,method,body,token)=>http(endpoint+path,method,body,token)
async function denied(path, method, body, token){
 const result=await fetch(base+endpoint+path,{method,headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:JSON.stringify(body)})
 assert.ok([400,401,403,404].includes(result.status),'Expected rejection')
}
const password=randomUUID()
await http('/users/api/v1/user','POST',{username:'shopper',password,password_repeat:password})
const {access_token:visitor}=await http('/api/v1/auth','POST',{username:'shopper',password},null)
await http('/api/v1/extension/stockmanager/enable','PUT',undefined,visitor)
const details={name:'Market',currency:'sat',default_tax_rate:0,global_discount_percentage:0,is_tax_inclusive:true,tags:'coffee,tea'}
const inv=await call('/inventories','POST',details)
const input={inventory_id:inv.id,price:200,name:'Espresso',quantity_in_stock:20,tags:'coffee',unit_cost:50,internal_note:'Test only',is_active:true,is_approved:true}
const item=await call('/items','POST',input)
const manager=await call('/managers/'+inv.id,'POST',{inventory_id:inv.id,name:'Barista',tags:'coffee'})
const managerPath='/access/'+manager.id+'/'+manager.key
assert.equal((await call('/inventories','GET',undefined,visitor)).length,0)
await denied('/items','POST',input,visitor)
for(const who of [null,visitor])await denied('/items/'+inv.id+'/export','GET',undefined,who)
await denied('/items/'+item.id,'DELETE',undefined,visitor)
await denied('/access/'+manager.id+'/incorrect','GET',undefined,null)
const publicItems=await call('/public/'+inv.id+'/items','GET',undefined,null)
assert.equal(publicItems.total,1)
assert.ok(!('unit_cost' in publicItems.data[0])&&!('internal_note' in publicItems.data[0]))
assert.equal((await call(managerPath+'/items','GET',undefined,null)).length,1)
await denied(managerPath+'/item','POST',{...input,tags:'tea'},null)
const original=Boolean(process.env.PYTHON_SOURCE)
let legacyManager
if(original){
 const originalInventory=await http('/inventory/api/v1','POST',details)
 await http('/inventory/api/v1/items','POST',{...input,inventory_id:originalInventory.id})
 legacyManager=await http('/inventory/api/v1/managers/'+originalInventory.id,'POST',{name:manager.name,tags:manager.tags,inventory_id:originalInventory.id})
}
const browser=await chromium.launch()
try{
 for(const [width,height] of [[1440,960],[390,844]])for(const dark of [false,true])for(const legacy of original?[true,false]:[false]){
  const context=await browser.newContext({viewport:{width,height},timezoneId:'UTC'})
  await context.addCookies([{name:'cookie_access_token',value:owner,url:base},{name:'is_lnbits_user_authorized',value:'true',url:base}])
  const page=await context.newPage()
  page.setDefaultTimeout(15000)
  const errors=[]
  page.on('pageerror',()=>errors.push('page exception'))
  page.on('console',m=>{if(m.type()==='error'||/content security policy/i.test(m.text()))errors.push('console or CSP error')})
  await page.addInitScript(()=>{if(window===window.top&&location.protocol==='http:')localStorage.setItem('lnbits.disclaimerShown','true')})
  const prefix='dist/'+(legacy?'python':'wasm')+'-'+width+'-'+(dark?'dark':'light')
  await page.goto(base+(legacy?'/inventory/':'/ext/stockmanager')+'?dark='+dark)
  const ui=legacy?page:page.frameLocator('iframe.wasm-extension-frame')
  await ui.getByText('Espresso',{exact:true}).first().waitFor()
  await ui.locator(dark?'body.body--dark':'body.body--light').waitFor()
  await page.screenshot({path:prefix+'.png'})
  if(!legacy && width===1440 && !dark){
    await ui.getByText('Settings',{exact:true}).first().click()
    await ui.getByText('Export Items (JSON)',{exact:true}).click()
    const opened=context.waitForEvent('page')
    await page.getByRole('button',{name:'Open New Tab'}).click()
    const tab=await opened
    await tab.waitForLoadState()
    assert.equal(tab.url(),base+endpoint+'/items/'+inv.id+'/export')
    const exported=JSON.parse(await tab.locator('pre').innerText())
    assert.deepEqual(exported,await call('/items/'+inv.id+'/export'))
    await tab.close()
    await ui.getByText('Items',{exact:true}).first().click()
    console.log('Verified owner-only JSON in confirmed export tab')
  }
  await ui.getByRole('button',{name:'Add Item'}).first().click()
  await ui.getByText('Create Item',{exact:true}).first().waitFor()
  await page.waitForTimeout(300)
  await page.screenshot({path:prefix+'-add.png'})
  if(!legacy){
    await ui.locator('input[data-layout="photo-file"]').setInputFiles('static/assets/icon.png')
    await ui.locator('img[data-layout="thumbnail"]').waitFor()
    const frame=page.frames().find(f=>f.parentFrame())
    const checked=await frame.evaluate(async()=>{
      const img=document.querySelector('img[data-layout="thumbnail"]')
      await img.decode()
      const denied=async message=>window.stockmanagerBridge.request(message).then(()=>false,()=>true)
      return [img.naturalWidth>0,
        await denied({action:'api',path:'/api/v1/assets?public_asset=true',method:'POST',body:{}}),
        await denied({action:'api',path:'/api/v1/assets/example/thumbnail',method:'GET'}),
        await denied({action:'ui.download_json',filename:'inventory.json',data:[]})]
    })
    assert.deepEqual(checked,[true,true,true,true])
  }
  await context.clearCookies()
  await page.goto(base+(legacy?'/inventory/manager?manager_id='+legacyManager.id+'&':'/ext/stockmanager/'+manager.id+'/'+manager.key+'?')+'dark='+dark)
  await ui.getByText('Espresso',{exact:true}).first().waitFor()
  await page.screenshot({path:prefix+'-manager.png'})
  if(!legacy)assert.deepEqual(errors,[])
  await context.close()
  console.log('Verified',prefix)
 }
}finally{await browser.close()}
const patch={ids:[item.id],quantities:[3],idempotency_key:'order-7',source:'webshop'}
const endpointStock='/items/'+inv.id+'/quantities'
// These Python integrations currently send repeated query parameters without
// a receipt. A caller must bind the adjustment to one stable sale ID.
for(const source of ['tpos','webshop']){
 await denied(endpointStock+'?ids='+item.id+'&quantities=3&source='+source,'PATCH',undefined,owner)
}
const results=await Promise.all([call(endpointStock,'PATCH',patch),call(endpointStock,'PATCH',patch)])
assert.equal(results[0][0].quantity_in_stock,17)
assert.deepEqual(results[0],results[1])
await denied(endpointStock,'PATCH',{...patch,quantities:[4]},owner)
await denied(endpointStock,'PATCH',{...patch,ids:[item.id,'missing'],quantities:[2,3],idempotency_key:'bad'},owner)
assert.equal((await call('/logs/'+inv.id+'/paginated')).total,1)
const list='/items/'+inv.id+'/paginated'
assert.equal((await call(list)).data[0].quantity_in_stock,17)
const managerItem=await call(managerPath+'/item','POST',{...input,name:'Latte'},null)
assert.equal((await call('/public/'+inv.id+'/items','GET',undefined,null)).total,1)
assert.equal((await call(managerPath+'/item/'+item.id+'/quantity','PUT',{inventory_id:inv.id,quantity_in_stock:5},null)).quantity_in_stock,5)
await denied(managerPath+'/item/'+item.id,'DELETE',undefined,null)
await call(managerPath+'/item/'+managerItem.id,'DELETE',undefined,null)
await call('/managers/'+manager.id,'DELETE')
await denied(managerPath+'/items','GET',undefined,null)
const image='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII='
const images=image+'|||fixture-asset-id'
await call('/items/'+item.id,'PUT',{...input,images,quantity_in_stock:5})
await denied('/items/'+item.id,'PUT',{...input,images:'data:text/html;base64,QQ=='},owner)
assert.equal((await call('/public/'+inv.id+'/items','GET',undefined,null)).data[0].images,images)
const batch=await call('/items/'+inv.id+'/export')
assert.deepEqual(batch.items[0].images,[image,'fixture-asset-id'])
assert.deepEqual(batch.items[0].tags,['coffee'])
assert.equal((await call('/items/'+inv.id+'/import','POST',batch)).length,1)
assert.equal((await call(list)).total,2)
await call('/inventories/'+inv.id,'DELETE')
assert.equal((await call('/inventories')).length,0)
console.log('Verified manager boundaries, isolation, revocation, contention, atomic rollback, logs and import/export')
