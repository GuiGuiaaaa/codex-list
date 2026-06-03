<template>
  <footer class="footer">
    <div class="container footer-inner">
      <div class="footer-brand">
        <a href="#" class="logo" @click.prevent="scrollToTop">
          <span class="logo-icon">✦</span>
          <span class="logo-text">星陨纪元</span>
        </a>
        <p>© 2026 Starfall Studios. All rights reserved.</p>
      </div>
      <div class="footer-links">
        <div class="footer-col">
          <h4>游戏</h4>
          <a href="#features" @click.prevent="smoothScroll('#features')">特色</a>
          <a href="#classes" @click.prevent="smoothScroll('#classes')">职业</a>
          <a href="#gallery" @click.prevent="smoothScroll('#gallery')">图库</a>
        </div>
        <div class="footer-col">
          <h4>社区</h4>
          <a href="#" @click.prevent>官方论坛</a>
          <a href="#" @click.prevent>Discord</a>
          <a href="#" @click.prevent>Wiki</a>
        </div>
        <div class="footer-col">
          <h4>支持</h4>
          <a href="#" @click.prevent>客服中心</a>
          <a href="#" @click.prevent>用户协议</a>
          <a href="#" @click.prevent>隐私政策</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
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
}
</script>

