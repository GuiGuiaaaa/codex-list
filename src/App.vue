<template>
  <AppNavbar :scrolled="scrolled" />
  <HeroSection />
  <FeaturesSection />
  <ClassesSection />
  <GallerySection />
  <NewsSection />
  <CtaSection />
  <AppFooter />
</template>

<script setup>
import { useScrollAnimations } from "./composables/useScrollAnimations"
import AppNavbar from "./components/AppNavbar.vue"
import HeroSection from "./components/HeroSection.vue"
import FeaturesSection from "./components/FeaturesSection.vue"
import ClassesSection from "./components/ClassesSection.vue"
import GallerySection from "./components/GallerySection.vue"
import NewsSection from "./components/NewsSection.vue"
import CtaSection from "./components/CtaSection.vue"
import AppFooter from "./components/AppFooter.vue"

const { scrolled } = useScrollAnimations()
</script>

