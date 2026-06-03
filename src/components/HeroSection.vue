<template>
  <section class="hero" id="hero">
    <div class="hero-bg">
      <div class="parallax-stars" id="stars-parallax"></div>
      <div class="hero-overlay"></div>
    </div>
    <div class="container hero-content">
      <p class="hero-subtitle">2026 年度 MMORPG 巨作</p>
      <h1 class="hero-title">
        <span class="title-line">星辰陨落，</span>
        <span class="title-line accent">英雄崛起</span>
      </h1>
      <p class="hero-desc">
        踏入被虚空撕裂的艾斯特拉大陆，选择你的命运，召集盟友，<br>
        在诸神黄昏中书写属于你的传奇。
      </p>
      <div class="hero-actions">
        <a href="#cta" class="btn btn-primary btn-lg" @click.prevent="goTo('#cta')">立即预购</a>
        <a href="#" class="btn btn-outline btn-lg" @click.prevent>
          <span class="play-icon">▶</span> 观看预告片
        </a>
      </div>
      <div class="hero-stats">
        <div class="stat"><span class="stat-num">800万+</span><span class="stat-label">预注册玩家</span></div>
        <div class="stat"><span class="stat-num">12</span><span class="stat-label">独特职业</span></div>
        <div class="stat"><span class="stat-num">4.9</span><span class="stat-label">媒体评分</span></div>
      </div>
    </div>
    <div class="scroll-hint">
      <span>向下滚动探索</span>
      <div class="scroll-arrow"></div>
    </div>
  </section>
</template>

<script setup>
import { onMounted } from "vue"

function goTo(href) {
  const target = document.querySelector(href)
  if (target) {
    const h = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--nav-height"))
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - h - 16, behavior: "smooth" })
  }
}

onMounted(() => {
  const container = document.getElementById("stars-parallax")
  if (!container) return

  const style = document.createElement("style")
  style.textContent = "@keyframes twinkle { 0%,100% { opacity: 0.15; } 50% { opacity: 0.7; } }"
  style.id = "star-kf"
  if (!document.getElementById("star-kf")) document.head.appendChild(style)

  for (let i = 0; i < 80; i++) {
    const star = document.createElement("div")
    const s = Math.random() * 3 + 1
    Object.assign(star.style, {
      position: "absolute", width: s + "px", height: s + "px",
      background: "#fff", borderRadius: "50%",
      left: Math.random() * 100 + "%", top: Math.random() * 100 + "%",
      opacity: Math.random() * 0.6 + 0.1,
      animation: "twinkle " + (Math.random() * 3 + 2) + "s ease-in-out infinite",
      animationDelay: Math.random() * 3 + "s"
    })
    container.appendChild(star)
  }

  const onScroll = () => { container.style.transform = "translateY(" + window.scrollY * 0.3 + "px)" }
  window.addEventListener("scroll", onScroll)
})
</script>