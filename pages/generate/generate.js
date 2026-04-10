Page({
  data: { originalImg: "", resultImg: "/images/default.png" },
  onLoad(options) { this.setData({ originalImg: options.img }) },
  regenerate() { wx.showToast({ title: "Agent1 重新生成中", icon: "none" }) },
  saveWork() {
    const app = getApp()
    app.globalData.workList.push(this.data.resultImg)
    wx.showToast({ title: "保存成功" })
  }
})