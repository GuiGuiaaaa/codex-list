<template>
  <section class="features" id="features">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">游戏特色</h2>
        <p class="section-subtitle">探索前所未见的开放世界</p>
      </div>
      <div class="features-grid">
        <div
          v-for="(item, index) in features"
          :key="index"
          class="feature-card"
          data-animate
          :style="{ transitionDelay: (index * 0.06) + 's' }"
        >
          <div class="feature-icon" v-html="item.icon"></div>
          <h3>{{ item.title }}</h3>
          <p>{{ item.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const features = [
  { icon: "🌍", title: "无缝开放世界", desc: "横跨七大王国、面积超过 120 平方公里的无缝地图，从雪山之巅到深渊裂隙，任意探索。" },
  { icon: "⚔️", title: "动态战斗系统", desc: "告别站桩输出，基于物理引擎的实时战斗系统，连招、格挡、闪避，尽在你手。" },
  { icon: "🏰", title: "玩家驱动经济", desc: "完全由玩家主导的交易市场、城池建设与领土争夺，你的每个选择都将改变世界格局。" },
  { icon: "🎭", title: "分支叙事", desc: "超过 200 万字的剧情文本，数百个分支选择，每个决定都将导向不同的结局。" },
  { icon: "🎨", title: "次时代画质", desc: "采用虚幻引擎 5 打造，实时光线追踪与 Nanite 虚拟几何体技术带来电影级视觉体验。" },
  { icon: "🎵", title: "殿堂级配乐", desc: "由伦敦交响乐团倾情演奏，动态配乐系统根据战斗、探索、剧情自动切换。" },
]
</script>

