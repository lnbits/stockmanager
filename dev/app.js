function toCsv(arr, separator = ',') {
  return arr && arr.length ? arr.join(separator) : null
}
function fromCsv(str, separator = ',') {
  return str ? str.split(separator) : []
}

function mapItems(obj) {
  obj.price = Number(obj.price.toFixed(2))
  if (obj.discount_percentage) {
    obj.discount_percentage = Number(obj.discount_percentage.toFixed(2))
  }
  if (obj.discount_percentage) {
    obj.discount_percentage = Number(obj.discount_percentage.toFixed(2))
  }
  if (obj.unit_cost) {
    obj.unit_cost = Number(obj.unit_cost.toFixed(2))
  }
  if (obj.tax_rate) {
    obj.tax_rate = Number(obj.tax_rate.toFixed(2))
  }
  obj.tags = fromCsv(obj.tags)
  obj.omit_tags = fromCsv(obj.omit_tags)
  obj.images =
    isBase64String(obj.images) || obj.images?.includes('|||')
      ? fromCsv(obj.images, '|||')
      : fromCsv(obj.images)
  return obj
}

function fileToBase64(file) {
  return new Promise(resolve => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.readAsDataURL(file)
  })
}

function base64ToFile(base64String, filename) {
  const arr = base64String.split(',')
  const mime = arr[0].match(/:(.*?);/)[1]
  const bstr = atob(arr[1])
  let n = bstr.length
  const u8arr = new Uint8Array(n)
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n)
  }
  return new File([u8arr], filename, {type: mime})
}

function isBase64String(str) {
  if (typeof str !== 'string') return false
  return str.includes('data:') && str.includes('base64')
}
function isURLimg(str) {
  if (typeof str !== 'string') return false
  try {
    return ['http:', 'https:'].includes(new URL(str.trim()).protocol)
  } catch {
    return false
  }
}

