// 默认用户信息
const defaultUserInfo = {
  avatar: '/images/user.png',
  id: '20260001',
  nickname: '文创用户',
  gender: '男',
  birthday: '2000-01-01'
}

Page({
  data: {
    userInfo: {}
  },

  onLoad() {
    // 从本地存储读取用户信息，如果没有则使用默认值
    const userInfo = wx.getStorageSync('userInfo') || defaultUserInfo
    this.setData({ userInfo })
  },

  // 保存用户信息到本地存储
  saveUserInfo() {
    wx.setStorageSync('userInfo', this.data.userInfo)
  },

  // 更换头像
  changeAvatar() {
    this.setData({ showAvatarModal: true })
  },

  // 关闭头像弹窗
  closeAvatarModal() {
    this.setData({ showAvatarModal: false })
  },

  // 使用微信头像
  useWechatAvatar() {
    wx.getUserProfile({
      desc: '用于设置头像',
      success: res => {
        wx.showToast({ title: '已使用微信头像', icon: 'success' })
        this.setData({ showAvatarModal: false })
      },
      fail: () => {
        wx.showToast({ title: '获取失败', icon: 'none' })
        this.setData({ showAvatarModal: false })
      }
    })
  },

  // 从相册选择
  chooseFromAlbum() {
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: ['album'],
      success: res => {
        const tempFilePath = res.tempFiles[0].tempFilePath
        this.setData({ 'userInfo.avatar': tempFilePath }, () => {
          this.saveUserInfo()
        })
        wx.showToast({ title: '头像已更新', icon: 'success' })
      },
      fail: () => {
        wx.showToast({ title: '选择失败', icon: 'none' })
      }
    })
    this.setData({ showAvatarModal: false })
  },

  // 拍照
  takePhoto() {
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: ['camera'],
      cameraMode: 'back',
      success: res => {
        const tempFilePath = res.tempFiles[0].tempFilePath
        this.setData({ 'userInfo.avatar': tempFilePath }, () => {
          this.saveUserInfo()
        })
        wx.showToast({ title: '头像已更新', icon: 'success' })
      },
      fail: () => {
        wx.showToast({ title: '拍照失败', icon: 'none' })
      }
    })
    this.setData({ showAvatarModal: false })
  },

  // 编辑ID
  editId() {
    this.setData({
      showInputModal: true,
      inputTitle: '修改ID',
      inputType: 'number',
      inputPlaceholder: '请输入新ID',
      inputValue: this.data.userInfo.id,
      inputField: 'id'
    })
  },

  // 编辑昵称
  editNickname() {
    this.setData({
      showInputModal: true,
      inputTitle: '修改昵称',
      inputType: 'text',
      inputPlaceholder: '请输入新昵称',
      inputValue: this.data.userInfo.nickname,
      inputField: 'nickname'
    })
  },

  // 关闭输入弹窗
  closeInputModal() {
    this.setData({ showInputModal: false })
  },

  // 输入变化
  onInputChange(e) {
    this.setData({ inputValue: e.detail.value })
  },

  // 确认输入
  confirmInput() {
    const { inputValue, inputField } = this.data
    if (!inputValue) {
      wx.showToast({ title: '请输入内容', icon: 'none' })
      return
    }
    this.setData({
      [`userInfo.${inputField}`]: inputValue,
      showInputModal: false
    }, () => {
      this.saveUserInfo()
    })
    wx.showToast({ title: '修改成功', icon: 'success' })
  },

  // 编辑性别
  editGender() {
    this.setData({ showGenderModal: true })
  },

  // 关闭性别弹窗
  closeGenderModal() {
    this.setData({ showGenderModal: false })
  },

  // 选择性别
  selectGender(e) {
    const gender = e.currentTarget.dataset.gender
    this.setData({
      'userInfo.gender': gender,
      showGenderModal: false
    }, () => {
      this.saveUserInfo()
    })
    wx.showToast({ title: '性别已修改', icon: 'success' })
  },

  // 编辑生日
  editBirthday() {
    wx.showModal({
      title: '选择生日',
      editable: true,
      placeholderText: '请输入日期（如：2000-01-01）',
      success: res => {
        if (res.confirm && res.content) {
          const datePattern = /^\d{4}-\d{2}-\d{2}$/
          if (datePattern.test(res.content)) {
            this.setData({ 'userInfo.birthday': res.content }, () => {
              this.saveUserInfo()
            })
            wx.showToast({ title: '生日已修改', icon: 'success' })
          } else {
            wx.showToast({ title: '请输入正确格式：YYYY-MM-DD', icon: 'none' })
          }
        }
      }
    })
  }
})
