<template>
  <section class="news" id="news">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">最新资讯</h2>
        <p class="section-subtitle">关注星陨纪元的最新动态</p>
      </div>
      <div class="news-grid">
        <article
          v-for="(item, index) in newsItems"
          :key="index"
          class="news-card"
          data-animate
        >
          <div class="news-date">{{ item.date }}</div>
          <h3>{{ item.title }}</h3>
          <p>{{ item.excerpt }}</p>
          <a href="#" class="news-link" @click.prevent>阅读更多 →</a>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
const newsItems = [
  { date: "2026.06.01", title: "全球预注册突破 800 万！开发团队致玩家的一封信", excerpt: "感谢每一位冒险者的支持与期待，我们将在公测时送出限定坐骑…" },
  { date: "2026.05.28", title: "开发者日记 #14：深渊裂隙副本设计揭秘", excerpt: "主策划带你深入了解游戏中最具挑战性的团队副本设计思路…" },
  { date: "2026.05.20", title: "全新 CG 预告片发布：诸神的黄昏", excerpt: "耗时 18 个月、由百人团队打造的剧情 CG 正式公开…" },
]
</script>

