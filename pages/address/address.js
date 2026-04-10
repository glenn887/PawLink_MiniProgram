Page({
  data: {
    addressList: [
      {
        id: 1,
        name: '张三',
        phone: '13800138000',
        province: '北京市',
        city: '北京市',
        district: '朝阳区',
        detail: '建国路88号SOHO现代城',
        isDefault: true
      },
      {
        id: 2,
        name: '李四',
        phone: '13900139000',
        province: '上海市',
        city: '上海市',
        district: '浦东新区',
        detail: '世纪大道100号环球金融中心',
        isDefault: false
      }
    ],
    showModal: false,
    isEdit: false,
    editId: null,
    region: ['北京市', '北京市', '朝阳区'],
    formData: {
      name: '',
      phone: '',
      province: '',
      city: '',
      district: '',
      detail: '',
      isDefault: false
    }
  },

  // 添加地址
  addAddress() {
    this.setData({
      showModal: true,
      isEdit: false,
      editId: null,
      region: [],
      formData: {
        name: '',
        phone: '',
        province: '',
        city: '',
        district: '',
        detail: '',
        isDefault: false
      }
    })
  },

  // 编辑地址
  editAddress(e) {
    const id = e.currentTarget.dataset.id
    const address = this.data.addressList.find(item => item.id === id)
    if (address) {
      this.setData({
        showModal: true,
        isEdit: true,
        editId: id,
        region: [address.province, address.city, address.district],
        formData: { ...address }
      })
    }
  },

  // 删除地址
  deleteAddress(e) {
    const id = e.currentTarget.dataset.id
    wx.showModal({
      title: '提示',
      content: '确定删除该地址吗？',
      success: res => {
        if (res.confirm) {
          const list = this.data.addressList.filter(item => item.id !== id)
          this.setData({ addressList: list })
          wx.showToast({ title: '删除成功', icon: 'success' })
        }
      }
    })
  },

  // 关闭弹窗
  closeModal() {
    this.setData({ showModal: false })
  },

  // 输入处理
  onNameInput(e) {
    this.setData({ 'formData.name': e.detail.value })
  },

  onPhoneInput(e) {
    this.setData({ 'formData.phone': e.detail.value })
  },

  onDetailInput(e) {
    this.setData({ 'formData.detail': e.detail.value })
  },

  onRegionChange(e) {
    const [province, city, district] = e.detail.value
    this.setData({
      region: e.detail.value,
      'formData.province': province,
      'formData.city': city,
      'formData.district': district
    })
  },

  onDefaultChange(e) {
    this.setData({ 'formData.isDefault': e.detail.value })
  },

  // 保存地址
  saveAddress() {
    const { formData, region } = this.data
    if (!formData.name) {
      wx.showToast({ title: '请输入收货人', icon: 'none' })
      return
    }
    if (!formData.phone || formData.phone.length !== 11) {
      wx.showToast({ title: '请输入正确的手机号', icon: 'none' })
      return
    }
    if (region.length === 0) {
      wx.showToast({ title: '请选择所在地区', icon: 'none' })
      return
    }
    if (!formData.detail) {
      wx.showToast({ title: '请输入详细地址', icon: 'none' })
      return
    }

    // 如果设为默认，取消其他默认
    if (formData.isDefault) {
      const list = this.data.addressList.map(item => ({ ...item, isDefault: false }))
      this.setData({ addressList: list })
    }

    if (this.data.isEdit) {
      // 编辑
      const list = this.data.addressList.map(item => {
        if (item.id === this.data.editId) {
          return { ...formData, province: region[0], city: region[1], district: region[2], id: this.data.editId }
        }
        return item
      })
      this.setData({ addressList: list, showModal: false })
      wx.showToast({ title: '修改成功', icon: 'success' })
    } else {
      // 新增
      const newId = this.data.addressList.length > 0 ? Math.max(...this.data.addressList.map(i => i.id)) + 1 : 1
      const newAddress = { ...formData, province: region[0], city: region[1], district: region[2], id: newId }
      this.setData({
        addressList: [...this.data.addressList, newAddress],
        showModal: false
      })
      wx.showToast({ title: '添加成功', icon: 'success' })
    }
  }
})
