import { onMounted, onUnmounted, ref } from "vue"

export function useScrollAnimations() {
  const scrolled = ref(false)

  let observer = null

  const handleScroll = () => {
    scrolled.value = window.scrollY > 80
  }

  onMounted(() => {
    window.addEventListener("scroll", handleScroll)

    // IntersectionObserver for [data-animate] elements
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible")
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    )

    // Observe elements after next tick to ensure DOM is ready
    setTimeout(() => {
      document.querySelectorAll("[data-animate]").forEach((el) => observer.observe(el))
    }, 0)
  })

  onUnmounted(() => {
    window.removeEventListener("scroll", handleScroll)
    if (observer) observer.disconnect()
  })

  return { scrolled }
}

export function useParallaxStars() {
  const starStyle = ref("")

  onMounted(() => {
    // Inject twinkle keyframe
    const style = document.createElement("style")
    style.textContent = `
      @keyframes twinkle {
        0%, 100% { opacity: 0.15; }
        50% { opacity: 0.7; }
      }
    `
    document.head.appendChild(style)

    // Generate star styles
    const stars = []
    for (let i = 0; i < 80; i++) {
      const size = Math.random() * 3 + 1
      stars.push({
        size: size + "px",
        left: Math.random() * 100 + "%",
        top: Math.random() * 100 + "%",
        opacity: Math.random() * 0.6 + 0.1,
        duration: Math.random() * 3 + 2 + "s",
        delay: Math.random() * 3 + "s",
      })
    }

    // Parallax effect
    const handleParallax = () => {
      const el = document.getElementById("stars-parallax")
      if (el) {
        el.style.transform = "translateY(" + window.scrollY * 0.3 + "px)"
      }
    }
    window.addEventListener("scroll", handleParallax)

    // Assign stars to ref for template rendering
    starStyle.value = stars
      .map(
        (s, i) =>
          `.star-${i} {
            position: absolute;
            width: ${s.size};
            height: ${s.size};
            background: #fff;
            border-radius: 50%;
            left: ${s.left};
            top: ${s.top};
            opacity: ${s.opacity};
            animation: twinkle ${s.duration} ease-in-out infinite;
            animation-delay: ${s.delay};
          }`
      )
      .join("\n")
  })

  return { starStyle }
}

