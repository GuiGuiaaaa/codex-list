<template>
  <header class="navbar" :class="{ scrolled }" id="navbar">
    <div class="container nav-inner">
      <a href="#" class="logo" @click.prevent="scrollToTop">
        <span class="logo-icon">✦</span>
        <span class="logo-text">星陨纪元</span>
      </a>
      <nav class="nav-links" :class="{ open: menuOpen }">
        <a href="#hero" @click="closeMenu">首页</a>
        <a href="#features" @click="closeMenu">特色</a>
        <a href="#classes" @click="closeMenu">职业</a>
        <a href="#gallery" @click="closeMenu">图库</a>
        <a href="#news" @click="closeMenu">资讯</a>
      </nav>
      <a href="#cta" class="btn btn-primary btn-sm" @click.prevent="smoothScroll('#cta')">立即预购</a>
      <button class="hamburger" id="hamburger" aria-label="菜单" @click="toggleMenu">
        <span></span><span></span><span></span>
      </button>
    </div>
  </header>
</template>

<script setup>
import { ref } from "vue"

defineProps({
  scrolled: Boolean,
})

const menuOpen = ref(false)

function toggleMenu() {
  menuOpen.value = !menuOpen.value
}

function closeMenu() {
  menuOpen.value = false
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" })
}

function smoothScroll(href) {
  const target = document.querySelector(href)
  if (target) {
    const navHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--nav-height"))
    const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 16
    window.scrollTo({ top, behavior: "smooth" })
  }
  closeMenu()
}
</script>

