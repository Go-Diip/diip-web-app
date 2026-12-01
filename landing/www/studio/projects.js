const switcher = document.querySelector(".switcher")
const tabs = [...switcher.querySelectorAll("button")]
const panels = tabs.map(tab =>
  document.getElementById(tab.getAttribute("aria-controls"))
)

function selectProject(index) {
  tabs.forEach((tab, i) => {
    const selected = i === index
    tab.setAttribute("aria-selected", String(selected))
    tab.tabIndex = selected ? 0 : -1
    panels[i].hidden = !selected
  })
}

switcher.setAttribute("role", "tablist")
tabs.forEach((tab, i) => {
  tab.id = `${panels[i].id}-tab`
  tab.setAttribute("role", "tab")
  panels[i].setAttribute("role", "tabpanel")
  panels[i].setAttribute("aria-labelledby", tab.id)
  panels[i].tabIndex = 0
  tab.addEventListener("click", () => selectProject(i))
  tab.addEventListener("keydown", event => {
    const destinations = {
      ArrowLeft: (i + tabs.length - 1) % tabs.length,
      ArrowRight: (i + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }
    if (!(event.key in destinations)) return
    event.preventDefault()
    const next = destinations[event.key]
    selectProject(next)
    tabs[next].focus()
  })
})
selectProject(0)
switcher.hidden = false
