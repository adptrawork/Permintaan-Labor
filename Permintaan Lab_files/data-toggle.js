const dataToggle = (event) => {
  const target = event.target.closest('[data-toggle]')
  if (!target) return

  const selectors = target.getAttribute('data-toggle')
  const elements = document.querySelectorAll(selectors)
  elements.forEach((element) => {
    element.classList.toggle('toggled')
  })
}

const body = document.querySelector('body')
body.addEventListener('click', dataToggle)
