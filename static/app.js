const adminView = (()=>{
const { resolveComponent: _resolveComponent, createVNode: _createVNode, createElementVNode: _createElementVNode, withCtx: _withCtx, openBlock: _openBlock, createBlock: _createBlock, createCommentVNode: _createCommentVNode, createTextVNode: _createTextVNode, resolveDirective: _resolveDirective, withDirectives: _withDirectives, toDisplayString: _toDisplayString, normalizeClass: _normalizeClass, withKeys: _withKeys, createElementBlock: _createElementBlock, renderList: _renderList, Fragment: _Fragment, withModifiers: _withModifiers } = Vue

const _hoisted_1 = { class: "q-gutter-md" }
const _hoisted_2 = ["textContent"]
const _hoisted_3 = { class: "row q-col-gutter-md" }
const _hoisted_4 = { class: "col-12 col-sm-6" }
const _hoisted_5 = { class: "col-12 col-sm-6" }
const _hoisted_6 = { class: "col-12 col-md-6" }
const _hoisted_7 = { class: "row q-col-gutter-md" }
const _hoisted_8 = { class: "col-12 col-sm-6 col-md-3" }
const _hoisted_9 = { class: "col-12 col-sm-6 col-md-3" }
const _hoisted_10 = { class: "col-12 col-sm-6 col-md-3" }
const _hoisted_11 = { class: "col-12 col-sm-6 col-md-3" }
const _hoisted_12 = { class: "row q-col-gutter-md" }
const _hoisted_13 = { class: "col-12 col-sm-6 col-md-3" }
const _hoisted_14 = { class: "col-12 col-sm-6 col-md-3" }
const _hoisted_15 = { class: "col-12 col-sm-6 col-md-3" }
const _hoisted_16 = { class: "col-12 col-sm-6 col-md-3" }
const _hoisted_17 = { class: "row q-col-gutter-md" }
const _hoisted_18 = { class: "col-12 col-sm-4" }
const _hoisted_19 = { class: "col-12 col-sm-4" }
const _hoisted_20 = { class: "col-12 col-sm-4" }
const _hoisted_21 = { class: "q-gutter-md" }
const _hoisted_22 = { class: "justify-center" }
const _hoisted_23 = { key: 0 }
const _hoisted_24 = ["textContent"]
const _hoisted_25 = {
  key: 0,
  class: "flex flex-center q-py-xl"
}
const _hoisted_26 = ["textContent"]
const _hoisted_27 = {
  key: 0,
  class: "text-subtitle2"
}
const _hoisted_28 = { class: "q-pb-xl" }
const _hoisted_29 = { class: "row q-col-gutter-md" }
const _hoisted_30 = ["textContent"]
const _hoisted_31 = { key: 1 }
const _hoisted_32 = { key: 1 }
const _hoisted_33 = ["textContent"]
const _hoisted_34 = ["textContent"]
const _hoisted_35 = ["textContent"]
const _hoisted_36 = { key: 1 }
const _hoisted_37 = { class: "row" }
const _hoisted_38 = { class: "q-pa-md" }
const _hoisted_39 = { class: "row items-center q-gutter-md" }
const _hoisted_40 = { class: "row items-center q-gutter-xs" }
const _hoisted_41 = { key: 1 }
const _hoisted_42 = ["textContent"]
const _hoisted_43 = ["textContent"]
const _hoisted_44 = { key: 2 }
const _hoisted_45 = ["onClick"]
const _hoisted_46 = ["textContent"]
const _hoisted_47 = { key: 3 }
const _hoisted_48 = { class: "col" }
const _hoisted_49 = { class: "text-h6" }
const _hoisted_50 = ["textContent"]
const _hoisted_51 = { key: 1 }
const _hoisted_52 = { class: "text-subtitle2" }
const _hoisted_53 = { key: 0 }
const _hoisted_54 = ["textContent"]
const _hoisted_55 = { key: 1 }
const _hoisted_56 = { key: 2 }
const _hoisted_57 = ["textContent"]
const _hoisted_58 = { key: 3 }
const _hoisted_59 = { class: "col-auto" }
const _hoisted_60 = { class: "col-auto q-gutter-sm" }
const _hoisted_61 = ["onChange"]

return function render(_ctx, _cache) {
  const _component_q_input = _resolveComponent("q-input")
  const _component_q_select = _resolveComponent("q-select")
  const _component_q_tooltip = _resolveComponent("q-tooltip")
  const _component_q_toggle = _resolveComponent("q-toggle")
  const _component_q_card_section = _resolveComponent("q-card-section")
  const _component_q_btn = _resolveComponent("q-btn")
  const _component_q_card_actions = _resolveComponent("q-card-actions")
  const _component_q_card = _resolveComponent("q-card")
  const _component_q_expansion_item = _resolveComponent("q-expansion-item")
  const _component_q_dialog = _resolveComponent("q-dialog")
  const _component_q_space = _resolveComponent("q-space")
  const _component_q_bar = _resolveComponent("q-bar")
  const _component_separator_text = _resolveComponent("separator-text")
  const _component_photo_gallery_form = _resolveComponent("photo-gallery-form")
  const _component_q_checkbox = _resolveComponent("q-checkbox")
  const _component_q_separator = _resolveComponent("q-separator")
  const _component_q_btn_toggle = _resolveComponent("q-btn-toggle")
  const _component_q_toolbar = _resolveComponent("q-toolbar")
  const _component_q_icon = _resolveComponent("q-icon")
  const _component_item_card = _resolveComponent("item-card")
  const _component_q_pagination = _resolveComponent("q-pagination")
  const _component_q_th = _resolveComponent("q-th")
  const _component_q_tr = _resolveComponent("q-tr")
  const _component_q_chip = _resolveComponent("q-chip")
  const _component_q_td = _resolveComponent("q-td")
  const _component_q_table = _resolveComponent("q-table")
  const _component_q_list = _resolveComponent("q-list")
  const _directive_close_popup = _resolveDirective("close-popup")

  return (_openBlock(), _createElementBlock("div", null, [
    (_ctx.inventoryDialog)
      ? (_openBlock(), _createBlock(_component_q_dialog, {
          key: 0,
          modelValue: _ctx.inventoryDialog.show,
          "onUpdate:modelValue": $event => ((_ctx.inventoryDialog.show) = $event),
          position: "top",
          onHide: _ctx.closeInventoryDialog
        }, {
          default: _withCtx(() => [
            _createVNode(_component_q_card, {
              class: "q-pa-lg q-pt-xl",
              "data-layout": "owner-dialog"
            }, {
              default: _withCtx(() => [
                _createElementVNode("div", _hoisted_1, [
                  _createVNode(_component_q_input, {
                    filled: "",
                    dense: "",
                    modelValue: _ctx.inventoryDialog.data.name,
                    "onUpdate:modelValue": $event => ((_ctx.inventoryDialog.data.name) = $event),
                    modelModifiers: { trim: true },
                    label: "Name *"
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                  _createVNode(_component_q_select, {
                    filled: "",
                    dense: "",
                    "emit-value": "",
                    modelValue: _ctx.inventoryDialog.data.currency,
                    "onUpdate:modelValue": $event => ((_ctx.inventoryDialog.data.currency) = $event),
                    options: _ctx.currencyOptions,
                    label: "Currency *",
                    disable: _ctx.inventory !== null
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "options", "disable"]),
                  _createVNode(_component_q_select, {
                    filled: "",
                    dense: "",
                    multiple: "",
                    "use-input": "",
                    "use-chips": "",
                    "hide-dropdown-icon": "",
                    "new-value-mode": "add-unique",
                    modelValue: _ctx.inventoryDialog.data.tags,
                    "onUpdate:modelValue": $event => ((_ctx.inventoryDialog.data.tags) = $event),
                    label: "Allowed Tags",
                    hint: "Inventory tags for grouping or service scoping (e.g., soap, candles, webshop-only, pos-only)"
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                  _createVNode(_component_q_select, {
                    filled: "",
                    dense: "",
                    multiple: "",
                    "use-input": "",
                    "use-chips": "",
                    "hide-dropdown-icon": "",
                    "new-value-mode": "add-unique",
                    modelValue: _ctx.inventoryDialog.data.omit_tags,
                    "onUpdate:modelValue": $event => ((_ctx.inventoryDialog.data.omit_tags) = $event),
                    label: "Omit Tags",
                    hint: "Tags used to exclude products (e.g., not_for_pos, not_for_webshop)"
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                  _createVNode(_component_q_input, {
                    filled: "",
                    dense: "",
                    type: "number",
                    modelValue: _ctx.inventoryDialog.data.global_discount_percentage,
                    "onUpdate:modelValue": $event => ((_ctx.inventoryDialog.data.global_discount_percentage) = $event),
                    modelModifiers: { number: true },
                    label: "Global Discount Percentage (0-100 %)",
                    step: "0.01",
                    min: "0",
                    max: "100"
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_tooltip, null, {
                        default: _withCtx(() => [...(_cache[0] || (_cache[0] = [
                          _createElementVNode("span", { textContent: 'Apply a global discount to all items in this inventory. Enter a value between 0 and 100. Leave empty or set to 0 for no discount.' }, null, -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                  _createVNode(_component_q_input, {
                    filled: "",
                    dense: "",
                    type: "number",
                    modelValue: _ctx.inventoryDialog.data.default_tax_rate,
                    "onUpdate:modelValue": $event => ((_ctx.inventoryDialog.data.default_tax_rate) = $event),
                    modelModifiers: { number: true },
                    label: "Default Tax Rate (0-100 %)",
                    step: "0.01",
                    min: "0",
                    max: "100",
                    hint: "Apply a default tax rate to all items in this inventory."
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_tooltip, null, {
                        default: _withCtx(() => [...(_cache[1] || (_cache[1] = [
                          _createElementVNode("span", { textContent: 'Apply a default tax rate to all items in this inventory. Enter a value between 0 and 100. Leave empty or set to 0 for no tax.' }, null, -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                  _createVNode(_component_q_toggle, {
                    modelValue: _ctx.inventoryDialog.data.is_tax_inclusive,
                    "onUpdate:modelValue": $event => ((_ctx.inventoryDialog.data.is_tax_inclusive) = $event),
                    label: "Tax Inclusive (Applies to all products)"
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_tooltip, null, {
                        default: _withCtx(() => [...(_cache[2] || (_cache[2] = [
                          _createElementVNode("span", { textContent: 'Whether the prices include tax or not.' }, null, -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                  (_ctx.inventoryDialog.data.id)
                    ? (_openBlock(), _createBlock(_component_q_card_section, {
                        key: 0,
                        class: "q-px-none"
                      }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_expansion_item, {
                            "expand-separator": "",
                            label: "Delete Inventory",
                            "header-class": "text-negative"
                          }, {
                            default: _withCtx(() => [
                              _createVNode(_component_q_card, null, {
                                default: _withCtx(() => [
                                  _createVNode(_component_q_card_section, null, {
                                    default: _withCtx(() => [...(_cache[3] || (_cache[3] = [
                                      _createElementVNode("div", { class: "text-subtitle2 q-mt-sm" }, " Deleting this inventory will remove all its items and cannot be undone. Please proceed with caution. ", -1 /* CACHED */)
                                    ]))]),
                                    _: 1 /* STABLE */
                                  }),
                                  _createVNode(_component_q_card_actions, { align: "center" }, {
                                    default: _withCtx(() => [
                                      _createVNode(_component_q_btn, {
                                        unelevated: "",
                                        color: "negative",
                                        label: "Delete Inventory",
                                        onClick: $event => (_ctx.deleteInventory(_ctx.inventoryDialog.data.id))
                                      }, null, 8 /* PROPS */, ["onClick"])
                                    ]),
                                    _: 1 /* STABLE */
                                  })
                                ]),
                                _: 1 /* STABLE */
                              })
                            ]),
                            _: 1 /* STABLE */
                          })
                        ]),
                        _: 1 /* STABLE */
                      }))
                    : _createCommentVNode("v-if", true),
                  _createVNode(_component_q_card_actions, {
                    class: "q-mt-lg",
                    align: "between"
                  }, {
                    default: _withCtx(() => [
                      _withDirectives((_openBlock(), _createBlock(_component_q_btn, {
                        flat: "",
                        color: "grey"
                      }, {
                        default: _withCtx(() => [...(_cache[4] || (_cache[4] = [
                          _createTextVNode("Cancel", -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      })), [
                        [_directive_close_popup]
                      ]),
                      (_ctx.inventoryDialog.data.id)
                        ? (_openBlock(), _createBlock(_component_q_btn, {
                            key: 0,
                            unelevated: "",
                            color: "primary",
                            type: "button",
                            onClick: _ctx.submitInventoryData,
                            disable: _ctx.createOrUpdateDisabled()
                          }, {
                            default: _withCtx(() => [...(_cache[5] || (_cache[5] = [
                              _createTextVNode("Update Inventory", -1 /* CACHED */)
                            ]))]),
                            _: 1 /* STABLE */
                          }, 8 /* PROPS */, ["onClick", "disable"]))
                        : (_openBlock(), _createBlock(_component_q_btn, {
                            key: 1,
                            unelevated: "",
                            color: "primary",
                            disable: _ctx.createOrUpdateDisabled(),
                            type: "button",
                            onClick: _ctx.submitInventoryData
                          }, {
                            default: _withCtx(() => [...(_cache[6] || (_cache[6] = [
                              _createTextVNode("Create Inventory", -1 /* CACHED */)
                            ]))]),
                            _: 1 /* STABLE */
                          }, 8 /* PROPS */, ["disable", "onClick"]))
                    ]),
                    _: 1 /* STABLE */
                  })
                ])
              ]),
              _: 1 /* STABLE */
            })
          ]),
          _: 1 /* STABLE */
        }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "onHide"]))
      : _createCommentVNode("v-if", true),
    _createCommentVNode(" TODO: Make the whole dialog a component "),
    (_ctx.itemDialog)
      ? (_openBlock(), _createBlock(_component_q_dialog, {
          key: 1,
          modelValue: _ctx.itemDialog.show,
          "onUpdate:modelValue": $event => ((_ctx.itemDialog.show) = $event),
          persistent: "",
          maximized: "",
          "transition-show": "slide-up",
          "transition-hide": "slide-down",
          onHide: _ctx.closeItemDialog
        }, {
          default: _withCtx(() => [
            _createVNode(_component_q_card, { class: "" }, {
              default: _withCtx(() => [
                _createVNode(_component_q_bar, { class: "q-mb-md" }, {
                  default: _withCtx(() => [
                    _createElementVNode("span", {
                      textContent: _toDisplayString(_ctx.itemDialog.data.id ? 'Edit Item' : 'Create Item')
                    }, null, 8 /* PROPS */, _hoisted_2),
                    _createVNode(_component_q_space),
                    _withDirectives((_openBlock(), _createBlock(_component_q_btn, {
                      dense: "",
                      flat: "",
                      icon: "close",
                      disable: _ctx.itemDialog.saving
                    }, {
                      default: _withCtx(() => [
                        _createVNode(_component_q_tooltip, { class: "bg-white text-primary" }, {
                          default: _withCtx(() => [...(_cache[7] || (_cache[7] = [
                            _createTextVNode("Close", -1 /* CACHED */)
                          ]))]),
                          _: 1 /* STABLE */
                        })
                      ]),
                      _: 1 /* STABLE */
                    }, 8 /* PROPS */, ["disable"])), [
                      [_directive_close_popup]
                    ])
                  ]),
                  _: 1 /* STABLE */
                }),
                _createElementVNode("div", {
                  class: _normalizeClass(["q-pa-md q-col-gutter-md", {'q-mx-auto': _ctx.$q.screen.gt.sm}]),
                  "data-layout": "owner-form"
                }, [
                  _createVNode(_component_separator_text, { text: "Identify" }),
                  _createElementVNode("div", _hoisted_3, [
                    _createElementVNode("div", _hoisted_4, [
                      _createVNode(_component_q_input, {
                        filled: "",
                        dense: "",
                        modelValue: _ctx.itemDialog.data.name,
                        "onUpdate:modelValue": $event => ((_ctx.itemDialog.data.name) = $event),
                        modelModifiers: { trim: true },
                        label: "Name *",
                        placeholder: "Item Name"
                      }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                      _createVNode(_component_q_input, {
                        filled: "",
                        dense: "",
                        modelValue: _ctx.itemDialog.data.description,
                        "onUpdate:modelValue": $event => ((_ctx.itemDialog.data.description) = $event),
                        modelModifiers: { trim: true },
                        label: "Description",
                        class: "q-mt-xs",
                        autogrow: "",
                        placeholder: "Detailed description of the item"
                      }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    _createElementVNode("div", _hoisted_5, [
                      _createElementVNode("div", _hoisted_6, [
                        _createVNode(_component_photo_gallery_form, {
                          inert: _ctx.itemDialog.saving || undefined,
                          modelValue: _ctx.itemDialog.gallery,
                          "onUpdate:modelValue": $event => ((_ctx.itemDialog.gallery) = $event),
                          max: 5,
                          label: "Item Photos (Optional)",
                          hint: "Upload images to the item."
                        }, null, 8 /* PROPS */, ["inert", "modelValue", "onUpdate:modelValue"]),
                        _createVNode(_component_q_checkbox, {
                          modelValue: _ctx.itemDialog.publish,
                          "onUpdate:modelValue": $event => ((_ctx.itemDialog.publish) = $event),
                          disable: _ctx.itemDialog.saving,
                          label: "Make new uploads public in LNbits Assets"
                        }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "disable"]),
                        _cache[8] || (_cache[8] = _createElementVNode("div", { class: "text-caption" }, "Private photos are visible only to you. Anyone with a public photo link can view it.", -1 /* CACHED */))
                      ])
                    ])
                  ]),
                  _createVNode(_component_separator_text, { text: "Pricing" }),
                  _createElementVNode("div", _hoisted_7, [
                    _createElementVNode("div", _hoisted_8, [
                      _createVNode(_component_q_input, {
                        filled: "",
                        dense: "",
                        modelValue: _ctx.itemDialog.data.price,
                        "onUpdate:modelValue": $event => ((_ctx.itemDialog.data.price) = $event),
                        modelModifiers: { number: true },
                        min: 0,
                        type: 'number',
                        step: _ctx.allowCurrencyDecimals ? '0.01' : '1',
                        placeholder: _ctx.checkIsSat(_ctx.itemDialog.currency) ? '0' : '0.00',
                        label: `Price (${_ctx.itemDialog.currency}) *`,
                        hint: "How much you want to sell this item for.",
                        "input-class": "text-right"
                      }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "step", "placeholder", "label"])
                    ]),
                    _createElementVNode("div", _hoisted_9, [
                      _createVNode(_component_q_input, {
                        filled: "",
                        dense: "",
                        modelValue: _ctx.itemDialog.data.unit_cost,
                        "onUpdate:modelValue": $event => ((_ctx.itemDialog.data.unit_cost) = $event),
                        modelModifiers: { number: true },
                        min: 0,
                        type: 'number',
                        step: _ctx.allowCurrencyDecimals ? '0.01' : '1',
                        placeholder: _ctx.checkIsSat(_ctx.itemDialog.currency) ? '0' : '0.00',
                        label: `Unit Cost (${_ctx.itemDialog.currency}) *`,
                        hint: "Your cost per unit",
                        "input-class": "text-right"
                      }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "step", "placeholder", "label"])
                    ]),
                    _createElementVNode("div", _hoisted_10, [
                      _createVNode(_component_q_input, {
                        filled: "",
                        dense: "",
                        modelValue: _ctx.itemDialog.data.discount,
                        "onUpdate:modelValue": $event => ((_ctx.itemDialog.data.discount) = $event),
                        modelModifiers: { number: true },
                        label: "Discount (0-100 %)",
                        step: "0.01",
                        min: "0",
                        max: "100",
                        hint: "Overrides the inventory's default discount."
                      }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    _createElementVNode("div", _hoisted_11, [
                      _createVNode(_component_q_input, {
                        filled: "",
                        dense: "",
                        modelValue: _ctx.itemDialog.data.tax_rate,
                        "onUpdate:modelValue": $event => ((_ctx.itemDialog.data.tax_rate) = $event),
                        modelModifiers: { number: true },
                        label: "Tax Rate (0-100 %)",
                        step: "0.01",
                        min: "0",
                        max: "100",
                        hint: "Overrides the inventory's default tax rate."
                      }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                    ])
                  ]),
                  _createVNode(_component_separator_text, { text: "Inventory" }),
                  _createElementVNode("div", _hoisted_12, [
                    _createElementVNode("div", _hoisted_13, [
                      _createVNode(_component_q_input, {
                        filled: "",
                        dense: "",
                        modelValue: _ctx.itemDialog.data.sku,
                        "onUpdate:modelValue": $event => ((_ctx.itemDialog.data.sku) = $event),
                        modelModifiers: { trim: true },
                        label: "SKU",
                        placeholder: "Stock Keeping Unit"
                      }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    _createElementVNode("div", _hoisted_14, [
                      _createVNode(_component_q_input, {
                        filled: "",
                        dense: "",
                        modelValue: _ctx.itemDialog.data.quantity_in_stock,
                        "onUpdate:modelValue": $event => ((_ctx.itemDialog.data.quantity_in_stock) = $event),
                        modelModifiers: { number: true },
                        min: "0",
                        type: "number",
                        label: "Stock Quantity",
                        placeholder: "How many items you have in stock."
                      }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    _createElementVNode("div", _hoisted_15, [
                      _createVNode(_component_q_input, {
                        filled: "",
                        dense: "",
                        modelValue: _ctx.itemDialog.data.reorder_threshold,
                        "onUpdate:modelValue": $event => ((_ctx.itemDialog.data.reorder_threshold) = $event),
                        modelModifiers: { number: true },
                        type: "number",
                        min: "0",
                        label: "Reorder Threshold",
                        hint: "The minimum stock level before reordering."
                      }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    _createElementVNode("div", _hoisted_16, [
                      _createVNode(_component_q_input, {
                        filled: "",
                        dense: "",
                        modelValue: _ctx.itemDialog.data.weight_grams,
                        "onUpdate:modelValue": $event => ((_ctx.itemDialog.data.weight_grams) = $event),
                        modelModifiers: { number: true },
                        type: "number",
                        min: "0",
                        label: "Weight (g)",
                        hint: "Optional weight in grams."
                      }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                    ])
                  ]),
                  _createElementVNode("div", _hoisted_17, [
                    _createElementVNode("div", _hoisted_18, [
                      _createVNode(_component_q_input, {
                        filled: "",
                        dense: "",
                        modelValue: _ctx.itemDialog.data.external_id,
                        "onUpdate:modelValue": $event => ((_ctx.itemDialog.data.external_id) = $event),
                        modelModifiers: { trim: true },
                        label: "External ID",
                        hint: "External reference"
                      }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    _createElementVNode("div", _hoisted_19, [
                      _createVNode(_component_q_select, {
                        filled: "",
                        dense: "",
                        multiple: "",
                        "use-chips": "",
                        color: "primary",
                        options: _ctx.inventory.tags,
                        modelValue: _ctx.itemDialog.data.tags,
                        "onUpdate:modelValue": $event => ((_ctx.itemDialog.data.tags) = $event),
                        label: "Tags",
                        hint: "Select tags for this item"
                      }, null, 8 /* PROPS */, ["options", "modelValue", "onUpdate:modelValue"])
                    ]),
                    _createElementVNode("div", _hoisted_20, [
                      _createVNode(_component_q_select, {
                        filled: "",
                        dense: "",
                        multiple: "",
                        "use-chips": "",
                        color: "negative",
                        options: _ctx.inventory.omit_tags || [],
                        modelValue: _ctx.itemDialog.data.omit_tags,
                        "onUpdate:modelValue": $event => ((_ctx.itemDialog.data.omit_tags) = $event),
                        label: "Omit Tags",
                        hint: "Select exclusion tags for this item"
                      }, null, 8 /* PROPS */, ["options", "modelValue", "onUpdate:modelValue"])
                    ])
                  ]),
                  _createVNode(_component_q_input, {
                    type: "textarea",
                    filled: "",
                    dense: "",
                    modelValue: _ctx.itemDialog.data.internal_note,
                    "onUpdate:modelValue": $event => ((_ctx.itemDialog.data.internal_note) = $event),
                    modelModifiers: { trim: true },
                    label: "Notes"
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                  (_ctx.itemDialog.data.id)
                    ? (_openBlock(), _createBlock(_component_q_toggle, {
                        key: 0,
                        modelValue: _ctx.itemDialog.data.is_active,
                        "onUpdate:modelValue": $event => ((_ctx.itemDialog.data.is_active) = $event),
                        label: "Is Active"
                      }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]))
                    : _createCommentVNode("v-if", true),
                  _createVNode(_component_q_card_actions, {
                    class: "q-mt-lg",
                    align: "between"
                  }, {
                    default: _withCtx(() => [
                      _withDirectives((_openBlock(), _createBlock(_component_q_btn, {
                        disable: _ctx.itemDialog.saving,
                        flat: "",
                        color: "grey"
                      }, {
                        default: _withCtx(() => [...(_cache[9] || (_cache[9] = [
                          _createTextVNode("Cancel", -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      }, 8 /* PROPS */, ["disable"])), [
                        [_directive_close_popup]
                      ]),
                      _createVNode(_component_q_btn, {
                        unelevated: "",
                        color: "primary",
                        type: "button",
                        onClick: _ctx.submitItemData,
                        loading: _ctx.itemDialog.saving,
                        label: _ctx.itemDialog.data.id ? 'Update Item' : 'Create Item',
                        disable: !_ctx.itemDialog.data.name || !_ctx.itemDialog.data.price
                      }, null, 8 /* PROPS */, ["onClick", "loading", "label", "disable"])
                    ]),
                    _: 1 /* STABLE */
                  })
                ], 2 /* CLASS */)
              ]),
              _: 1 /* STABLE */
            })
          ]),
          _: 1 /* STABLE */
        }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "onHide"]))
      : _createCommentVNode("v-if", true),
    (_ctx.managerDialog)
      ? (_openBlock(), _createBlock(_component_q_dialog, {
          key: 2,
          modelValue: _ctx.managerDialog.show,
          "onUpdate:modelValue": $event => ((_ctx.managerDialog.show) = $event),
          position: "top",
          onHide: _ctx.closeManagerDialog
        }, {
          default: _withCtx(() => [
            _createVNode(_component_q_card, {
              class: "q-pa-lg q-pt-xl",
              "data-layout": "owner-dialog"
            }, {
              default: _withCtx(() => [
                _createElementVNode("div", _hoisted_21, [
                  _createVNode(_component_q_input, {
                    filled: "",
                    dense: "",
                    modelValue: _ctx.managerDialog.data.name,
                    "onUpdate:modelValue": $event => ((_ctx.managerDialog.data.name) = $event),
                    modelModifiers: { trim: true },
                    label: "Manager Name *",
                    hint: "Manager identifier for your reference"
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                  _createVNode(_component_q_input, {
                    filled: "",
                    dense: "",
                    modelValue: _ctx.managerDialog.data.email,
                    "onUpdate:modelValue": $event => ((_ctx.managerDialog.data.email) = $event),
                    modelModifiers: { trim: true },
                    label: "Manager Email (Optional)"
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                  _createVNode(_component_q_card_actions, {
                    class: "q-mt-lg",
                    align: "between"
                  }, {
                    default: _withCtx(() => [
                      _withDirectives((_openBlock(), _createBlock(_component_q_btn, {
                        flat: "",
                        color: "grey"
                      }, {
                        default: _withCtx(() => [...(_cache[10] || (_cache[10] = [
                          _createTextVNode("Cancel", -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      })), [
                        [_directive_close_popup]
                      ]),
                      (_ctx.managerDialog.data.id)
                        ? (_openBlock(), _createBlock(_component_q_btn, {
                            key: 0,
                            unelevated: "",
                            color: "primary",
                            type: "button",
                            onClick: _ctx.submitManagerData,
                            disable: !_ctx.managerDialog.data.name
                          }, {
                            default: _withCtx(() => [...(_cache[11] || (_cache[11] = [
                              _createTextVNode("Update Manager", -1 /* CACHED */)
                            ]))]),
                            _: 1 /* STABLE */
                          }, 8 /* PROPS */, ["onClick", "disable"]))
                        : (_openBlock(), _createBlock(_component_q_btn, {
                            key: 1,
                            unelevated: "",
                            color: "primary",
                            disable: !_ctx.managerDialog.data.name,
                            type: "button",
                            onClick: _ctx.submitManagerData
                          }, {
                            default: _withCtx(() => [...(_cache[12] || (_cache[12] = [
                              _createTextVNode("Create Manager", -1 /* CACHED */)
                            ]))]),
                            _: 1 /* STABLE */
                          }, 8 /* PROPS */, ["disable", "onClick"]))
                    ]),
                    _: 1 /* STABLE */
                  })
                ])
              ]),
              _: 1 /* STABLE */
            })
          ]),
          _: 1 /* STABLE */
        }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "onHide"]))
      : _createCommentVNode("v-if", true),
    _createElementVNode("div", _hoisted_22, [
      _createVNode(_component_q_separator, { class: "q-my-md" }),
      _createCommentVNode(" <h5 class=\"q-mb-lg\"><span v-text=\"inventory.name\"></span></h5> "),
      _createVNode(_component_q_toolbar, { class: "q-pb-lg q-px-none" }, {
        default: _withCtx(() => [
          _createVNode(_component_q_btn_toggle, {
            modelValue: _ctx.tab,
            "onUpdate:modelValue": $event => ((_ctx.tab) = $event),
            flat: "",
            stretch: "",
            "toggle-color": "primary",
            options: _ctx.tabOptions
          }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "options"]),
          _createVNode(_component_q_space),
          _createVNode(_component_q_btn, {
            flat: "",
            color: "grey-6",
            icon: "settings",
            class: _normalizeClass({'wiggle-settings': !_ctx.inventory}),
            onClick: $event => (_ctx.showInventoryDialog(_ctx.inventory && _ctx.inventory.id))
          }, null, 8 /* PROPS */, ["class", "onClick"])
        ]),
        _: 1 /* STABLE */
      }),
      (_ctx.tab === 'items')
        ? (_openBlock(), _createElementBlock("section", _hoisted_23, [
            _createVNode(_component_q_toolbar, { class: "q-mb-md q-px-none" }, {
              default: _withCtx(() => [
                _createVNode(_component_q_btn, {
                  color: "primary",
                  label: "Add Item",
                  disable: !_ctx.inventory,
                  onClick: $event => (_ctx.showItemDialog())
                }, null, 8 /* PROPS */, ["disable", "onClick"]),
                _createVNode(_component_q_btn, {
                  flat: "",
                  color: "grey-6",
                  class: "q-ml-md"
                }, {
                  default: _withCtx(() => [
                    _createVNode(_component_q_icon, {
                      name: _ctx.itemGrid ? 'view_list' : 'grid_view',
                      onClick: _ctx.toggleItemView
                    }, null, 8 /* PROPS */, ["name", "onClick"]),
                    _createVNode(_component_q_tooltip, null, {
                      default: _withCtx(() => [
                        _createElementVNode("span", {
                          textContent: _toDisplayString(_ctx.itemGrid ? 'Switch to List View' : 'Switch to Grid View')
                        }, null, 8 /* PROPS */, _hoisted_24)
                      ]),
                      _: 1 /* STABLE */
                    })
                  ]),
                  _: 1 /* STABLE */
                }),
                _createVNode(_component_q_space),
                _createVNode(_component_q_input, {
                  standout: "",
                  dense: "",
                  debounce: "300",
                  color: "primary",
                  modelValue: _ctx.itemsTable.search,
                  "onUpdate:modelValue": $event => ((_ctx.itemsTable.search) = $event),
                  onKeyup: _withKeys(_ctx.getItemsPaginated, ["enter"])
                }, {
                  append: _withCtx(() => [
                    _createVNode(_component_q_icon, { name: "search" })
                  ]),
                  _: 1 /* STABLE */
                }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "onKeyup"])
              ]),
              _: 1 /* STABLE */
            }),
            (_ctx.inventoryLoaded && !_ctx.items.length && !_ctx.loadingItems)
              ? (_openBlock(), _createElementBlock("div", _hoisted_25, [
                  _createVNode(_component_q_card, { class: "q-my-xl q-pa-lg" }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_card_section, { class: "text-center" }, {
                        default: _withCtx(() => [
                          _createElementVNode("div", {
                            class: "text-h6",
                            textContent: _toDisplayString(_ctx.inventory ? 'No items yet...' : 'Before you can add items please complete the inventory settings.')
                          }, null, 8 /* PROPS */, _hoisted_26),
                          (_ctx.inventory)
                            ? (_openBlock(), _createElementBlock("div", _hoisted_27, " You haven't created any items yet. Click the button below to get started. "))
                            : _createCommentVNode("v-if", true)
                        ]),
                        _: 1 /* STABLE */
                      }),
                      _createVNode(_component_q_card_actions, { align: "center" }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_btn, {
                            color: "primary",
                            label: "Add Item",
                            disable: !_ctx.inventory,
                            onClick: $event => (_ctx.showItemDialog())
                          }, null, 8 /* PROPS */, ["disable", "onClick"])
                        ]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  })
                ]))
              : _createCommentVNode("v-if", true),
            (_ctx.itemGrid)
              ? (_openBlock(), _createElementBlock(_Fragment, { key: 1 }, [
                  _createElementVNode("div", _hoisted_28, [
                    _createElementVNode("div", _hoisted_29, [
                      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.items, (item) => {
                        return (_openBlock(), _createElementBlock("div", {
                          class: "col-12 col-sm-6 col-md-4 col-lg-2 items-stretch",
                          key: item.id
                        }, [
                          _createVNode(_component_item_card, {
                            item: item,
                            currency: _ctx.inventory ? _ctx.inventory.currency : _ctx.openInventoryCurrency,
                            onEdit: $event => (_ctx.showItemDialog(item.id)),
                            onDelete: $event => (_ctx.deleteItem(item.id))
                          }, null, 8 /* PROPS */, ["item", "currency", "onEdit", "onDelete"])
                        ]))
                      }), 128 /* KEYED_FRAGMENT */))
                    ])
                  ]),
                  (_ctx.items.length)
                    ? (_openBlock(), _createBlock(_component_q_card_actions, {
                        key: 0,
                        class: "bg-transparent absolute-bottom",
                        align: "center"
                      }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_pagination, {
                            modelValue: _ctx.itemsTable.pagination.page,
                            "onUpdate:modelValue": [$event => ((_ctx.itemsTable.pagination.page) = $event), _ctx.itemsTabPagination],
                            min: 1,
                            max: Math.ceil(_ctx.itemsTable.pagination.rowsNumber / _ctx.itemsTable.pagination.rowsPerPage),
                            input: true,
                            "input-class": "text-accent",
                            "boundary-links": ""
                          }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "max"])
                        ]),
                        _: 1 /* STABLE */
                      }))
                    : _createCommentVNode("v-if", true)
                ], 64 /* STABLE_FRAGMENT */))
              : (_openBlock(), _createElementBlock(_Fragment, { key: 2 }, [
                  (_ctx.items.length)
                    ? (_openBlock(), _createBlock(_component_q_card, {
                        key: 0,
                        class: "q-pa-lg"
                      }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_table, {
                            flat: "",
                            bordered: "",
                            title: "Items",
                            rows: _ctx.items,
                            columns: _ctx.itemsTable.columns,
                            "row-key": "id",
                            pagination: _ctx.itemsTable.pagination,
                            "onUpdate:pagination": $event => ((_ctx.itemsTable.pagination) = $event),
                            onRequest: _ctx.getItemsPaginated,
                            loading: _ctx.loadingItems,
                            "no-data-label": "No items yet...",
                            "no-results-label": "No results found"
                          }, {
                            header: _withCtx((props) => [
                              _createVNode(_component_q_tr, { props: props }, {
                                default: _withCtx(() => [
                                  _createVNode(_component_q_th, { "auto-width": "" }),
                                  (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(props.cols, (col) => {
                                    return (_openBlock(), _createBlock(_component_q_th, {
                                      key: col.name,
                                      props: props
                                    }, {
                                      default: _withCtx(() => [
                                        _createElementVNode("span", {
                                          textContent: _toDisplayString(col.label)
                                        }, null, 8 /* PROPS */, _hoisted_30)
                                      ]),
                                      _: 2 /* DYNAMIC */
                                    }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"]))
                                  }), 128 /* KEYED_FRAGMENT */))
                                ]),
                                _: 2 /* DYNAMIC */
                              }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"])
                            ]),
                            "body-cell-tags": _withCtx((props) => [
                              _createVNode(_component_q_td, { props: props }, {
                                default: _withCtx(() => [
                                  (props.row.tags && props.row.tags.length)
                                    ? (_openBlock(true), _createElementBlock(_Fragment, { key: 0 }, _renderList(props.row.tags, (tag) => {
                                        return (_openBlock(), _createBlock(_component_q_chip, {
                                          key: tag,
                                          dense: "",
                                          color: "primary",
                                          "text-color": "white",
                                          class: "q-mr-xs q-mb-xs"
                                        }, {
                                          default: _withCtx(() => [
                                            _createTextVNode(_toDisplayString(tag), 1 /* TEXT */)
                                          ]),
                                          _: 2 /* DYNAMIC */
                                        }, 1024 /* DYNAMIC_SLOTS */))
                                      }), 128 /* KEYED_FRAGMENT */))
                                    : (_openBlock(), _createElementBlock("span", _hoisted_31, "-"))
                                ]),
                                _: 2 /* DYNAMIC */
                              }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"])
                            ]),
                            "body-cell-omit_tags": _withCtx((props) => [
                              _createVNode(_component_q_td, { props: props }, {
                                default: _withCtx(() => [
                                  (props.row.omit_tags && props.row.omit_tags.length)
                                    ? (_openBlock(true), _createElementBlock(_Fragment, { key: 0 }, _renderList(props.row.omit_tags, (tag) => {
                                        return (_openBlock(), _createBlock(_component_q_chip, {
                                          key: tag,
                                          dense: "",
                                          color: "negative",
                                          "text-color": "white",
                                          class: "q-mr-xs q-mb-xs bg-negative text-white"
                                        }, {
                                          default: _withCtx(() => [
                                            _createTextVNode(_toDisplayString(tag), 1 /* TEXT */)
                                          ]),
                                          _: 2 /* DYNAMIC */
                                        }, 1024 /* DYNAMIC_SLOTS */))
                                      }), 128 /* KEYED_FRAGMENT */))
                                    : (_openBlock(), _createElementBlock("span", _hoisted_32, "-"))
                                ]),
                                _: 2 /* DYNAMIC */
                              }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"])
                            ]),
                            body: _withCtx((props) => [
                              _createVNode(_component_q_tr, { props: props }, {
                                default: _withCtx(() => [
                                  _createVNode(_component_q_td, {
                                    "auto-width": "",
                                    class: "q-gutter-x-sm"
                                  }, {
                                    default: _withCtx(() => [
                                      _createVNode(_component_q_btn, {
                                        flat: "",
                                        unlevated: "",
                                        size: "sm",
                                        padding: "md",
                                        color: "grey-6",
                                        dense: "",
                                        onClick: $event => (_ctx.deleteItem(props.row.id)),
                                        icon: "delete"
                                      }, null, 8 /* PROPS */, ["onClick"]),
                                      _createVNode(_component_q_btn, {
                                        flat: "",
                                        unlevated: "",
                                        size: "sm",
                                        padding: "md",
                                        color: "grey-6",
                                        dense: "",
                                        onClick: $event => (_ctx.showItemDialog(props.row.id)),
                                        icon: "edit"
                                      }, null, 8 /* PROPS */, ["onClick"])
                                    ]),
                                    _: 2 /* DYNAMIC */
                                  }, 1024 /* DYNAMIC_SLOTS */),
                                  (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(props.cols, (col) => {
                                    return (_openBlock(), _createBlock(_component_q_td, {
                                      key: col.name,
                                      props: props
                                    }, {
                                      default: _withCtx(() => [
                                        (
                      col.name === 'tags' &&
                      (Array.isArray(props.row.tags)
                        ? props.row.tags.length
                        : !!(props.row.tags || '').length)
                    )
                                          ? (_openBlock(true), _createElementBlock(_Fragment, { key: 0 }, _renderList((Array.isArray(props.row.tags) ? props.row.tags : (props.row.tags || '').split(',')), (tag) => {
                                              return (_openBlock(), _createBlock(_component_q_chip, {
                                                key: tag,
                                                dense: "",
                                                color: "primary",
                                                "text-color": "white",
                                                class: "q-mr-xs q-mb-xs"
                                              }, {
                                                default: _withCtx(() => [
                                                  _createElementVNode("span", {
                                                    textContent: _toDisplayString(tag)
                                                  }, null, 8 /* PROPS */, _hoisted_33)
                                                ]),
                                                _: 2 /* DYNAMIC */
                                              }, 1024 /* DYNAMIC_SLOTS */))
                                            }), 128 /* KEYED_FRAGMENT */))
                                          : (
                      col.name === 'omit_tags' &&
                      (Array.isArray(props.row.omit_tags)
                        ? props.row.omit_tags.length
                        : !!(props.row.omit_tags || '').length)
                    )
                                            ? (_openBlock(true), _createElementBlock(_Fragment, { key: 1 }, _renderList((Array.isArray(props.row.omit_tags) ? props.row.omit_tags : (props.row.omit_tags || '').split(',')), (tag) => {
                                                return (_openBlock(), _createBlock(_component_q_chip, {
                                                  key: tag,
                                                  dense: "",
                                                  color: "negative",
                                                  "text-color": "white",
                                                  class: "q-mr-xs q-mb-xs bg-negative text-white"
                                                }, {
                                                  default: _withCtx(() => [
                                                    _createElementVNode("span", {
                                                      textContent: _toDisplayString(tag)
                                                    }, null, 8 /* PROPS */, _hoisted_34)
                                                  ]),
                                                  _: 2 /* DYNAMIC */
                                                }, 1024 /* DYNAMIC_SLOTS */))
                                              }), 128 /* KEYED_FRAGMENT */))
                                            : (_openBlock(), _createElementBlock("span", {
                                                key: 2,
                                                textContent: _toDisplayString(col.value)
                                              }, null, 8 /* PROPS */, _hoisted_35))
                                      ]),
                                      _: 2 /* DYNAMIC */
                                    }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"]))
                                  }), 128 /* KEYED_FRAGMENT */))
                                ]),
                                _: 2 /* DYNAMIC */
                              }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"])
                            ]),
                            _: 1 /* STABLE */
                          }, 8 /* PROPS */, ["rows", "columns", "pagination", "onUpdate:pagination", "onRequest", "loading"])
                        ]),
                        _: 1 /* STABLE */
                      }))
                    : _createCommentVNode("v-if", true)
                ], 64 /* STABLE_FRAGMENT */))
          ]))
        : _createCommentVNode("v-if", true),
      (_ctx.tab === 'managers')
        ? (_openBlock(), _createElementBlock("section", _hoisted_36, [
            _createVNode(_component_q_toolbar, { class: "q-mb-md q-px-none" }, {
              default: _withCtx(() => [
                _createVNode(_component_q_btn, {
                  color: "primary",
                  label: "Add Manager",
                  onClick: $event => (_ctx.managerDialog.show = true)
                }, null, 8 /* PROPS */, ["onClick"])
              ]),
              _: 1 /* STABLE */
            }),
            _createElementVNode("div", _hoisted_37, [
              _createVNode(_component_q_list, {
                bordered: "",
                class: "col-12 rounded-borders"
              }, {
                default: _withCtx(() => [
                  (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.managers, (manager) => {
                    return (_openBlock(), _createBlock(_component_q_expansion_item, {
                      key: manager.id,
                      "expand-separator": "",
                      icon: "perm_identity",
                      label: manager.name,
                      caption: manager.email,
                      onShow: $event => (_ctx.getManagerItems(manager.id))
                    }, {
                      default: _withCtx(() => [
                        _createVNode(_component_q_card, null, {
                          default: _withCtx(() => [
                            _createVNode(_component_q_card_section, null, {
                              default: _withCtx(() => [
                                _createElementVNode("div", _hoisted_38, [
                                  _createElementVNode("div", _hoisted_39, [
                                    _createVNode(_component_q_btn, {
                                      color: "primary",
                                      label: "Dashboard",
                                      onClick: $event => (_ctx.openManager(manager))
                                    }, null, 8 /* PROPS */, ["onClick"]),
                                    _createVNode(_component_q_select, {
                                      dense: "",
                                      filled: "",
                                      multiple: "",
                                      "use-chips": "",
                                      options: _ctx.inventory?.tags || [],
                                      modelValue: manager.selectedTags,
                                      "onUpdate:modelValue": [$event => ((manager.selectedTags) = $event), $event => (_ctx.updateManagerTags(manager, $event))],
                                      label: "Allowed tags",
                                      "emit-value": "",
                                      loading: _ctx.managerTagLoading[manager.id] || false,
                                      disable: !_ctx.inventory?.tags?.length,
                                      "data-layout": "small-card"
                                    }, {
                                      prepend: _withCtx(() => [
                                        _createVNode(_component_q_icon, { name: "sell" })
                                      ]),
                                      hint: _withCtx(() => [...(_cache[13] || (_cache[13] = [
                                        _createTextVNode(" Select which tags this manager can access ", -1 /* CACHED */)
                                      ]))]),
                                      _: 1 /* STABLE */
                                    }, 8 /* PROPS */, ["options", "modelValue", "onUpdate:modelValue", "loading", "disable"]),
                                    _createVNode(_component_q_space),
                                    _createElementVNode("div", _hoisted_40, [
                                      _createVNode(_component_q_btn, {
                                        flat: "",
                                        color: "grey-6",
                                        size: "sm",
                                        padding: "md",
                                        icon: "edit",
                                        onClick: $event => (_ctx.showManagerDialog(manager.id))
                                      }, {
                                        default: _withCtx(() => [
                                          _createVNode(_component_q_tooltip, { class: "bg-white text-primary" }, {
                                            default: _withCtx(() => [...(_cache[14] || (_cache[14] = [
                                              _createTextVNode("Edit", -1 /* CACHED */)
                                            ]))]),
                                            _: 1 /* STABLE */
                                          })
                                        ]),
                                        _: 1 /* STABLE */
                                      }, 8 /* PROPS */, ["onClick"]),
                                      _createVNode(_component_q_btn, {
                                        flat: "",
                                        color: "grey-6",
                                        size: "sm",
                                        padding: "md",
                                        icon: "delete",
                                        onClick: $event => (_ctx.deleteManager(manager.id))
                                      }, {
                                        default: _withCtx(() => [
                                          _createVNode(_component_q_tooltip, { class: "bg-white text-primary" }, {
                                            default: _withCtx(() => [...(_cache[15] || (_cache[15] = [
                                              _createTextVNode("Delete", -1 /* CACHED */)
                                            ]))]),
                                            _: 1 /* STABLE */
                                          })
                                        ]),
                                        _: 1 /* STABLE */
                                      }, 8 /* PROPS */, ["onClick"])
                                    ])
                                  ])
                                ])
                              ]),
                              _: 2 /* DYNAMIC */
                            }, 1024 /* DYNAMIC_SLOTS */),
                            _createVNode(_component_q_card_section, null, {
                              default: _withCtx(() => [
                                _createVNode(_component_q_table, {
                                  flat: "",
                                  bordered: "",
                                  title: "Items",
                                  rows: _ctx.items,
                                  columns: _ctx.itemsTable.columns,
                                  "row-key": "id",
                                  pagination: _ctx.itemsTable.pagination,
                                  "onUpdate:pagination": $event => ((_ctx.itemsTable.pagination) = $event),
                                  onRequest: $event => (_ctx.getManagerItems(manager.id)),
                                  loading: _ctx.loadingItems,
                                  "no-data-label": "No items submitted by this manager",
                                  "no-results-label": "No results found"
                                }, {
                                  top: _withCtx(() => [
                                    _createVNode(_component_q_space),
                                    _createVNode(_component_q_input, {
                                      standout: "",
                                      dense: "",
                                      debounce: "300",
                                      color: "primary",
                                      modelValue: _ctx.itemsTable.search,
                                      "onUpdate:modelValue": $event => ((_ctx.itemsTable.search) = $event)
                                    }, {
                                      append: _withCtx(() => [
                                        _createVNode(_component_q_icon, { name: "search" })
                                      ]),
                                      _: 1 /* STABLE */
                                    }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                                  ]),
                                  header: _withCtx((props) => [
                                    _createVNode(_component_q_tr, { props: props }, {
                                      default: _withCtx(() => [
                                        _createVNode(_component_q_th, { "auto-width": "" }),
                                        _createVNode(_component_q_th, { "auto-width": "" }),
                                        (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(props.cols, (col) => {
                                          return (_openBlock(), _createBlock(_component_q_th, {
                                            key: col.name,
                                            props: props,
                                            textContent: _toDisplayString(col.label)
                                          }, null, 8 /* PROPS */, ["props", "textContent"]))
                                        }), 128 /* KEYED_FRAGMENT */))
                                      ]),
                                      _: 2 /* DYNAMIC */
                                    }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"])
                                  ]),
                                  "body-cell-tags": _withCtx((props) => [
                                    _createVNode(_component_q_td, { props: props }, {
                                      default: _withCtx(() => [
                                        (props.row.tags && props.row.tags.length)
                                          ? (_openBlock(true), _createElementBlock(_Fragment, { key: 0 }, _renderList(props.row.tags, (tag) => {
                                              return (_openBlock(), _createBlock(_component_q_chip, {
                                                key: tag,
                                                dense: "",
                                                color: "primary",
                                                "text-color": "white",
                                                class: "q-mr-xs q-mb-xs"
                                              }, {
                                                default: _withCtx(() => [
                                                  _createTextVNode(_toDisplayString(tag), 1 /* TEXT */)
                                                ]),
                                                _: 2 /* DYNAMIC */
                                              }, 1024 /* DYNAMIC_SLOTS */))
                                            }), 128 /* KEYED_FRAGMENT */))
                                          : (_openBlock(), _createElementBlock("span", _hoisted_41, "-"))
                                      ]),
                                      _: 2 /* DYNAMIC */
                                    }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"])
                                  ]),
                                  body: _withCtx((props) => [
                                    _createVNode(_component_q_tr, { props: props }, {
                                      default: _withCtx(() => [
                                        _createVNode(_component_q_td, { "auto-width": "" }, {
                                          default: _withCtx(() => [
                                            _createVNode(_component_q_btn, {
                                              unlevated: "",
                                              size: "sm",
                                              color: "pink",
                                              dense: "",
                                              onClick: $event => (_ctx.deleteItem(props.row.id)),
                                              icon: "delete"
                                            }, null, 8 /* PROPS */, ["onClick"])
                                          ]),
                                          _: 2 /* DYNAMIC */
                                        }, 1024 /* DYNAMIC_SLOTS */),
                                        _createVNode(_component_q_td, { "auto-width": "" }, {
                                          default: _withCtx(() => [
                                            _createVNode(_component_q_btn, {
                                              unlevated: "",
                                              size: "sm",
                                              color: "accent",
                                              dense: "",
                                              onClick: $event => (_ctx.showItemDialog(props.row.id)),
                                              icon: "edit"
                                            }, null, 8 /* PROPS */, ["onClick"])
                                          ]),
                                          _: 2 /* DYNAMIC */
                                        }, 1024 /* DYNAMIC_SLOTS */),
                                        (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(props.cols, (col) => {
                                          return (_openBlock(), _createBlock(_component_q_td, {
                                            key: col.name,
                                            props: props
                                          }, {
                                            default: _withCtx(() => [
                                              (
                            col.name === 'tags' &&
                            (Array.isArray(props.row.tags)
                              ? props.row.tags.length
                              : !!(props.row.tags || '').length)
                          )
                                                ? (_openBlock(true), _createElementBlock(_Fragment, { key: 0 }, _renderList((Array.isArray(props.row.tags) ? props.row.tags : (props.row.tags || '').split(',')), (tag) => {
                                                    return (_openBlock(), _createBlock(_component_q_chip, {
                                                      key: tag,
                                                      dense: "",
                                                      color: "primary",
                                                      "text-color": "white",
                                                      class: "q-mr-xs q-mb-xs"
                                                    }, {
                                                      default: _withCtx(() => [
                                                        _createElementVNode("span", {
                                                          textContent: _toDisplayString(tag)
                                                        }, null, 8 /* PROPS */, _hoisted_42)
                                                      ]),
                                                      _: 2 /* DYNAMIC */
                                                    }, 1024 /* DYNAMIC_SLOTS */))
                                                  }), 128 /* KEYED_FRAGMENT */))
                                                : (_openBlock(), _createElementBlock("span", {
                                                    key: 1,
                                                    textContent: _toDisplayString(col.value)
                                                  }, null, 8 /* PROPS */, _hoisted_43))
                                            ]),
                                            _: 2 /* DYNAMIC */
                                          }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"]))
                                        }), 128 /* KEYED_FRAGMENT */))
                                      ]),
                                      _: 2 /* DYNAMIC */
                                    }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"])
                                  ]),
                                  _: 1 /* STABLE */
                                }, 8 /* PROPS */, ["rows", "columns", "pagination", "onUpdate:pagination", "onRequest", "loading"])
                              ]),
                              _: 2 /* DYNAMIC */
                            }, 1024 /* DYNAMIC_SLOTS */)
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1024 /* DYNAMIC_SLOTS */)
                      ]),
                      _: 2 /* DYNAMIC */
                    }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["label", "caption", "onShow"]))
                  }), 128 /* KEYED_FRAGMENT */))
                ]),
                _: 1 /* STABLE */
              })
            ])
          ]))
        : _createCommentVNode("v-if", true),
      (_ctx.tab === 'orders')
        ? (_openBlock(), _createElementBlock("section", _hoisted_44, [
            _createVNode(_component_q_toolbar, { class: "q-mb-md q-px-none" }, {
              default: _withCtx(() => [
                _createVNode(_component_q_btn, {
                  color: "primary",
                  label: "Refresh Stock Logs",
                  onClick: () => _ctx.getStockLogsPaginated()
                }, null, 8 /* PROPS */, ["onClick"])
              ]),
              _: 1 /* STABLE */
            }),
            (_ctx.logs.length)
              ? (_openBlock(), _createBlock(_component_q_card, {
                  key: 0,
                  class: "q-pa-lg"
                }, {
                  default: _withCtx(() => [
                    _createVNode(_component_q_table, {
                      flat: "",
                      bordered: "",
                      title: "Stock Update Log",
                      rows: _ctx.logs,
                      columns: _ctx.stockLogsTable.columns,
                      "row-key": "id",
                      pagination: _ctx.stockLogsTable.pagination,
                      "onUpdate:pagination": $event => ((_ctx.stockLogsTable.pagination) = $event),
                      onRequest: _ctx.getStockLogsPaginated,
                      loading: _ctx.loadingStockLogs,
                      "no-data-label": "No stock logs yet...",
                      "no-results-label": "No results found"
                    }, {
                      "body-cell-item_id": _withCtx((props) => [
                        _createVNode(_component_q_td, { props: props }, {
                          default: _withCtx(() => [
                            _createElementVNode("a", {
                              href: "#",
                              onClick: _withModifiers($event => (_ctx.showItemDialog(props.row.item_id)), ["prevent"]),
                              class: "text-primary"
                            }, [
                              _createElementVNode("span", {
                                textContent: _toDisplayString(props.row.item_id)
                              }, null, 8 /* PROPS */, _hoisted_46)
                            ], 8 /* PROPS */, _hoisted_45)
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"])
                      ]),
                      _: 1 /* STABLE */
                    }, 8 /* PROPS */, ["rows", "columns", "pagination", "onUpdate:pagination", "onRequest", "loading"])
                  ]),
                  _: 1 /* STABLE */
                }))
              : _createCommentVNode("v-if", true)
          ]))
        : _createCommentVNode("v-if", true),
      (_ctx.tab === 'settings')
        ? (_openBlock(), _createElementBlock("section", _hoisted_47, [
            _createVNode(_component_q_card, { class: "q-pa-lg" }, {
              default: _withCtx(() => [
                _createVNode(_component_q_card_section, { class: "row items-center" }, {
                  default: _withCtx(() => [
                    _createElementVNode("div", _hoisted_48, [
                      _createElementVNode("div", _hoisted_49, [
                        (_ctx.inventory)
                          ? (_openBlock(), _createElementBlock("span", {
                              key: 0,
                              textContent: _toDisplayString(_ctx.inventory.name)
                            }, null, 8 /* PROPS */, _hoisted_50))
                          : (_openBlock(), _createElementBlock("span", _hoisted_51, "Inventory Settings"))
                      ]),
                      _createElementVNode("div", _hoisted_52, [
                        (_ctx.inventory)
                          ? (_openBlock(), _createElementBlock("span", _hoisted_53, [
                              _cache[16] || (_cache[16] = _createTextVNode(" ID: ", -1 /* CACHED */)),
                              _createElementVNode("span", {
                                class: "text-weight-bold",
                                textContent: _toDisplayString(_ctx.inventory.id)
                              }, null, 8 /* PROPS */, _hoisted_54)
                            ]))
                          : _createCommentVNode("v-if", true),
                        (_ctx.inventory)
                          ? (_openBlock(), _createElementBlock("br", _hoisted_55))
                          : _createCommentVNode("v-if", true),
                        (_ctx.inventory)
                          ? (_openBlock(), _createElementBlock("span", _hoisted_56, [
                              _cache[17] || (_cache[17] = _createTextVNode(" Currency: ", -1 /* CACHED */)),
                              _createElementVNode("span", {
                                class: "text-weight-bold",
                                textContent: _toDisplayString(_ctx.inventory.currency)
                              }, null, 8 /* PROPS */, _hoisted_57)
                            ]))
                          : (_openBlock(), _createElementBlock("span", _hoisted_58, "Create your inventory to enable items."))
                      ])
                    ]),
                    _createElementVNode("div", _hoisted_59, [
                      _createVNode(_component_q_btn, {
                        color: "primary",
                        label: _ctx.inventory ? 'Edit Inventory' : 'Create Inventory',
                        onClick: $event => (_ctx.showInventoryDialog(_ctx.inventory?.id))
                      }, null, 8 /* PROPS */, ["label", "onClick"])
                    ])
                  ]),
                  _: 1 /* STABLE */
                })
              ]),
              _: 1 /* STABLE */
            }),
            _createVNode(_component_q_card, { class: "q-pa-lg q-mt-md" }, {
              default: _withCtx(() => [
                _createVNode(_component_q_card_section, { class: "row items-center" }, {
                  default: _withCtx(() => [
                    _cache[18] || (_cache[18] = _createElementVNode("div", { class: "col" }, [
                      _createElementVNode("div", { class: "text-h6" }, "Import / Export Items"),
                      _createElementVNode("div", { class: "text-subtitle2" }, " Export your items as JSON or import them into this inventory. ")
                    ], -1 /* CACHED */)),
                    _createElementVNode("div", _hoisted_60, [
                      _createVNode(_component_q_btn, {
                        outline: "",
                        color: "primary",
                        label: "Export Items (JSON)",
                        disable: !_ctx.inventory,
                        loading: _ctx.exportingItems,
                        onClick: _ctx.exportItems
                      }, null, 8 /* PROPS */, ["disable", "loading", "onClick"]),
                      _createVNode(_component_q_btn, {
                        color: "primary",
                        label: "Import Items",
                        disable: !_ctx.inventory,
                        loading: _ctx.importingItems,
                        onClick: _ctx.triggerImportItems
                      }, null, 8 /* PROPS */, ["disable", "loading", "onClick"]),
                      _createElementVNode("input", {
                        ref: "importItemsInput",
                        type: "file",
                        accept: "application/json",
                        "data-layout": "import-file",
                        onChange: _ctx.handleImportFile
                      }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_61)
                    ])
                  ]),
                  _: 1 /* STABLE */
                })
              ]),
              _: 1 /* STABLE */
            })
          ]))
        : _createCommentVNode("v-if", true)
    ])
  ]))
}
})()
const publicView = (()=>{
const { createTextVNode: _createTextVNode, resolveComponent: _resolveComponent, withCtx: _withCtx, createVNode: _createVNode, createElementVNode: _createElementVNode, toDisplayString: _toDisplayString, openBlock: _openBlock, createElementBlock: _createElementBlock, createCommentVNode: _createCommentVNode, createBlock: _createBlock, resolveDirective: _resolveDirective, withDirectives: _withDirectives, normalizeClass: _normalizeClass } = Vue

const _hoisted_1 = { class: "row justify-center" }
const _hoisted_2 = { class: "col-12" }
const _hoisted_3 = { class: "row items-center q-gutter-xs q-px-xs q-pt-xs full-width" }
const _hoisted_4 = ["textContent"]
const _hoisted_5 = ["textContent"]
const _hoisted_6 = { class: "row items-center no-wrap q-gutter-sm" }
const _hoisted_7 = { class: "q-gutter-md" }
const _hoisted_8 = ["textContent"]
const _hoisted_9 = { class: "row q-col-gutter-md" }
const _hoisted_10 = { class: "col-12 col-sm-6" }
const _hoisted_11 = { class: "col-12 col-sm-6" }
const _hoisted_12 = { class: "col-12 col-md-6" }
const _hoisted_13 = { class: "row q-col-gutter-md" }
const _hoisted_14 = { class: "col-12 col-sm-6 col-md-3" }
const _hoisted_15 = { class: "col-12 col-sm-6 col-md-3" }
const _hoisted_16 = { class: "col-12 col-sm-6 col-md-3" }
const _hoisted_17 = { class: "col-12 col-sm-6 col-md-3" }
const _hoisted_18 = { class: "row q-col-gutter-md" }
const _hoisted_19 = { class: "col-12 col-sm-6 col-md-3" }
const _hoisted_20 = { class: "col-12 col-sm-6 col-md-3" }
const _hoisted_21 = { class: "col-12 col-sm-6 col-md-3" }
const _hoisted_22 = { class: "col-12 col-sm-6 col-md-3" }
const _hoisted_23 = { class: "row q-col-gutter-md" }
const _hoisted_24 = { class: "col-12 col-sm-4" }
const _hoisted_25 = { class: "col-12 col-sm-4" }
const _hoisted_26 = { class: "col-12 col-sm-4" }
const _hoisted_27 = { class: "q-gutter-md" }

return function render(_ctx, _cache) {
  const _component_q_tooltip = _resolveComponent("q-tooltip")
  const _component_q_btn = _resolveComponent("q-btn")
  const _component_q_space = _resolveComponent("q-space")
  const _component_q_icon = _resolveComponent("q-icon")
  const _component_q_input = _resolveComponent("q-input")
  const _component_q_td = _resolveComponent("q-td")
  const _component_q_table = _resolveComponent("q-table")
  const _component_q_select = _resolveComponent("q-select")
  const _component_q_toggle = _resolveComponent("q-toggle")
  const _component_q_card_section = _resolveComponent("q-card-section")
  const _component_q_card_actions = _resolveComponent("q-card-actions")
  const _component_q_card = _resolveComponent("q-card")
  const _component_q_expansion_item = _resolveComponent("q-expansion-item")
  const _component_q_dialog = _resolveComponent("q-dialog")
  const _component_q_bar = _resolveComponent("q-bar")
  const _component_separator_text = _resolveComponent("separator-text")
  const _component_photo_gallery_form = _resolveComponent("photo-gallery-form")
  const _directive_close_popup = _resolveDirective("close-popup")

  return (_openBlock(), _createElementBlock("div", _hoisted_1, [
    _createElementVNode("div", _hoisted_2, [
      _createVNode(_component_q_table, {
        columns: _ctx.displayedColumns,
        rows: _ctx.filteredItems,
        loading: _ctx.loadingItems,
        pagination: _ctx.itemsTable.pagination,
        "onUpdate:pagination": $event => ((_ctx.itemsTable.pagination) = $event),
        "row-key": "id",
        filter: _ctx.itemsTable.search,
        "no-data-label": "No items...",
        "no-results-label": "No results found",
        flat: "",
        bordered: "",
        dense: ""
      }, {
        top: _withCtx(() => [
          _createElementVNode("div", _hoisted_3, [
            _createVNode(_component_q_btn, {
              round: "",
              dense: "",
              color: "primary",
              icon: "add",
              onClick: $event => (_ctx.showItemDialog())
            }, {
              default: _withCtx(() => [
                _createVNode(_component_q_tooltip, null, {
                  default: _withCtx(() => [...(_cache[0] || (_cache[0] = [
                    _createTextVNode("Add an item", -1 /* CACHED */)
                  ]))]),
                  _: 1 /* STABLE */
                })
              ]),
              _: 1 /* STABLE */
            }, 8 /* PROPS */, ["onClick"]),
            _createVNode(_component_q_space),
            _createVNode(_component_q_input, {
              standout: "",
              dense: "",
              debounce: "300",
              color: "primary",
              modelValue: _ctx.itemsTable.search,
              "onUpdate:modelValue": $event => ((_ctx.itemsTable.search) = $event),
              placeholder: "Search items"
            }, {
              append: _withCtx(() => [
                _createVNode(_component_q_icon, { name: "search" })
              ]),
              _: 1 /* STABLE */
            }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
          ])
        ]),
        "body-cell-is_active": _withCtx((props) => [
          _createVNode(_component_q_td, {
            props: props,
            class: "auto-width"
          }, {
            default: _withCtx(() => [
              _createVNode(_component_q_icon, {
                name: "circle",
                size: "10px",
                color: props.row.is_active ? 'positive' : 'grey-6'
              }, null, 8 /* PROPS */, ["color"])
            ]),
            _: 2 /* DYNAMIC */
          }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"])
        ]),
        "body-cell-name": _withCtx((props) => [
          _createVNode(_component_q_td, { props: props }, {
            default: _withCtx(() => [
              (_ctx.$q.screen.lt.md)
                ? (_openBlock(), _createElementBlock("div", {
                    key: 0,
                    class: "ellipsis",
                    "data-layout": "number-field",
                    textContent: _toDisplayString(props.value)
                  }, null, 8 /* PROPS */, _hoisted_4))
                : _createCommentVNode("v-if", true),
              (_ctx.$q.screen.lt.md)
                ? (_openBlock(), _createBlock(_component_q_tooltip, {
                    key: 1,
                    textContent: _toDisplayString(props.value)
                  }, null, 8 /* PROPS */, ["textContent"]))
                : (_openBlock(), _createElementBlock("div", {
                    key: 2,
                    textContent: _toDisplayString(props.value)
                  }, null, 8 /* PROPS */, _hoisted_5))
            ]),
            _: 2 /* DYNAMIC */
          }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"])
        ]),
        "body-cell-quantity_in_stock": _withCtx((props) => [
          _createVNode(_component_q_td, { props: props }, {
            default: _withCtx(() => [
              _createElementVNode("div", _hoisted_6, [
                _createVNode(_component_q_input, {
                  dense: "",
                  type: "number",
                  min: "0",
                  "input-attr": { size: 5 },
                  modelValue: props.row._quantityEdit,
                  "onUpdate:modelValue": $event => ((props.row._quantityEdit) = $event),
                  modelModifiers: { number: true }
                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                _createVNode(_component_q_btn, {
                  round: "",
                  dense: "",
                  color: "primary",
                  icon: "save",
                  loading: _ctx.updatingQuantities[props.row.id],
                  disable:
                    props.row._quantityEdit === props.row.quantity_in_stock ||
                    _ctx.updatingQuantities[props.row.id]
                  ,
                  onClick: $event => (_ctx.updateItemQuantity(props.row))
                }, null, 8 /* PROPS */, ["loading", "disable", "onClick"])
              ])
            ]),
            _: 2 /* DYNAMIC */
          }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"])
        ]),
        _: 1 /* STABLE */
      }, 8 /* PROPS */, ["columns", "rows", "loading", "pagination", "onUpdate:pagination", "filter"])
    ]),
    (_ctx.inventoryDialog)
      ? (_openBlock(), _createBlock(_component_q_dialog, {
          key: 0,
          modelValue: _ctx.inventoryDialog.show,
          "onUpdate:modelValue": $event => ((_ctx.inventoryDialog.show) = $event),
          position: "top",
          onHide: _ctx.closeInventoryDialog
        }, {
          default: _withCtx(() => [
            _createVNode(_component_q_card, {
              class: "q-pa-lg q-pt-xl",
              "data-layout": "manager-dialog"
            }, {
              default: _withCtx(() => [
                _createElementVNode("div", _hoisted_7, [
                  _createVNode(_component_q_input, {
                    filled: "",
                    dense: "",
                    modelValue: _ctx.inventoryDialog.data.name,
                    "onUpdate:modelValue": $event => ((_ctx.inventoryDialog.data.name) = $event),
                    modelModifiers: { trim: true },
                    label: "Name *"
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                  _createVNode(_component_q_select, {
                    filled: "",
                    dense: "",
                    "emit-value": "",
                    modelValue: _ctx.inventoryDialog.data.currency,
                    "onUpdate:modelValue": $event => ((_ctx.inventoryDialog.data.currency) = $event),
                    options: _ctx.currencyOptions,
                    label: "Currency *",
                    disable: _ctx.inventory !== null
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "options", "disable"]),
                  _createVNode(_component_q_select, {
                    filled: "",
                    dense: "",
                    multiple: "",
                    "use-input": "",
                    "use-chips": "",
                    "hide-dropdown-icon": "",
                    "new-value-mode": "add-unique",
                    modelValue: _ctx.inventoryDialog.data.tags,
                    "onUpdate:modelValue": $event => ((_ctx.inventoryDialog.data.tags) = $event),
                    label: "Allowed Tags",
                    hint: "Inventory tags for grouping or service scoping (e.g., soap, candles, webshop-only, pos-only)"
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                  _createVNode(_component_q_select, {
                    filled: "",
                    dense: "",
                    multiple: "",
                    "use-input": "",
                    "use-chips": "",
                    "hide-dropdown-icon": "",
                    "new-value-mode": "add-unique",
                    modelValue: _ctx.inventoryDialog.data.omit_tags,
                    "onUpdate:modelValue": $event => ((_ctx.inventoryDialog.data.omit_tags) = $event),
                    label: "Omit Tags",
                    hint: "Tags used to exclude products (e.g., not_for_pos, not_for_webshop)"
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                  _createVNode(_component_q_input, {
                    filled: "",
                    dense: "",
                    type: "number",
                    modelValue: _ctx.inventoryDialog.data.global_discount_percentage,
                    "onUpdate:modelValue": $event => ((_ctx.inventoryDialog.data.global_discount_percentage) = $event),
                    modelModifiers: { number: true },
                    label: "Global Discount Percentage (0-100 %)",
                    step: "0.01",
                    min: "0",
                    max: "100"
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_tooltip, null, {
                        default: _withCtx(() => [...(_cache[1] || (_cache[1] = [
                          _createElementVNode("span", { textContent: 'Apply a global discount to all items in this inventory. Enter a value between 0 and 100. Leave empty or set to 0 for no discount.' }, null, -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                  _createVNode(_component_q_input, {
                    filled: "",
                    dense: "",
                    type: "number",
                    modelValue: _ctx.inventoryDialog.data.default_tax_rate,
                    "onUpdate:modelValue": $event => ((_ctx.inventoryDialog.data.default_tax_rate) = $event),
                    modelModifiers: { number: true },
                    label: "Default Tax Rate (0-100 %)",
                    step: "0.01",
                    min: "0",
                    max: "100",
                    hint: "Apply a default tax rate to all items in this inventory."
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_tooltip, null, {
                        default: _withCtx(() => [...(_cache[2] || (_cache[2] = [
                          _createElementVNode("span", { textContent: 'Apply a default tax rate to all items in this inventory. Enter a value between 0 and 100. Leave empty or set to 0 for no tax.' }, null, -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                  _createVNode(_component_q_toggle, {
                    modelValue: _ctx.inventoryDialog.data.is_tax_inclusive,
                    "onUpdate:modelValue": $event => ((_ctx.inventoryDialog.data.is_tax_inclusive) = $event),
                    label: "Tax Inclusive (Applies to all products)"
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_tooltip, null, {
                        default: _withCtx(() => [...(_cache[3] || (_cache[3] = [
                          _createElementVNode("span", { textContent: 'Whether the prices include tax or not.' }, null, -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                  (_ctx.inventoryDialog.data.id)
                    ? (_openBlock(), _createBlock(_component_q_card_section, {
                        key: 0,
                        class: "q-px-none"
                      }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_expansion_item, {
                            "expand-separator": "",
                            label: "Delete Inventory",
                            "header-class": "text-negative"
                          }, {
                            default: _withCtx(() => [
                              _createVNode(_component_q_card, null, {
                                default: _withCtx(() => [
                                  _createVNode(_component_q_card_section, null, {
                                    default: _withCtx(() => [...(_cache[4] || (_cache[4] = [
                                      _createElementVNode("div", { class: "text-subtitle2 q-mt-sm" }, " Deleting this inventory will remove all its items and cannot be undone. Please proceed with caution. ", -1 /* CACHED */)
                                    ]))]),
                                    _: 1 /* STABLE */
                                  }),
                                  _createVNode(_component_q_card_actions, { align: "center" }, {
                                    default: _withCtx(() => [
                                      _createVNode(_component_q_btn, {
                                        unelevated: "",
                                        color: "negative",
                                        label: "Delete Inventory",
                                        onClick: $event => (_ctx.deleteInventory(_ctx.inventoryDialog.data.id))
                                      }, null, 8 /* PROPS */, ["onClick"])
                                    ]),
                                    _: 1 /* STABLE */
                                  })
                                ]),
                                _: 1 /* STABLE */
                              })
                            ]),
                            _: 1 /* STABLE */
                          })
                        ]),
                        _: 1 /* STABLE */
                      }))
                    : _createCommentVNode("v-if", true),
                  _createVNode(_component_q_card_actions, {
                    class: "q-mt-lg",
                    align: "between"
                  }, {
                    default: _withCtx(() => [
                      _withDirectives((_openBlock(), _createBlock(_component_q_btn, {
                        flat: "",
                        color: "grey"
                      }, {
                        default: _withCtx(() => [...(_cache[5] || (_cache[5] = [
                          _createTextVNode("Cancel", -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      })), [
                        [_directive_close_popup]
                      ]),
                      (_ctx.inventoryDialog.data.id)
                        ? (_openBlock(), _createBlock(_component_q_btn, {
                            key: 0,
                            unelevated: "",
                            color: "primary",
                            type: "button",
                            onClick: _ctx.submitInventoryData,
                            disable: _ctx.createOrUpdateDisabled()
                          }, {
                            default: _withCtx(() => [...(_cache[6] || (_cache[6] = [
                              _createTextVNode("Update Inventory", -1 /* CACHED */)
                            ]))]),
                            _: 1 /* STABLE */
                          }, 8 /* PROPS */, ["onClick", "disable"]))
                        : (_openBlock(), _createBlock(_component_q_btn, {
                            key: 1,
                            unelevated: "",
                            color: "primary",
                            disable: _ctx.createOrUpdateDisabled(),
                            type: "button",
                            onClick: _ctx.submitInventoryData
                          }, {
                            default: _withCtx(() => [...(_cache[7] || (_cache[7] = [
                              _createTextVNode("Create Inventory", -1 /* CACHED */)
                            ]))]),
                            _: 1 /* STABLE */
                          }, 8 /* PROPS */, ["disable", "onClick"]))
                    ]),
                    _: 1 /* STABLE */
                  })
                ])
              ]),
              _: 1 /* STABLE */
            })
          ]),
          _: 1 /* STABLE */
        }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "onHide"]))
      : _createCommentVNode("v-if", true),
    _createCommentVNode(" TODO: Make the whole dialog a component "),
    (_ctx.itemDialog)
      ? (_openBlock(), _createBlock(_component_q_dialog, {
          key: 1,
          modelValue: _ctx.itemDialog.show,
          "onUpdate:modelValue": $event => ((_ctx.itemDialog.show) = $event),
          persistent: "",
          maximized: "",
          "transition-show": "slide-up",
          "transition-hide": "slide-down",
          onHide: _ctx.closeItemDialog
        }, {
          default: _withCtx(() => [
            _createVNode(_component_q_card, { class: "" }, {
              default: _withCtx(() => [
                _createVNode(_component_q_bar, { class: "q-mb-md" }, {
                  default: _withCtx(() => [
                    _createElementVNode("span", {
                      textContent: _toDisplayString(_ctx.itemDialog.data.id ? 'Edit Item' : 'Create Item')
                    }, null, 8 /* PROPS */, _hoisted_8),
                    _createVNode(_component_q_space),
                    _withDirectives((_openBlock(), _createBlock(_component_q_btn, {
                      dense: "",
                      flat: "",
                      icon: "close"
                    }, {
                      default: _withCtx(() => [
                        _createVNode(_component_q_tooltip, { class: "bg-white text-primary" }, {
                          default: _withCtx(() => [...(_cache[8] || (_cache[8] = [
                            _createTextVNode("Close", -1 /* CACHED */)
                          ]))]),
                          _: 1 /* STABLE */
                        })
                      ]),
                      _: 1 /* STABLE */
                    })), [
                      [_directive_close_popup]
                    ])
                  ]),
                  _: 1 /* STABLE */
                }),
                _createElementVNode("div", {
                  class: _normalizeClass(["q-pa-md q-col-gutter-md", {'q-mx-auto': _ctx.$q.screen.gt.sm}]),
                  "data-layout": "manager-form"
                }, [
                  _createVNode(_component_separator_text, { text: "Identify" }),
                  _createElementVNode("div", _hoisted_9, [
                    _createElementVNode("div", _hoisted_10, [
                      _createVNode(_component_q_input, {
                        filled: "",
                        dense: "",
                        modelValue: _ctx.itemDialog.data.name,
                        "onUpdate:modelValue": $event => ((_ctx.itemDialog.data.name) = $event),
                        modelModifiers: { trim: true },
                        label: "Name *",
                        placeholder: "Item Name"
                      }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                      _createVNode(_component_q_input, {
                        filled: "",
                        dense: "",
                        modelValue: _ctx.itemDialog.data.description,
                        "onUpdate:modelValue": $event => ((_ctx.itemDialog.data.description) = $event),
                        modelModifiers: { trim: true },
                        label: "Description",
                        class: "q-mt-xs",
                        autogrow: "",
                        placeholder: "Detailed description of the item"
                      }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    _createElementVNode("div", _hoisted_11, [
                      _createElementVNode("div", _hoisted_12, [
                        _createVNode(_component_photo_gallery_form, {
                          modelValue: _ctx.itemDialog.gallery,
                          "onUpdate:modelValue": $event => ((_ctx.itemDialog.gallery) = $event),
                          max: 5,
                          label: "Item Photos (Optional)",
                          hint: "Upload images to the item."
                        }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                      ])
                    ])
                  ]),
                  _createVNode(_component_separator_text, { text: "Pricing" }),
                  _createElementVNode("div", _hoisted_13, [
                    _createElementVNode("div", _hoisted_14, [
                      _createVNode(_component_q_input, {
                        filled: "",
                        dense: "",
                        modelValue: _ctx.itemDialog.data.price,
                        "onUpdate:modelValue": $event => ((_ctx.itemDialog.data.price) = $event),
                        modelModifiers: { number: true },
                        min: 0,
                        type: 'number',
                        step: _ctx.allowCurrencyDecimals ? '0.01' : '1',
                        placeholder: _ctx.checkIsSat(_ctx.itemDialog.currency) ? '0' : '0.00',
                        label: `Price (${_ctx.itemDialog.currency}) *`,
                        hint: "How much you want to sell this item for.",
                        "input-class": "text-right"
                      }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "step", "placeholder", "label"])
                    ]),
                    _createElementVNode("div", _hoisted_15, [
                      _createVNode(_component_q_input, {
                        filled: "",
                        dense: "",
                        modelValue: _ctx.itemDialog.data.unit_cost,
                        "onUpdate:modelValue": $event => ((_ctx.itemDialog.data.unit_cost) = $event),
                        modelModifiers: { number: true },
                        min: 0,
                        type: 'number',
                        step: _ctx.allowCurrencyDecimals ? '0.01' : '1',
                        placeholder: _ctx.checkIsSat(_ctx.itemDialog.currency) ? '0' : '0.00',
                        label: `Unit Cost (${_ctx.itemDialog.currency}) *`,
                        hint: "Your cost per unit",
                        "input-class": "text-right"
                      }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "step", "placeholder", "label"])
                    ]),
                    _createElementVNode("div", _hoisted_16, [
                      _createVNode(_component_q_input, {
                        filled: "",
                        dense: "",
                        modelValue: _ctx.itemDialog.data.discount,
                        "onUpdate:modelValue": $event => ((_ctx.itemDialog.data.discount) = $event),
                        modelModifiers: { number: true },
                        label: "Discount (0-100 %)",
                        step: "0.01",
                        min: "0",
                        max: "100",
                        hint: "Overrides the inventory's default discount."
                      }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    _createElementVNode("div", _hoisted_17, [
                      _createVNode(_component_q_input, {
                        filled: "",
                        dense: "",
                        modelValue: _ctx.itemDialog.data.tax_rate,
                        "onUpdate:modelValue": $event => ((_ctx.itemDialog.data.tax_rate) = $event),
                        modelModifiers: { number: true },
                        label: "Tax Rate (0-100 %)",
                        step: "0.01",
                        min: "0",
                        max: "100",
                        hint: "Overrides the inventory's default tax rate."
                      }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                    ])
                  ]),
                  _createVNode(_component_separator_text, { text: "Inventory" }),
                  _createElementVNode("div", _hoisted_18, [
                    _createElementVNode("div", _hoisted_19, [
                      _createVNode(_component_q_input, {
                        filled: "",
                        dense: "",
                        modelValue: _ctx.itemDialog.data.sku,
                        "onUpdate:modelValue": $event => ((_ctx.itemDialog.data.sku) = $event),
                        modelModifiers: { trim: true },
                        label: "SKU",
                        placeholder: "Stock Keeping Unit"
                      }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    _createElementVNode("div", _hoisted_20, [
                      _createVNode(_component_q_input, {
                        filled: "",
                        dense: "",
                        modelValue: _ctx.itemDialog.data.quantity_in_stock,
                        "onUpdate:modelValue": $event => ((_ctx.itemDialog.data.quantity_in_stock) = $event),
                        modelModifiers: { number: true },
                        min: "0",
                        type: "number",
                        label: "Stock Quantity",
                        placeholder: "How many items you have in stock."
                      }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    _createElementVNode("div", _hoisted_21, [
                      _createVNode(_component_q_input, {
                        filled: "",
                        dense: "",
                        modelValue: _ctx.itemDialog.data.reorder_threshold,
                        "onUpdate:modelValue": $event => ((_ctx.itemDialog.data.reorder_threshold) = $event),
                        modelModifiers: { number: true },
                        type: "number",
                        min: "0",
                        label: "Reorder Threshold",
                        hint: "The minimum stock level before reordering."
                      }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    _createElementVNode("div", _hoisted_22, [
                      _createVNode(_component_q_input, {
                        filled: "",
                        dense: "",
                        modelValue: _ctx.itemDialog.data.weight_grams,
                        "onUpdate:modelValue": $event => ((_ctx.itemDialog.data.weight_grams) = $event),
                        modelModifiers: { number: true },
                        type: "number",
                        min: "0",
                        label: "Weight (g)",
                        hint: "Optional weight in grams."
                      }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                    ])
                  ]),
                  _createElementVNode("div", _hoisted_23, [
                    _createElementVNode("div", _hoisted_24, [
                      _createVNode(_component_q_input, {
                        filled: "",
                        dense: "",
                        modelValue: _ctx.itemDialog.data.external_id,
                        "onUpdate:modelValue": $event => ((_ctx.itemDialog.data.external_id) = $event),
                        modelModifiers: { trim: true },
                        label: "External ID",
                        hint: "External reference"
                      }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    _createElementVNode("div", _hoisted_25, [
                      _createVNode(_component_q_select, {
                        filled: "",
                        dense: "",
                        multiple: "",
                        "use-chips": "",
                        color: "primary",
                        options: _ctx.inventory.tags,
                        modelValue: _ctx.itemDialog.data.tags,
                        "onUpdate:modelValue": $event => ((_ctx.itemDialog.data.tags) = $event),
                        label: "Tags",
                        hint: "Select tags for this item"
                      }, null, 8 /* PROPS */, ["options", "modelValue", "onUpdate:modelValue"])
                    ]),
                    _createElementVNode("div", _hoisted_26, [
                      _createVNode(_component_q_select, {
                        filled: "",
                        dense: "",
                        multiple: "",
                        "use-chips": "",
                        color: "negative",
                        options: _ctx.inventory.omit_tags || [],
                        modelValue: _ctx.itemDialog.data.omit_tags,
                        "onUpdate:modelValue": $event => ((_ctx.itemDialog.data.omit_tags) = $event),
                        label: "Omit Tags",
                        hint: "Select exclusion tags for this item"
                      }, null, 8 /* PROPS */, ["options", "modelValue", "onUpdate:modelValue"])
                    ])
                  ]),
                  _createVNode(_component_q_input, {
                    type: "textarea",
                    filled: "",
                    dense: "",
                    modelValue: _ctx.itemDialog.data.internal_note,
                    "onUpdate:modelValue": $event => ((_ctx.itemDialog.data.internal_note) = $event),
                    modelModifiers: { trim: true },
                    label: "Notes"
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                  (_ctx.itemDialog.data.id)
                    ? (_openBlock(), _createBlock(_component_q_toggle, {
                        key: 0,
                        modelValue: _ctx.itemDialog.data.is_active,
                        "onUpdate:modelValue": $event => ((_ctx.itemDialog.data.is_active) = $event),
                        label: "Is Active"
                      }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]))
                    : _createCommentVNode("v-if", true),
                  _createVNode(_component_q_card_actions, {
                    class: "q-mt-lg",
                    align: "between"
                  }, {
                    default: _withCtx(() => [
                      _withDirectives((_openBlock(), _createBlock(_component_q_btn, {
                        flat: "",
                        color: "grey"
                      }, {
                        default: _withCtx(() => [...(_cache[9] || (_cache[9] = [
                          _createTextVNode("Cancel", -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      })), [
                        [_directive_close_popup]
                      ]),
                      _createVNode(_component_q_btn, {
                        unelevated: "",
                        color: "primary",
                        type: "button",
                        onClick: _ctx.submitItemData,
                        label: _ctx.itemDialog.data.id ? 'Update Item' : 'Create Item',
                        disable: !_ctx.itemDialog.data.name || !_ctx.itemDialog.data.price
                      }, null, 8 /* PROPS */, ["onClick", "label", "disable"])
                    ]),
                    _: 1 /* STABLE */
                  })
                ], 2 /* CLASS */)
              ]),
              _: 1 /* STABLE */
            })
          ]),
          _: 1 /* STABLE */
        }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "onHide"]))
      : _createCommentVNode("v-if", true),
    (_ctx.managerDialog)
      ? (_openBlock(), _createBlock(_component_q_dialog, {
          key: 2,
          modelValue: _ctx.managerDialog.show,
          "onUpdate:modelValue": $event => ((_ctx.managerDialog.show) = $event),
          position: "top",
          onHide: _ctx.closeManagerDialog
        }, {
          default: _withCtx(() => [
            _createVNode(_component_q_card, {
              class: "q-pa-lg q-pt-xl",
              "data-layout": "manager-dialog"
            }, {
              default: _withCtx(() => [
                _createElementVNode("div", _hoisted_27, [
                  _createVNode(_component_q_input, {
                    filled: "",
                    dense: "",
                    modelValue: _ctx.managerDialog.data.name,
                    "onUpdate:modelValue": $event => ((_ctx.managerDialog.data.name) = $event),
                    modelModifiers: { trim: true },
                    label: "Manager Name *",
                    hint: "Manager identifier for your reference"
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                  _createVNode(_component_q_input, {
                    filled: "",
                    dense: "",
                    modelValue: _ctx.managerDialog.data.email,
                    "onUpdate:modelValue": $event => ((_ctx.managerDialog.data.email) = $event),
                    modelModifiers: { trim: true },
                    label: "Manager Email (Optional)"
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                  _createVNode(_component_q_card_actions, {
                    class: "q-mt-lg",
                    align: "between"
                  }, {
                    default: _withCtx(() => [
                      _withDirectives((_openBlock(), _createBlock(_component_q_btn, {
                        flat: "",
                        color: "grey"
                      }, {
                        default: _withCtx(() => [...(_cache[10] || (_cache[10] = [
                          _createTextVNode("Cancel", -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      })), [
                        [_directive_close_popup]
                      ]),
                      (_ctx.managerDialog.data.id)
                        ? (_openBlock(), _createBlock(_component_q_btn, {
                            key: 0,
                            unelevated: "",
                            color: "primary",
                            type: "button",
                            onClick: _ctx.submitManagerData,
                            disable: !_ctx.managerDialog.data.name
                          }, {
                            default: _withCtx(() => [...(_cache[11] || (_cache[11] = [
                              _createTextVNode("Update Manager", -1 /* CACHED */)
                            ]))]),
                            _: 1 /* STABLE */
                          }, 8 /* PROPS */, ["onClick", "disable"]))
                        : (_openBlock(), _createBlock(_component_q_btn, {
                            key: 1,
                            unelevated: "",
                            color: "primary",
                            disable: !_ctx.managerDialog.data.name,
                            type: "button",
                            onClick: _ctx.submitManagerData
                          }, {
                            default: _withCtx(() => [...(_cache[12] || (_cache[12] = [
                              _createTextVNode("Create Manager", -1 /* CACHED */)
                            ]))]),
                            _: 1 /* STABLE */
                          }, 8 /* PROPS */, ["disable", "onClick"]))
                    ]),
                    _: 1 /* STABLE */
                  })
                ])
              ]),
              _: 1 /* STABLE */
            })
          ]),
          _: 1 /* STABLE */
        }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "onHide"]))
      : _createCommentVNode("v-if", true)
  ]))
}
})()
const cardView = (()=>{
const { resolveComponent: _resolveComponent, createVNode: _createVNode, openBlock: _openBlock, createElementBlock: _createElementBlock, createCommentVNode: _createCommentVNode, createTextVNode: _createTextVNode, withCtx: _withCtx, createBlock: _createBlock, toDisplayString: _toDisplayString, createElementVNode: _createElementVNode, renderList: _renderList, Fragment: _Fragment } = Vue

const _hoisted_1 = {
  key: 0,
  class: "col-4 flex items-center justify-center"
}
const _hoisted_2 = { class: "item-title q-pb-sm" }
const _hoisted_3 = ["textContent"]
const _hoisted_4 = { class: "q-pb-sm description item-description" }
const _hoisted_5 = ["textContent"]
const _hoisted_6 = {
  key: 0,
  class: "q-pb-sm"
}
const _hoisted_7 = {
  key: 1,
  class: "q-pb-sm"
}
const _hoisted_8 = { class: "text-subtitle1 text-justify" }
const _hoisted_9 = ["textContent"]
const _hoisted_10 = { key: 0 }
const _hoisted_11 = ["textContent"]
const _hoisted_12 = ["textContent"]
const _hoisted_13 = { class: "q-ml-auto" }

return function render(_ctx, _cache) {
  const _component_q_img = _resolveComponent("q-img")
  const _component_q_tooltip = _resolveComponent("q-tooltip")
  const _component_q_icon = _resolveComponent("q-icon")
  const _component_q_chip = _resolveComponent("q-chip")
  const _component_q_card_section = _resolveComponent("q-card-section")
  const _component_q_separator = _resolveComponent("q-separator")
  const _component_q_avatar = _resolveComponent("q-avatar")
  const _component_q_btn = _resolveComponent("q-btn")
  const _component_q_card_actions = _resolveComponent("q-card-actions")
  const _component_q_card = _resolveComponent("q-card")

  return (_openBlock(), _createBlock(_component_q_card, { class: "flex column full-height inventory-item-card" }, {
    default: _withCtx(() => [
      _createVNode(_component_q_card_section, {
        horizontal: "",
        class: "text-section cursor-pointer",
        onClick: $event => (_ctx.$emit('edit'))
      }, {
        default: _withCtx(() => [
          (_ctx.item.images && _ctx.item.images.length)
            ? (_openBlock(), _createElementBlock("div", _hoisted_1, [
                _createVNode(_component_q_img, {
                  height: "100%",
                  width: "100%",
                  fit: "cover",
                  src: _ctx.itemImgUrl,
                  "placeholder-src": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJYAAACWBAMAAADOL2zRAAAAG1BMVEXMzMyWlpaqqqq3t7fFxcW+vr6xsbGjo6OcnJyLKnDGAAAACXBIWXMAAA7EAAAOxAGVKw4bAAABAElEQVRoge3SMW+DMBiE4YsxJqMJtHOTITPeOsLQnaodGImEUMZEkZhRUqn92f0MaTubtfeMh/QGHANEREREREREREREtIJJ0xbH299kp8l8FaGtLdTQ19HjofxZlJ0m1+eBKZcikd9PWtXC5DoDotRO04B9YOvFIXmXLy2jEbiqE6Df7DTleA5socLqvEFVxtJyrpZFWz/pHM2CVte0lS8g2eDe6prOyqPglhzROL+Xye4tmT4WvRcQ2/m81p+/rdguOi8Hc5L/8Qk4vhZzy08DduGt9eVQyP2qoTM1zi0/uf4hvBWf5c77e69Gf798y08L7j0RERERERERERH9P99ZpSVRivB/rgAAAABJRU5ErkJggg=="
                }, null, 8 /* PROPS */, ["src"])
              ]))
            : _createCommentVNode("v-if", true),
          _createVNode(_component_q_card_section, { class: "overflow-hidden text-col" }, {
            default: _withCtx(() => [
              _createElementVNode("div", _hoisted_2, [
                (!_ctx.item.is_active)
                  ? (_openBlock(), _createBlock(_component_q_icon, {
                      key: 0,
                      color: "red",
                      class: "q-mr-sm",
                      name: "link_off"
                    }, {
                      default: _withCtx(() => [
                        _createVNode(_component_q_tooltip, null, {
                          default: _withCtx(() => [...(_cache[0] || (_cache[0] = [
                            _createTextVNode("Inactive Item", -1 /* CACHED */)
                          ]))]),
                          _: 1 /* STABLE */
                        })
                      ]),
                      _: 1 /* STABLE */
                    }))
                  : _createCommentVNode("v-if", true),
                _createElementVNode("span", {
                  textContent: _toDisplayString(_ctx.item.name)
                }, null, 8 /* PROPS */, _hoisted_3)
              ]),
              _createElementVNode("div", _hoisted_4, [
                _createElementVNode("span", {
                  class: "text-subtitle1 ellipsis-3-lines",
                  textContent: _toDisplayString(_ctx.item.description)
                }, null, 8 /* PROPS */, _hoisted_5)
              ]),
              (_ctx.item.tags && _ctx.item.tags.length)
                ? (_openBlock(), _createElementBlock("div", _hoisted_6, [
                    (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.item.tags, (tag) => {
                      return (_openBlock(), _createBlock(_component_q_chip, {
                        key: tag,
                        dense: "",
                        color: "primary",
                        "text-color": "white",
                        class: "q-mr-xs q-mb-xs"
                      }, {
                        default: _withCtx(() => [
                          _createTextVNode(_toDisplayString(tag), 1 /* TEXT */)
                        ]),
                        _: 2 /* DYNAMIC */
                      }, 1024 /* DYNAMIC_SLOTS */))
                    }), 128 /* KEYED_FRAGMENT */))
                  ]))
                : _createCommentVNode("v-if", true),
              (_ctx.item.omit_tags && _ctx.item.omit_tags.length)
                ? (_openBlock(), _createElementBlock("div", _hoisted_7, [
                    (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.item.omit_tags, (tag) => {
                      return (_openBlock(), _createBlock(_component_q_chip, {
                        key: tag,
                        dense: "",
                        color: "negative",
                        "text-color": "white",
                        class: "q-mr-xs q-mb-xs bg-negative text-white"
                      }, {
                        default: _withCtx(() => [
                          _createTextVNode(_toDisplayString(tag), 1 /* TEXT */)
                        ]),
                        _: 2 /* DYNAMIC */
                      }, 1024 /* DYNAMIC_SLOTS */))
                    }), 128 /* KEYED_FRAGMENT */))
                  ]))
                : _createCommentVNode("v-if", true),
              _createElementVNode("div", _hoisted_8, [
                _createElementVNode("div", null, [
                  _cache[1] || (_cache[1] = _createElementVNode("span", null, "Price: ", -1 /* CACHED */)),
                  _createElementVNode("span", {
                    textContent: _toDisplayString(_ctx.computePrice)
                  }, null, 8 /* PROPS */, _hoisted_9)
                ])
              ])
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _: 1 /* STABLE */
      }, 8 /* PROPS */, ["onClick"]),
      _createVNode(_component_q_separator),
      _createVNode(_component_q_card_actions, null, {
        default: _withCtx(() => [
          _createVNode(_component_q_chip, { square: "" }, {
            default: _withCtx(() => [
              (_ctx.item.quantity_in_stock)
                ? (_openBlock(), _createElementBlock("div", _hoisted_10, [
                    _createVNode(_component_q_avatar, {
                      color: _ctx.chipColor,
                      "text-color": "white"
                    }, {
                      default: _withCtx(() => [
                        _createElementVNode("span", {
                          textContent: _toDisplayString(_ctx.item.quantity_in_stock)
                        }, null, 8 /* PROPS */, _hoisted_11)
                      ]),
                      _: 1 /* STABLE */
                    }, 8 /* PROPS */, ["color"]),
                    _createElementVNode("span", {
                      textContent: _toDisplayString(_ctx.stockText)
                    }, null, 8 /* PROPS */, _hoisted_12)
                  ]))
                : _createCommentVNode("v-if", true)
            ]),
            _: 1 /* STABLE */
          }),
          _createElementVNode("div", _hoisted_13, [
            _createVNode(_component_q_btn, {
              flat: "",
              size: "sm",
              padding: "md",
              color: "grey-6",
              icon: "edit",
              onClick: $event => (_ctx.$emit('edit'))
            }, null, 8 /* PROPS */, ["onClick"]),
            _createVNode(_component_q_btn, {
              flat: "",
              size: "sm",
              padding: "md",
              color: "red",
              icon: "delete",
              onClick: $event => (_ctx.$emit('delete'))
            }, null, 8 /* PROPS */, ["onClick"])
          ])
        ]),
        _: 1 /* STABLE */
      })
    ]),
    _: 1 /* STABLE */
  }))
}
})()
const galleryView = (()=>{
const { resolveComponent: _resolveComponent, createVNode: _createVNode, toDisplayString: _toDisplayString, createElementVNode: _createElementVNode, openBlock: _openBlock, createElementBlock: _createElementBlock, renderList: _renderList, Fragment: _Fragment } = Vue

const _hoisted_1 = { class: "float-right" }
const _hoisted_2 = ["textContent"]
const _hoisted_3 = ["onChange"]
const _hoisted_4 = { class: "row q-gutter-xs q-mt-sm" }
const _hoisted_5 = ["src"]

return function render(_ctx, _cache) {
  const _component_q_btn = _resolveComponent("q-btn")

  return (_openBlock(), _createElementBlock("div", null, [
    _createElementVNode("div", _hoisted_1, [
      _createVNode(_component_q_btn, {
        outline: "",
        color: "secondary",
        class: "q-mb-sm q-mr-sm",
        disable: !_ctx.canAdd,
        label: "Add URL",
        onClick: _ctx.addFromUrl
      }, null, 8 /* PROPS */, ["disable", "onClick"]),
      _createVNode(_component_q_btn, {
        label: "Add Photo",
        color: "secondary",
        disable: !_ctx.canAdd,
        onClick: $event => (_ctx.$refs.fileInput.click()),
        class: "q-mb-sm"
      }, null, 8 /* PROPS */, ["disable", "onClick"]),
      _createElementVNode("div", {
        class: "text-right text-caption",
        textContent: _toDisplayString(_ctx.gallery.length + ' / ' + _ctx.max)
      }, null, 8 /* PROPS */, _hoisted_2)
    ]),
    (_openBlock(), _createElementBlock("input", {
      key: _ctx.inputKey,
      ref: "fileInput",
      type: "file",
      accept: "image/jpeg,image/png,image/webp",
      "data-layout": "photo-file",
      onChange: _ctx.onFileChange
    }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_3)),
    _createElementVNode("div", _hoisted_4, [
      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.gallery, (p, i) => {
        return (_openBlock(), _createElementBlock("div", {
          key: i,
          class: "relative-position"
        }, [
          _createElementVNode("img", {
            src: p.preview?.startsWith('data:image/') ? p.preview : undefined,
            "data-layout": "thumbnail"
          }, null, 8 /* PROPS */, _hoisted_5),
          _createVNode(_component_q_btn, {
            round: "",
            dense: "",
            flat: "",
            icon: "close",
            size: "xs",
            class: "absolute-top-right",
            "data-layout": "remove-image",
            onClick: $event => (_ctx.remove(i))
          }, null, 8 /* PROPS */, ["onClick"])
        ]))
      }), 128 /* KEYED_FRAGMENT */))
    ])
  ]))
}
})()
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
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error("Cannot read image"))
    reader.onload = () => resolve(reader.result)
    reader.readAsDataURL(file)
  })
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
        saving: false,
        publish: false,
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
        this.itemDialog.gallery = item.images.map(galleryPhoto)
        return
      }
      this.itemDialog.data = {}
    },
    closeItemDialog() {
      this.itemDialog.show = false
      this.itemDialog.publish = false
      this.itemDialog.data = {}
      this.itemDialog.gallery.forEach(p => {
        // cleanup object URLs
        if (p.preview && p.isNew) URL.revokeObjectURL(p.preview)
      })
      this.itemDialog.gallery = []
    },
    async submitItemData() {
      const dialog = this.itemDialog
      if (dialog.saving) return
      dialog.saving = true
      try {
        const data = {...dialog.data}
        data.tags = toCsv(data.tags)
        data.omit_tags = toCsv(data.omit_tags)
        if (!data.id) data.inventory_id = this.inventory.id
        const ids = []
        const publish = dialog.publish
        for (const photo of [...dialog.gallery]) {
          ids.push(await savePhoto(photo, publish))
        }
        data.images = toCsv(ids, '|||')
        const {data: saved} = await LNbits.api.request(
          data.id ? 'PUT' : 'POST',
          data.id ? `/items/${data.id}` : '/items',
          null,
          data
        )
        this.items = data.id
          ? this.items.map(item => item.id === saved.id ? mapItems(saved) : item)
          : [...this.items, mapItems(saved)]
        this.closeItemDialog()
      } catch (error) {
        LNbits.utils.notifyError(error)
      } finally {
        dialog.saving = false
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
        const path = '/api/v1/ext/stockmanager/items/' +
          encodeURIComponent(this.openInventory) + '/export'
        await bridge.request({
          action: 'navigation.open_new_tab',
          url: new URL(path, window.location.href).href
        })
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
          this.itemDialog.gallery = item.images.map(galleryPhoto)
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
            p.file ? fileToBase64(p.file) : p.assetId || p.preview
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
            p.file ? fileToBase64(p.file) : p.assetId || p.preview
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
    return {itemImgUrl: null}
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
    firstImage() {
      return this.item.images?.[0]
    }
  },
  watch: {
    firstImage: {
      immediate: true,
      async handler(value) {
        this.itemImgUrl = null
        const preview = await imagePreview(value)
        if (value === this.firstImage) this.itemImgUrl = preview
      }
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
