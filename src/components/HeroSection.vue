<template>
  <section class="hero" id="hero">
    <div class="hero-bg">
      <div class="parallax-stars" id="stars-parallax">
        <style v-html="starStyle"></style>
        <div v-for="i in 80" :key="i" :class="'star-' + (i - 1)"></div>
      </div>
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
        <a href="#cta" class="btn btn-primary btn-lg">立即预购</a>
        <a href="#trailer" class="btn btn-outline btn-lg">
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
import { useParallaxStars } from "../composables/useScrollAnimations"

const { starStyle } = useParallaxStars()
</script>

