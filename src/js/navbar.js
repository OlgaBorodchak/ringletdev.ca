export function initNavbar() {
  let resizeTimer
  window.addEventListener('resize', () => {
    document.body.classList.add('no-transition')
    clearTimeout(resizeTimer)
    resizeTimer = setTimeout(
      () => document.body.classList.remove('no-transition'),
      100,
    )
  })

  const toggle = document.querySelector('.nav-toggle')
  const navList = document.querySelector('.nav-list')
  if (!toggle || !navList) return

  const setOpen = (isOpen) => {
    navList.classList.toggle('is-open', isOpen)
    toggle.setAttribute('aria-expanded', isOpen)
  }

  toggle.addEventListener('click', () => {
    setOpen(!navList.classList.contains('is-open'))
  })

  navList.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => setOpen(false))
  })

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navList.classList.contains('is-open')) {
      setOpen(false)
      toggle.focus()
    }
  })
}

export function revealPage() {
  const root = document.documentElement
  const id = decodeURIComponent(window.location.hash.slice(1))
  const target = id && document.getElementById(id)

  document.fonts.ready.then(() => {
    if (target) target.scrollIntoView({ behavior: 'instant', block: 'start' })
    requestAnimationFrame(() => root.classList.remove('is-loading'))
  })
}