const bridge=window.stockmanagerBridge
const notifyError=e=>Quasar.Notify.create({type:'negative',message:typeof e==='string'?e:e.message||'Operation failed'})
const formatDate=v=>new Date(v).toISOString().slice(0,19).replace('T',' ')
const LNbits={utils:{notifyError,notifyApiError:notifyError,formatDate,formatDateString:formatDate,
 formatCurrency:(v,c)=>new Intl.NumberFormat(undefined,{style:'currency',currency:c}).format(v),
 prepareFilterQuery(table,props){
   if(props?.pagination)table.pagination=props.pagination
   const {page,rowsPerPage,sortBy,descending}=table.pagination
   const query=new URLSearchParams({limit:rowsPerPage||100,offset:(page-1)*(rowsPerPage||100),search:table.search||'',direction:descending?'desc':'asc'})
   if(sortBy)query.set('sortby',sortBy)
   for(const [k,v] of Object.entries(props?.filter||table.filter||{})){if(v!=null)query.set(k,v)}
   return query
 }
},api:{
 async request(method,path,_,body){
  if(path.startsWith('/access/'))path=accessPath+path.slice(7)
  const data=await bridge.call(path,method,body)
  return {data}
 }
}}
let accessPath=''
async function start(){
 const context=await bridge.request({action:'context'})
 if(context.public)accessPath='/access/'+context.routeParams.id+'/'+context.routeParams.key
 const {manager,inventory}=context.public?await bridge.call(accessPath):{}
 const ownerPage={render:adminView,
data() {
    return {
      tab: 'items',
      tabOptions: [
        {label: 'Items', value: 'items'},
        {label: 'Stock Managers', value: 'managers'},
        {label: 'Stock Logs', value: 'orders'},
        {label: 'Settings', value: 'settings'}
      ],
      currencyOptions: [],
      inventory: null,
      managers: [],
      managerTagLoading: {},
      items: [],
      logs: [],
      inventoryDialog: {
        show: false,
        data: {}
      },
      managerDialog: {
        show: false,
        data: {}
      },
      openInventory: null,
      openInventoryCurrency: null,
      itemGrid: true,
      itemDialog: {
        show: false,
        data: {},
        gallery: [],
        currency: null
      },
      itemsTable: {
        columns: [
          {
            name: 'is_active',
            align: 'left',
            label: '',
            field: 'is_active',
            sortable: false,
            format: (_, row) => (row.is_active === true ? '🟢' : '⚪')
          },
          {
            name: 'name',
            align: 'left',
            label: 'Name',
            field: 'name',
            sortable: true
          },
          {
            name: 'description',
            align: 'left',
            label: 'Description',
            field: 'description',
            sortable: false,
            format: val => (val || '').substring(0, 50)
          },
          {
            name: 'price',
            align: 'left',
            label: 'Price',
            field: 'price',
            sortable: true,
            format: (_, row) =>
              this.checkIsSat(this.openInventoryCurrency)
                ? `${row.price} sats`
                : LNbits.utils.formatCurrency(
                    row.price,
                    this.openInventoryCurrency
                  )
          },
          {
            name: 'discount',
            align: 'left',
            label: 'Discount',
            field: 'discount_percentage',
            sortable: true,
            format: val => (val ? `${val}%` : '')
          },
          {
            name: 'quantity_in_stock',
            align: 'center',
            label: 'Quantity',
            field: 'quantity_in_stock',
            sortable: true
          },
          {
            name: 'low_stock',
            align: 'center',
            label: 'Low Stock',
            field: 'reorder_threshold',
            sortable: true,
            format: (val, row) => {
              if (val === null || val === undefined) return ''
              return row.quantity_in_stock && val >= row.quantity_in_stock
                ? '⚠️'
                : ''
            }
          },
          {
            name: 'tags',
            align: 'left',
            label: 'Tags',
            field: 'tags',
            sortable: true,
            format: val => (val ? val.toString() : '')
          },
          {
            name: 'omit_tags',
            align: 'left',
            label: 'Omit Tags',
            field: 'omit_tags',
            sortable: true,
            format: val => (val ? val.toString() : '')
          },
          {
            name: 'created_at',
            align: 'left',
            label: 'Created At',
            field: 'created_at',
            format: val => LNbits.utils.formatDate(val),
            sortable: true
          },
          {
            name: 'id',
            align: 'left',
            label: 'ID',
            field: 'id',
            sortable: true
          }
        ],
        pagination: {
          rowsPerPage: 10,
          page: 1,
          rowsNumber: 10
        },
        search: '',
        filter: {
          is_approved: true
        }
      },
      loadingItems: false,
      inventoryLoaded: false,
      importingItems: false,
      exportingItems: false,
      stockLogsTable: {
        columns: [
          {
            name: 'source',
            align: 'left',
            label: 'Source',
            field: 'source',
            sortable: true
          },
          {
            name: 'quantity_change',
            align: 'left',
            label: 'Quantity Change',
            field: 'quantity_change',
            sortable: true
          },
          {
            name: 'quantity_after',
            align: 'left',
            label: 'Quantity After',
            field: 'quantity_after',
            sortable: true
          },
          {
            name: 'item_id',
            align: 'left',
            label: 'Item ID',
            field: 'item_id',
            sortable: true,
            classes: 'text-primary cursor-pointer',
            style: 'text-decoration: underline',
            headerStyle: 'width: 220px'
          },
          {
            name: 'created_at',
            align: 'left',
            label: 'Created At',
            field: 'created_at',
            format: val => LNbits.utils.formatDate(val),
            sortable: true
          }
        ],
        pagination: {
          rowsPerPage: 10,
          page: 1,
          rowsNumber: 10
        },
        search: '',
        filter: {}
      }
    }
  },
  computed: {
    isSatCurrency() {
      return this.checkIsSat(this.itemDialog.currency)
    },
    allowCurrencyDecimals() {
      return (this.getCurrencyDecimals(this.itemDialog.currency) || 0) > 0
    }
  },
  watch: {
    'itemsTable.search': {
      handler() {
        this.getItemsPaginated()
      }
    },
    async tab(newTab) {
      if (newTab === 'items') {
        this.itemsTable.pagination = {
          rowsPerPage: 10,
          page: 1,
          rowsNumber: 10
        }
        this.itemsTable.search = ''
        this.itemsTable.filter = {is_approved: true}
        await this.getItemsPaginated()
      } else if (newTab === 'orders') {
        await this.getStockLogsPaginated()
      }
    }
  },
  methods: {
    openManager(m) { return bridge.request({action:'navigation.open_new_tab',url:new URL('/ext/stockmanager/'+m.id+'/'+m.key,window.location.href).href}) },
    normalizeManager(manager) {
      const inventoryTags = this.inventory?.tags || []
      const rawTags = manager.tags
      let parsedTags = null
      if (rawTags === '' || rawTags === false) {
        parsedTags = []
      } else if (rawTags === null || rawTags === undefined) {
        parsedTags = null
      } else if (Array.isArray(rawTags)) {
        parsedTags = rawTags
      } else {
        parsedTags = fromCsv(rawTags)
      }
      return {
        ...manager,
        tags: parsedTags,
        selectedTags: parsedTags === null ? [...inventoryTags] : [...parsedTags]
      }
    },
    prepareManagerTags(selectedTags) {
      if (selectedTags === null) {
        return null
      }
      const tags = Array.isArray(selectedTags)
        ? selectedTags.filter(Boolean)
        : []
      const inventoryTags = this.inventory?.tags || []
      if (tags.length === 0) {
        return inventoryTags.length === 0 ? null : ''
      }
      const hasAllInventoryTags =
        inventoryTags.length &&
        tags.length === inventoryTags.length &&
        tags.every(tag => inventoryTags.includes(tag))
      if (hasAllInventoryTags) {
        return null
      }
      return toCsv(tags)
    },
    showInventoryDialog() {
      this.inventoryDialog.show = true
      if (this.inventory) {
        const tags =
          typeof this.inventory.tags === 'string'
            ? fromCsv(this.inventory.tags)
            : this.inventory.tags || []
        const omitTags =
          typeof this.inventory.omit_tags === 'string'
            ? fromCsv(this.inventory.omit_tags)
            : this.inventory.omit_tags || []
        this.inventoryDialog.data = {...this.inventory, tags}
        this.inventoryDialog.data.omit_tags = omitTags
        return
      }
      this.inventoryDialog.data = {}
      this.inventoryDialog.data.is_tax_inclusive = true
      this.inventoryDialog.data.currency = this.defaultCurrency()
    },
    closeInventoryDialog() {
      this.inventoryDialog.show = false
      this.inventoryDialog.data = {}
    },
    closeManagerDialog() {
      this.managerDialog.show = false
      this.managerDialog.data = {}
    },
    closeServiceDialog() {
      return
    },
    createOrUpdateDisabled() {
      if (!this.inventoryDialog.show) return true
      const data = this.inventoryDialog.data
      return !data.name || !data.currency
    },
    normalizeCurrency(currency) {
      if (!currency) return null
      return this.checkIsSat(currency) ? 'sat' : currency.toUpperCase()
    },
    defaultCurrency() {
      const userCurrency =
        this.g?.wallet?.currency || this.g?.user?.wallets?.[0]?.currency
      return this.normalizeCurrency(userCurrency) || 'sat'
    },
    setInventoryCurrencies(currency) {
      const normalized =
        this.normalizeCurrency(currency) || this.defaultCurrency()
      this.openInventoryCurrency = normalized
      this.itemDialog.currency = normalized
    },
    checkIsSat(currency) {
      return ['sat', 'sats'].includes((currency || '').toLowerCase())
    },
    getCurrencyDecimals(currency) {
      const normalized =
        this.normalizeCurrency(currency) || this.defaultCurrency()
      if (this.checkIsSat(normalized)) return 0
      try {
        const resolved = new Intl.NumberFormat(undefined, {
          style: 'currency',
          currency: normalized
        }).resolvedOptions()
        return resolved.maximumFractionDigits || 0
      } catch (error) {
        return 2
      }
    },
    async getInventories() {
      try {
        const {data} = await LNbits.api.request('GET', '/inventories')
        if (!data || (Array.isArray(data) && data.length === 0)) {
          this.inventory = null
          this.openInventory = null
          this.setInventoryCurrencies(null)
          this.items = []
          return
        }
        const inventoryData = Array.isArray(data) ? data[0] : data
        inventoryData.tags = fromCsv(inventoryData.tags)
        inventoryData.omit_tags = fromCsv(inventoryData.omit_tags)
        this.inventory = {...inventoryData} // Change to single inventory
        this.openInventory = this.inventory.id
        this.setInventoryCurrencies(this.inventory.currency)
        await this.getItemsPaginated()
        await this.getManagers()
      } catch (error) {

      } finally {
        this.inventoryLoaded = true
      }
    },
    submitInventoryData() {
      const data = this.inventoryDialog.data
      if (data.tags && Array.isArray(data.tags)) {
        data.tags = data.tags.join(',')
      }
      if (data.omit_tags && Array.isArray(data.omit_tags)) {
        data.omit_tags = data.omit_tags.join(',')
      }
      if (data.id) {
        this.updateInventory(data)
      } else {
        this.createInventory(data)
      }
    },
    async createInventory(data) {
      try {
        const payload = {...data}
        const {data: createdInventory} = await LNbits.api.request(
          'POST',
          '/inventories',
          null,
          payload
        )
        createdInventory.tags = fromCsv(createdInventory.tags)
        createdInventory.omit_tags = fromCsv(createdInventory.omit_tags)
        this.inventory = {...createdInventory}
        this.openInventory = this.inventory.id
        this.setInventoryCurrencies(this.inventory.currency)
        this.tab = 'items'
        await this.getItemsPaginated()
      } catch (error) {

        LNbits.utils.notifyError(error)
      } finally {
        this.closeInventoryDialog()
      }
    },
    async updateInventory(data) {
      try {
        const {data: updatedInventory} = await LNbits.api.request(
          'PUT',
          `/inventories/${data.id}`,
          null,
          data
        )
        updatedInventory.tags = fromCsv(updatedInventory.tags)
        updatedInventory.omit_tags = fromCsv(updatedInventory.omit_tags)
        this.inventory = {...updatedInventory}
      } catch (error) {

        LNbits.utils.notifyError(error)
      } finally {
        this.closeInventoryDialog()
      }
    },
    async deleteInventory(id) {
      this.$q
        .dialog({
          title: 'Confirm Deletion',
          message: 'Are you sure you want to delete this inventory?',
          cancel: true,
          persistent: true
        })
        .onOk(async () => {
          try {
            await LNbits.api.request('DELETE', `/inventories/${id}`)
            this.inventory = null
            this.openInventory = null
            this.items = []
            this.managers = []
            this.logs = []
            this.closeInventoryDialog()
            this.$q.notify({
              type: 'positive',
              message: 'Inventory deleted successfully.'
            })
          } catch (error) {

            LNbits.utils.notifyError(error)
          }
        })
    },
    async toggleItemView() {
      this.itemGrid = !this.itemGrid
      await bridge.request({action:'storage.session.set',key:'grid',value:String(this.itemGrid)})
    },
    itemsTabPagination(page) {
      this.itemsTable.pagination.page = page
      this.getItemsPaginated()
    },
    async getItemsPaginated(props) {
      if (!this.openInventory) {
        this.items = []
        this.itemsTable.pagination.rowsNumber = 0
        return
      }
      this.loadingItems = true
      try {
        const params = LNbits.utils.prepareFilterQuery(this.itemsTable, props)
        const {data} = await LNbits.api.request(
          'GET',
          `/items/${this.openInventory}/paginated?${params}`
        )
        this.items = data.data.map(item => mapItems(item))
        this.itemsTable.pagination.rowsNumber = data.total
      } catch (error) {

        LNbits.utils.notifyError(error)
      } finally {
        this.loadingItems = false
      }
    },
    showItemDialog(id) {
      if (!this.inventory) return
      this.itemDialog.show = true
      this.setInventoryCurrencies(this.inventory?.currency)
      if (id) {
        const item = this.items.find(it => it.id === id)
        this.itemDialog.data = {...item}
        this.itemDialog.gallery = item.images.map(id => {
          return {
            assetId: id,
            preview:
              isBase64String(id) || isURLimg(id)
                ? id
                : '',
            file: null,
            isNew: false
          }
        })
        return
      }
      this.itemDialog.data = {}
    },
    closeItemDialog() {
      this.itemDialog.show = false
      this.itemDialog.data = {}
      this.itemDialog.gallery.forEach(p => {
        // cleanup object URLs
        if (p.preview && p.isNew) URL.revokeObjectURL(p.preview)
      })
      this.itemDialog.gallery = []
    },
    submitItemData() {
      const data = this.itemDialog.data
      data.tags = toCsv(data.tags)
      data.omit_tags = toCsv(data.omit_tags)
      if (data.id) {
        this.updateItem(data)
      } else {
        this.addItem()
      }
    },
    async uploadPhoto(photoFile) { return fileToBase64(photoFile) },
    async addItem() {
      this.itemDialog.data.inventory_id = this.inventory.id
      try {
        const assetIds = await Promise.all(
          this.itemDialog.gallery.map(p =>
            p.file ? this.uploadPhoto(p.file) : p.preview
          )
        )
        if (assetIds.includes(null)) {
          LNbits.utils.notifyError('One or more photo uploads failed')
          return
        }
        this.itemDialog.data.images = toCsv(assetIds,'|||')
        const {data} = await LNbits.api.request(
          'POST',
          `/items`,
          null,
          this.itemDialog.data
        )
        this.items = [...this.items, mapItems(data)]
        this.itemDialog.show = false
        this.itemDialog.data = {}
      } catch (error) {

        LNbits.utils.notifyError(error)
      }
    },
    async updateItem(data) {
      const assetIds = await Promise.all(
        this.itemDialog.gallery.map(p => {
          if (p.file) return this.uploadPhoto(p.file)
          if (p.assetId && isBase64String(p.assetId)) {
            return this.uploadPhoto(base64ToFile(p.assetId))
          }
          return p.assetId || p.preview
        })
      )
      if (assetIds.includes(null)) {
        LNbits.utils.notifyError('One or more photo uploads failed')
        return
      }
      data.images = toCsv(assetIds,'|||')

      try {
        const {data: updatedItem} = await LNbits.api.request(
          'PUT',
          `/items/${data.id}`,
          null,
          data
        )
        this.items = this.items.map(item =>
          item.id === updatedItem.id ? mapItems(updatedItem) : item
        )
      } catch (error) {

        LNbits.utils.notifyError(error)
      } finally {
        this.closeItemDialog()
      }
    },
    async deleteItem(id) {
      this.$q
        .dialog({
          title: 'Confirm Deletion',
          message: 'Are you sure you want to delete this item?',
          cancel: true,
          persistent: true
        })
        .onOk(async () => {
          try {
            await LNbits.api.request('DELETE', `/items/${id}`)
            this.items = this.items.filter(item => item.id !== id)
          } catch (error) {

            LNbits.utils.notifyError(error)
          }
        })
    },
    async getManagers() {
      try {
        const {data} = await LNbits.api.request(
          'GET',
          `/managers/${this.openInventory}`
        )
        this.managers = [...data].map(manager => this.normalizeManager(manager))
      } catch (error) {

        LNbits.utils.notifyError(error)
      }
    },
    showManagerDialog(id) {
      this.managerDialog.show = true
      if (id) {
        const manager = this.managers.find(mgr => mgr.id === id)
        this.managerDialog.data = {...manager}
        return
      }
      this.managerDialog.data = {}
    },
    submitManagerData() {
      const inventoryId = this.openInventory
      if (!inventoryId) {
        LNbits.utils.notifyError('No inventory selected')
        return
      }
      this.managerDialog.data.inventory_id = inventoryId
      if (this.managerDialog.data.id) {
        this.updateManager(this.managerDialog.data)
      } else {
        this.createManager(this.managerDialog.data)
      }
    },
    async createManager(data) {
      try {
        const tagSelection =
          data.tags === undefined ? this.inventory?.tags ?? [] : data.tags
        const payload = {
          inventory_id: data.inventory_id,
          name: data.name,
          email: data.email,
          tags: this.prepareManagerTags(tagSelection)
        }
        const {data: createdManager} = await LNbits.api.request(
          'POST',
          `/managers/${this.openInventory}`,
          null,
          payload
        )
        this.managers = [
          ...this.managers,
          this.normalizeManager(createdManager)
        ]
      } catch (error) {

        LNbits.utils.notifyError(error)
      } finally {
        this.closeManagerDialog()
      }
    },
    async updateManager(data) {
      try {
        const tagSelection = data.tags === undefined ? null : data.tags
        const payload = {
          inventory_id: data.inventory_id,
          name: data.name,
          email: data.email,
          tags: this.prepareManagerTags(tagSelection)
        }
        const {data: updatedManager} = await LNbits.api.request(
          'PUT',
          `/managers/${data.id}`,
          null,
          payload
        )
        const normalizedManager = this.normalizeManager(updatedManager)
        this.managers = this.managers.map(manager =>
          manager.id === normalizedManager.id ? normalizedManager : manager
        )
      } catch (error) {

        LNbits.utils.notifyError(error)
      } finally {
        this.closeManagerDialog()
      }
    },
    async deleteManager(id) {
      this.$q
        .dialog({
          title: 'Confirm Deletion',
          message: 'Are you sure you want to delete this manager?',
          cancel: true,
          persistent: true
        })
        .onOk(async () => {
          try {
            await LNbits.api.request(
              'DELETE',
              `/managers/${id}`
            )
            this.managers = this.managers.filter(manager => manager.id !== id)
          } catch (error) {

            LNbits.utils.notifyError(error)
          }
        })
    },
    async updateManagerTags(manager, selectedTags) {
      this.managerTagLoading = {
        ...this.managerTagLoading,
        [manager.id]: true
      }
      const payload = {
        inventory_id: manager.inventory_id,
        name: manager.name,
        email: manager.email,
        tags: this.prepareManagerTags(selectedTags)
      }
      try {
        const {data} = await LNbits.api.request(
          'PUT',
          `/managers/${manager.id}`,
          null,
          payload
        )
        const normalized = this.normalizeManager(data)
        this.managers = this.managers.map(mgr =>
          mgr.id === normalized.id ? normalized : mgr
        )
      } catch (error) {

        LNbits.utils.notifyError(error)
      } finally {
        this.managerTagLoading = {
          ...this.managerTagLoading,
          [manager.id]: false
        }
      }
    },
    async getManagerItems(managerId) {
      return await this.getItemsPaginated({
        pagination: {...this.itemsTable.pagination},
        filter: {manager_id: managerId, is_approved: false}
      })
    },
    showServiceDialog(id) {
      return
    },
    submitServiceData() {
      return
    },
    async getStockLogsPaginated(props) {
      try {
        const params = LNbits.utils.prepareFilterQuery(
          this.stockLogsTable,
          props
        )
        const {data} = await LNbits.api.request(
          'GET',
          `/logs/${this.openInventory}/paginated?${params}`
        )
        this.logs = [...data.data]
        this.stockLogsTable.pagination.rowsNumber = data.total
      } catch (error) {

        LNbits.utils.notifyError(error)
      }
    },
    triggerImportItems() {
      if (!this.openInventory) {
        LNbits.utils.notifyError('No inventory selected')
        return
      }
      this.$refs.importItemsInput && this.$refs.importItemsInput.click()
    },
    async handleImportFile(event) {
      const file = event?.target?.files?.[0]
      if (!file) return
      this.importingItems = true
      try {
        const text = await file.text()
        const parsed = JSON.parse(text)
        const items = Array.isArray(parsed) ? parsed : parsed.items
        if (!Array.isArray(items) || !items.length) {
          throw new Error('No items found in the selected file')
        }
        await LNbits.api.request(
          'POST',
          `/items/${this.openInventory}/import`,
          null,
          {items}
        )
        await this.getItemsPaginated()
        this.$q.notify({
          type: 'positive',
          message: `Imported ${items.length} item${items.length === 1 ? '' : 's'}.`
        })
      } catch (error) {

        const message =
          error?.response?.data?.detail ||
          error?.message ||
          'Failed to import items.'
        LNbits.utils.notifyError(message)
      } finally {
        this.importingItems = false
        if (event?.target) {
          event.target.value = ''
        }
      }
    },
    async exportItems() {
      if (!this.openInventory) {
        LNbits.utils.notifyError('No inventory selected')
        return
      }
      this.exportingItems = true
      try {
        const {data} = await LNbits.api.request(
          'GET',
          `/items/${this.openInventory}/export`
        )
        const items = Array.isArray(data?.items) ? data.items : []
        await Quasar.copyToClipboard(JSON.stringify(items,null,2))
        this.$q.notify({type:'positive',message:'Items copied as JSON.'})
      } catch (error) {

        const message =
          error?.response?.data?.detail ||
          error?.message ||
          'Failed to export items.'
        LNbits.utils.notifyError(message)
      } finally {
        this.exportingItems = false
      }
    },
    async fetchCurrencies() {
      try {
        const response = await LNbits.api.request('GET', '/currencies')
        this.currencyOptions = ['sat', ...response.data]
      } catch (error) {
        LNbits.utils.notifyApiError(error)
      }
    }
  },
  // To run on startup
  async created() {
    this.itemGrid = (await bridge.request({action:'storage.session.get',key:'grid'}))?.value === 'true'
    await this.fetchCurrencies()
    await this.getInventories()
  }

 }
 const managerPage={render:publicView,
data() {
      return {
        inventory: null,
        manager: null,
        managerAllowedTags: [],
        items: [],
        updatingQuantities: {},
        loadingItems: false,
        itemsTable: {
          columns: [
            {
              name: 'is_active',
              align: 'center',
              label: '',
              field: 'is_active',
              sortable: false,
              classes: 'auto-width',
              headerClasses: 'auto-width',
              format: (_, row) => (row.is_active === true ? '🟢' : '⚪')
            },
            {
              name: 'name',
              align: 'left',
              label: 'Name',
              field: 'name',
              sortable: true
            },
            {
              name: 'description',
              align: 'left',
              label: 'Description',
              field: 'description',
              sortable: false,
              format: val => (val || '').substring(0, 50)
            },
            {
              name: 'price',
              align: 'left',
              label: 'Price',
              field: 'price',
              sortable: true,
              format: (_, row) => {
                const currency = this.inventory?.currency
                const normalized = this.normalizeCurrency(currency)
                return this.checkIsSat(normalized)
                  ? `${row.price} sats`
                  : LNbits.utils.formatCurrency(row.price, normalized)
              }
            },
            {
              name: 'discount',
              align: 'left',
              label: 'Discount',
              field: 'discount_percentage',
              sortable: true,
              format: val => (val ? `${val}%` : '')
            },
            {
              name: 'quantity_in_stock',
              align: 'left',
              label: 'Quantity',
              field: 'quantity_in_stock',
              sortable: true
            },
            {
              name: 'tags',
              align: 'left',
              label: 'Tags',
              field: 'tags',
              sortable: true,
              format: val => (val ? val.toString() : '')
            },
            {
              name: 'created_at',
              align: 'left',
              label: 'Created At',
              field: 'created_at',
              format: val => LNbits.utils.formatDateString(val),
              sortable: true
            },
            {
              name: 'id',
              align: 'left',
              label: 'ID',
              field: 'id',
              sortable: true
            }
          ],
          pagination: {
            rowsPerPage: 10,
            page: 1,
            rowsNumber: 10
          },
          search: ''
        },
        itemDialog: {
          show: false,
          data: {},
          gallery: [],
          currency: null
        }
      }
    },
    async created() {
      this.manager = manager
      this.inventory = inventory
      this.inventory.tags = fromCsv(this.inventory.tags)
      this.inventory.omit_tags = fromCsv(this.inventory.omit_tags)
      const allowed = this.manager.tags ? fromCsv(this.manager.tags) : null
      this.managerAllowedTags = allowed || [...this.inventory.tags]
      // Limit selectable tags to what the manager is allowed to use
      this.inventory.tags = [...this.managerAllowedTags]
      this.itemDialog.currency = this.normalizeCurrency(this.inventory.currency)
      this.itemDialog.data.currency = this.itemDialog.currency
      await this.getManagerItems()

    },
    computed: {
      displayedColumns() {
        if (this.$q?.screen?.lt?.md) {
          return this.itemsTable.columns.filter(column =>
            ['is_active', 'name', 'quantity_in_stock'].includes(column.name)
          )
        }
        return this.itemsTable.columns
      },
      filteredItems() {
        const term = (this.itemsTable.search || '').toLowerCase().trim()
        if (!term) return this.items
        const match = value =>
          (value || '').toString().toLowerCase().includes(term)

        return this.items.filter(item => {
          return (
            match(item.name) ||
            match(item.description) ||
            match(item.id) ||
            match(item.price) ||
            match(item.tags && item.tags.join(','))
          )
        })
      },
      allowCurrencyDecimals() {
        return (this.getCurrencyDecimals(this.itemDialog.currency) || 0) > 0
      }
    },
    methods: {
      async getManagerItems() {
        this.loadingItems = true
        try {
          const response = await LNbits.api.request(
            'GET',
            `/access/items`
          )
          this.itemsTable.rowsNumber = response.data.length
          const mappedItems = response.data.map(item => {
            const mapped = mapItems(item)
            mapped._quantityEdit =
              mapped.quantity_in_stock !== null &&
              mapped.quantity_in_stock !== undefined
                ? mapped.quantity_in_stock
                : 0
            return mapped
          })

          this.items = mappedItems
        } catch (error) {

          LNbits.utils.notifyError('Failed to load items for this manager.')
        } finally {
          this.loadingItems = false
        }
      },
      normalizeCurrency(currency) {
        if (!currency) return 'sat'
        return ['sat', 'sats'].includes(currency.toLowerCase())
          ? 'sat'
          : currency.toUpperCase()
      },
      checkIsSat(currency) {
        return ['sat', 'sats'].includes((currency || '').toLowerCase())
      },
      getCurrencyDecimals(currency) {
        const normalized = this.normalizeCurrency(currency)
        if (this.checkIsSat(normalized)) return 0
        try {
          const resolved = new Intl.NumberFormat(undefined, {
            style: 'currency',
            currency: normalized
          }).resolvedOptions()
          return resolved.maximumFractionDigits || 0
        } catch (error) {
          return 2
        }
      },
      showItemDialog(id) {
        this.itemDialog.show = true
        // Ensure tag options and defaults are set
        const currency =
          this.inventory && this.inventory.currency
            ? this.normalizeCurrency(this.inventory.currency)
            : 'sat'
        this.itemDialog.currency = currency
        const defaultTags =
          this.managerAllowedTags && this.managerAllowedTags.length
            ? [...this.managerAllowedTags]
            : []
        const defaultOmitTags = Array.isArray(this.inventory.omit_tags)
          ? [...this.inventory.omit_tags]
          : []
        if (id) {
          const item = this.items.find(it => it.id === id)
          this.itemDialog.data = {
            ...item,
            currency,
            tags: item.tags && item.tags.length ? [...item.tags] : defaultTags,
            omit_tags:
              item.omit_tags && item.omit_tags.length
                ? [...item.omit_tags]
                : defaultOmitTags
          }
          this.itemDialog.gallery = item.images.map(img => {
            return {
              assetId: null,
              preview: img,
              file: null,
              isNew: false
            }
          })
          return
        }
        this.itemDialog.data = {
          currency,
          tags: defaultTags,
          omit_tags: defaultOmitTags
        }
      },
      closeItemDialog() {
        this.itemDialog.show = false
        this.itemDialog.data = {}
        this.itemDialog.gallery.forEach(p => {
          // cleanup object URLs
          if (p.preview && p.isNew) URL.revokeObjectURL(p.preview)
        })
        this.itemDialog.gallery = []
      },
      submitItemData() {
        const data = this.itemDialog.data
        data.tags = toCsv(data.tags)
        data.omit_tags = toCsv(data.omit_tags)
        if (data.id) {
          this.updateItem(data)
        } else {
          this.addItem()
        }
      },
      async addItem() {
        this.itemDialog.data.inventory_id = this.inventory.id
        const newPhotos = await Promise.all(
          this.itemDialog.gallery.map(p =>
            p.file ? fileToBase64(p.file) : p.preview
          )
        )

        try {
          this.itemDialog.data.images = toCsv(
            newPhotos,
            newPhotos.some(isBase64String) ? '|||' : ','
          )
          const {data} = await LNbits.api.request(
            'POST',
            `/access/item`,
            null,
            this.itemDialog.data
          )

          const mapped = mapItems(data)
          mapped._quantityEdit =
            mapped.quantity_in_stock !== null &&
            mapped.quantity_in_stock !== undefined
              ? mapped.quantity_in_stock
              : 0
          this.items = [...this.items, mapped]
        } catch (error) {

          LNbits.utils.notifyError(error)
        } finally {
          this.closeItemDialog()
        }
      },
      async updateItem(data) {
        const finalImages = await Promise.all(
          this.itemDialog.gallery.map(p =>
            p.file ? fileToBase64(p.file) : p.preview
          )
        )

        data.images = toCsv(
          finalImages,
          finalImages.some(isBase64String) ? '|||' : ','
        )

        try {
          const {data: updatedItem} = await LNbits.api.request(
            'PUT',
            `/access/item/${data.id}`,
            null,
            data
          )
          const mapped = mapItems(updatedItem)
          mapped._quantityEdit =
            mapped.quantity_in_stock !== null &&
            mapped.quantity_in_stock !== undefined
              ? mapped.quantity_in_stock
              : 0
          this.items = this.items.map(item =>
            item.id === mapped.id ? mapped : item
          )
        } catch (error) {

          LNbits.utils.notifyError(error)
        } finally {
          this.closeItemDialog()
        }
      },
      async deleteItem(id) {
        this.$q
          .dialog({
            title: 'Confirm Deletion',
            message: 'Are you sure you want to delete this item?',
            cancel: true,
            persistent: true
          })
          .onOk(async () => {
            try {
              await LNbits.api.request(
                'DELETE',
                `/access/item/${id}`
              )
              this.items = this.items.filter(item => item.id !== id)
            } catch (error) {

              LNbits.utils.notifyError(error)
            }
          })
      },
      async updateItemQuantity(item) {
        this.updatingQuantities = {
          ...this.updatingQuantities,
          [item.id]: true
        }
        try {
          const payload = {
            inventory_id: this.inventory.id,
            quantity_in_stock: Number(item._quantityEdit)
          }
          const {data} = await LNbits.api.request(
            'PUT',
            `/access/item/${item.id}/quantity`,
            null,
            payload
          )
          const mapped = mapItems(data)
          mapped._quantityEdit =
            mapped.quantity_in_stock !== null &&
            mapped.quantity_in_stock !== undefined
              ? mapped.quantity_in_stock
              : 0
          this.items = this.items.map(it => (it.id === mapped.id ? mapped : it))
        } catch (error) {

          LNbits.utils.notifyError('Failed to update quantity.')
        } finally {
          this.updatingQuantities = {
            ...this.updatingQuantities,
            [item.id]: false
          }
        }
      }
    }
  
 }
 const app=Vue.createApp(context.public?managerPage:ownerPage)
 app.use(Quasar,{plugins:{Notify:Quasar.Notify,Dialog:Quasar.Dialog}})
 app.component('separator-text',{props:['text'],render(){return Vue.h('div',{class:'row fit no-wrap items-center'},[
    Vue.h(Quasar.QSeparator,{class:'col q-mr-sm'}),
    Vue.h('div',{class:'col-grow q-mx-sm'},Vue.h('span',{class:'text-h6 text-grey'},this.text)),
    Vue.h(Quasar.QSeparator,{class:'col q-ml-sm'})
  ])}})
app.component('photo-gallery-form', {
  name: 'photo-gallery-form',
  props: {
    modelValue: {
      type: Array,
      default: () => []
    },
    max: {
      type: Number,
      default: 5
    },
    maxWidth: {
      type: Number,
      default: 800
    }
  },

  emits: ['update:modelValue'],

  data() {
    return {
      inputKey: 0 // force re-render input when needed
    }
  },

  computed: {
    gallery: {
      get() {
        return this.modelValue
      },
      set(val) {
        this.$emit('update:modelValue', val)
      }
    },
    canAdd() {
      return this.gallery.length < this.max
    }
  },

  methods: {
    async resizePhoto(file) {
      return new Promise((resolve, reject) => {
        const img = new Image()
        const reader = new FileReader()

        img.onerror = () => reject(new Error('Invalid image'))
        reader.onload = e => (img.src = e.target.result)
        img.onload = () => {
          const canvas = document.createElement('canvas')
          let w = img.width,
            h = img.height
          if (w > this.maxWidth) {
            h = (this.maxWidth / w) * h
            w = this.maxWidth
          }

          canvas.width = w
          canvas.height = h
          const ctx = canvas.getContext('2d')
          ctx.drawImage(img, 0, 0, w, h)

          canvas.toBlob(
            blob => {
              if (!blob) return reject(new Error('Invalid photo'))
              const resized = new File([blob], file.name, {
                type: 'image/jpeg',
                lastModified: Date.now()
              })
              resolve(resized)
            },
            'image/jpeg',
            0.7
          )
        }
        reader.onerror = reject
        reader.readAsDataURL(file)
      })
    },

    async onFileChange(e) {
      const file = e.target.files[0]
      if (!file) return
      if (!['image/png','image/jpeg','image/webp'].includes(file.type) || file.size > 8000000) {
        return notifyError('Choose a PNG, JPEG or WebP under 8 MB')
      }

      if (!this.canAdd) {
        LNbits.utils.notifyError(`Maximum ${this.max} photos allowed`)
        return
      }

      try {
        const resized = await this.resizePhoto(file)
        const preview = await fileToBase64(resized)
        this.gallery.push({
          file: resized,
          preview,
          assetId: null,
          isNew: true
        })
        this.inputKey++
      } catch (err) {
        LNbits.utils.notifyError('Failed to process image')
      }
    },

    addFromUrl() {
      if (!this.canAdd) {
        LNbits.utils.notifyError(`Maximum ${this.max} photos allowed`)
        return
      }

      this.$q
        .dialog({
          title: 'Add Photo from URL',
          color: 'secondary',
          prompt: {
            model: '',
            type: 'text',
            isValid: isURLimg,
            label: 'Image URL',
            attrs: {
              placeholder: 'https://example.com/photo.jpg'
            }
          },
          cancel: true,
          persistent: true
        })
        .onOk(url => {
          const preview = url.trim()
          this.gallery.push({
            file: null,
            preview,
            assetId: null,
            isNew: true
          })
        })
    },

    remove(index) {
      URL.revokeObjectURL(this.gallery[index].preview)
      this.gallery.splice(index, 1)
      this.inputKey--
    },
    created() {}
  },

  render:galleryView})
app.component('item-card', {
  name: 'item-card',
  props: {
    item: {
      type: Object,
      required: true
    },
    currency: {
      type: String,
      required: true
    }
  },
  data() {
    return {}
  },
  computed: {
    chipColor() {
      if (!this.item.quantity_in_stock) return 'grey'
      return this.item.quantity_in_stock <= this.item.reorder_threshold
        ? 'red'
        : 'green'
    },
    computePrice() {
      const isSat = ['sat', 'sats'].includes(
        (this.currency || '').toLowerCase()
      )
      if (isSat) {
        return this.item.price ? `${this.item.price} sats` : 'Free'
      }
      return this.item.price
        ? LNbits.utils.formatCurrency(this.item.price, this.currency)
        : 'Free'
    },
    stockText() {
      if (!this.item.quantity_in_stock) return 'Out of Stock'
      if (this.item.quantity_in_stock <= this.item.reorder_threshold)
        return 'Low Stock'
      return 'In Stock'
    },
    itemImgUrl() {
      if (!this.item.images || !this.item.images.length) return null
      if (isURLimg(this.item.images[0])) return null
      return isBase64String(this.item.images[0])
        ? this.item.images[0]
        : null
    }
  },
  methods: {},
  created() {},
  render:cardView})

 app.config.errorHandler=notifyError
 await bridge.followTheme()
 app.mount('#stockmanager')
}
start().catch(e=>{document.querySelector('#stockmanager').textContent=e.message})
