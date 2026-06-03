<template>
  <section class="gallery" id="gallery">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">游戏截图</h2>
        <p class="section-subtitle">一窥艾斯特拉大陆的壮丽景色</p>
      </div>
      <div class="gallery-grid">
        <div
          v-for="(item, index) in galleryItems"
          :key="index"
          class="gallery-item"
          :class="{ large: item.large }"
          data-animate
        >
          <div class="gallery-placeholder">
            <span v-html="item.icon"></span>
            <small>{{ item.label }}</small>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const galleryItems = [
  { icon: "🏔️", label: "霜脊山脉", large: true },
  { icon: "🏙️", label: "王都·艾瑟琳", large: false },
  { icon: "🌲", label: "幽暗密林", large: false },
  { icon: "⚔️", label: "Boss 战", large: false },
  { icon: "🔥", label: "深渊裂隙", large: true },
]
</script>

