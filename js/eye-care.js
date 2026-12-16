(() => {
  const root = document.documentElement
  const key = 'eye-care'

  // 在正文显示前恢复配色，避免翻页时先显示白底。
  try {
    if (localStorage.getItem(key) === 'on') root.setAttribute('data-eye-care', '')
  } catch {
    // 浏览器禁用本地存储时，仍可在当前页面切换。
  }

  document.addEventListener('DOMContentLoaded', () => {
    const menu = document.getElementById('rightside-config-hide')
    if (!menu) return

    const button = document.createElement('button')
    button.id = 'eye-care'
    button.type = 'button'
    button.setAttribute('aria-label', '护眼模式')
    button.innerHTML = '<i class="fas fa-eye" aria-hidden="true"></i>'

    const updateButton = () => {
      const enabled = root.hasAttribute('data-eye-care')
      button.setAttribute('aria-pressed', String(enabled))
      button.title = enabled ? '关闭护眼模式' : '开启护眼模式'
    }

    button.addEventListener('click', () => {
      const enabled = root.toggleAttribute('data-eye-care')
      updateButton()
      try {
        localStorage.setItem(key, enabled ? 'on' : 'off')
      } catch {
        // 只保留当前页面的选择。
      }
    })

    updateButton()
    menu.prepend(button)
  })
})()
