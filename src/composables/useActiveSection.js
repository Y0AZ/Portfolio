import { onMounted, onUnmounted, ref } from 'vue'

export function useActiveSection(ids) {
  const active = ref(ids[0])

  function update() {
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
    const reached = ids.filter((id) => document.getElementById(id)?.getBoundingClientRect().top < window.innerHeight * 0.4)
    active.value = atBottom ? ids.at(-1) : (reached.at(-1) ?? ids[0])
  }

  onMounted(() => {
    update()
    window.addEventListener('scroll', update, { passive: true })
  })
  onUnmounted(() => window.removeEventListener('scroll', update))

  return active
}
