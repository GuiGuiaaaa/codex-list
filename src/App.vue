<template>
  <div id="page-top">
    <AppNavbar :scrolled="scrolled" />
    <HeroSection />
    <FeaturesSection />
    <ClassesSection />
    <GallerySection />
    <NewsSection />
    <CtaSection />
    <AppFooter />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue"
import AppNavbar from "./components/AppNavbar.vue"
import HeroSection from "./components/HeroSection.vue"
import FeaturesSection from "./components/FeaturesSection.vue"
import ClassesSection from "./components/ClassesSection.vue"
import GallerySection from "./components/GallerySection.vue"
import NewsSection from "./components/NewsSection.vue"
import CtaSection from "./components/CtaSection.vue"
import AppFooter from "./components/AppFooter.vue"

const scrolled = ref(false)

function handleScroll() {
  scrolled.value = window.scrollY > 80
}

let observer = null

onMounted(() => {
  window.addEventListener("scroll", handleScroll)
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
  requestAnimationFrame(() => {
    document.querySelectorAll("[data-animate]").forEach((el) => observer.observe(el))
  })
})

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll)
  if (observer) observer.disconnect()
})
</script>