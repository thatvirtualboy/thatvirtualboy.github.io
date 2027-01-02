(() => {
  const stage = document.querySelector('.stage')
  const button = document.querySelector('#try')
  const status = stage.querySelector('[role="status"]')
  let timer
  button.hidden = false
  button.addEventListener('click', () => {
    clearTimeout(timer)
    const reset = stage.classList.contains('closed') || stage.classList.contains('ticking')
    stage.classList.remove('ticking', 'closed')
    button.querySelector('span').textContent = reset ? 'Finish the last task' : 'Reset the demo'
    if (reset) {
      status.textContent = 'Four out of five tasks done.'
      return
    }
    const complete = () => {
      stage.classList.remove('ticking')
      stage.classList.add('closed')
      status.textContent = 'Finished the release notes. Five tasks done. Goal met on Mac and iPhone.'
    }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      complete()
    } else {
      stage.classList.add('ticking')
      timer = setTimeout(complete, 190)
    }
  })

  const slides = [...document.querySelectorAll('.slides details')]
  const screens = [...document.querySelectorAll('[data-screen]')]
  for (const item of slides) {
    item.addEventListener('toggle', () => {
      if (!item.open) return
      for (const other of slides) if (other !== item) other.open = false
      for (const screen of screens) screen.hidden = screen.dataset.screen !== item.dataset.show
    })
  }
})()
