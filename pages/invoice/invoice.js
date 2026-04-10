Page({
  data: {
    currentTab: 0,
    invoiceTitles: [
      {
        id: 1,
        name: '文创科技有限公司',
        type: 'enterprise',
        taxNo: '91110000MA01XXXX1',
        bank: '中国工商银行北京分行',
        bankNo: '6222021234567890123',
        isDefault: true
      },
      {
        id: 2,
        name: '张三',
        type: 'personal',
        taxNo: '',
        bank: '',
        bankNo: '',
        isDefault: false
      }
    ],
    invoiceHistory: [
      {
        id: 1,
        orderNo: 'DD202603250001',
        title: '文创科技有限公司',
        amount: '299.00',
        status: 'pending',
        statusText: '开票中',
        createTime: '2026-03-25 14:30'
      },
      {
        id: 2,
        orderNo: 'DD202603200002',
        title: '张三',
        amount: '128.00',
        status: 'completed',
        statusText: '已完成',
        createTime: '2026-03-20 09:15'
      }
    ],
    showModal: false,
    isEdit: false,
    editId: null,
    formData: {
      type: 'enterprise',
      name: '',
      taxNo: '',
      bank: '',
      bankNo: '',
      isDefault: false
    }
  },

  // 切换Tab
  switchTab(e) {
    this.setData({ currentTab: parseInt(e.currentTarget.dataset.index) })
  },

  // 添加抬头
  addTitle() {
    this.setData({
      showModal: true,
      isEdit: false,
      editId: null,
      formData: {
        type: 'enterprise',
        name: '',
        taxNo: '',
        bank: '',
        bankNo: '',
        isDefault: false
      }
    })
  },

  // 编辑抬头
  editTitle(e) {
    const id = e.currentTarget.dataset.id
    const title = this.data.invoiceTitles.find(item => item.id === id)
    if (title) {
      this.setData({
        showModal: true,
        isEdit: true,
        editId: id,
        formData: { ...title }
      })
    }
  },

  // 删除抬头
  deleteTitle(e) {
    const id = e.currentTarget.dataset.id
    wx.showModal({
      title: '提示',
      content: '确定删除该发票抬头吗？',
      success: res => {
        if (res.confirm) {
          const list = this.data.invoiceTitles.filter(item => item.id !== id)
          this.setData({ invoiceTitles: list })
          wx.showToast({ title: '删除成功', icon: 'success' })
        }
      }
    })
  },

  // 选择类型
  selectType(e) {
    const type = e.currentTarget.dataset.type
    this.setData({ 'formData.type': type })
  },

  // 关闭弹窗
  closeModal() {
    this.setData({ showModal: false })
  },

  // 输入处理
  onNameInput(e) {
    this.setData({ 'formData.name': e.detail.value })
  },

  onTaxNoInput(e) {
    this.setData({ 'formData.taxNo': e.detail.value })
  },

  onBankInput(e) {
    this.setData({ 'formData.bank': e.detail.value })
  },

  onBankNoInput(e) {
    this.setData({ 'formData.bankNo': e.detail.value })
  },

  onDefaultChange(e) {
    this.setData({ 'formData.isDefault': e.detail.value })
  },

  // 保存抬头
  saveTitle() {
    const { formData } = this.data
    if (!formData.name) {
      wx.showToast({ title: '请输入名称', icon: 'none' })
      return
    }
    if (formData.type === 'enterprise' && !formData.taxNo) {
      wx.showToast({ title: '请输入税号', icon: 'none' })
      return
    }

    // 如果设为默认，取消其他默认
    if (formData.isDefault) {
      const list = this.data.invoiceTitles.map(item => ({ ...item, isDefault: false }))
      this.setData({ invoiceTitles: list })
    }

    if (this.data.isEdit) {
      const list = this.data.invoiceTitles.map(item => {
        if (item.id === this.data.editId) {
          return { ...formData, id: this.data.editId }
        }
        return item
      })
      this.setData({ invoiceTitles: list, showModal: false })
      wx.showToast({ title: '修改成功', icon: 'success' })
    } else {
      const newId = this.data.invoiceTitles.length > 0 ? Math.max(...this.data.invoiceTitles.map(i => i.id)) + 1 : 1
      const newTitle = { ...formData, id: newId }
      this.setData({
        invoiceTitles: [...this.data.invoiceTitles, newTitle],
        showModal: false
      })
      wx.showToast({ title: '添加成功', icon: 'success' })
    }
  }
})
