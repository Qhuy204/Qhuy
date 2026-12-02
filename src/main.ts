import '@fontsource-variable/bricolage-grotesque/wdth.css'
import '@fontsource/public-sans/400.css'
import '@fontsource/public-sans/500.css'
import '@fontsource/jetbrains-mono/400.css'
import '@fontsource/jetbrains-mono/500.css'
import './style.css'

// Draw the annotation boxes when they scroll into view.
const io = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add('in')
        io.unobserve(e.target)
      }
    }
  },
  { threshold: 0.35 },
)
document.querySelectorAll('.ann, .box').forEach((el) => io.observe(el))

const bar = document.querySelector('.bar')!
const onScroll = () => bar.classList.toggle('scrolled', scrollY > 8)
addEventListener('scroll', onScroll, { passive: true })
onScroll()
