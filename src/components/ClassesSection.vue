<template>
  <section class="classes" id="classes">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">选择职业</h2>
        <p class="section-subtitle">找到属于你的战斗风格</p>
      </div>
      <div class="classes-grid">
        <div
          v-for="(cls, index) in classes"
          :key="index"
          class="class-card"
          data-animate
          :style="{ transitionDelay: (index * 0.06) + 's' }"
        >
          <div class="class-img-wrapper">
            <div class="class-img" :style="{ background: cls.gradient }">
              <span class="class-emoji" v-html="cls.emoji"></span>
            </div>
          </div>
          <div class="class-info">
            <h3>{{ cls.name }}</h3>
            <span class="class-role">{{ cls.role }}</span>
            <p>{{ cls.desc }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const classes = [
  { name: "圣骑士", role: "坦克 / 辅助", desc: "以神圣之力守护队友，坚不可摧的前线壁垒。", emoji: "🛡️", gradient: "linear-gradient(135deg, #c0392b, #e74c3c)" },
  { name: "游侠", role: "远程 / 输出", desc: "百步穿杨的神射手，在敌人靠近之前便已结束战斗。", emoji: "🏹", gradient: "linear-gradient(135deg, #1e8449, #27ae60)" },
  { name: "法师", role: "法术 / 爆发", desc: "掌控元素之力的奥术大师，毁天灭地的法术风暴。", emoji: "🔮", gradient: "linear-gradient(135deg, #2c3e7c, #3498db)" },
  { name: "刺客", role: "近战 / 爆发", desc: "暗影中的舞者，一击必杀后悄然消失。", emoji: "🗡️", gradient: "linear-gradient(135deg, #5a3d2b, #8e6b4f)" },
  { name: "术士", role: "法术 / 持续", desc: "与恶魔签订契约，以生命为代价换取禁忌之力。", emoji: "🔥", gradient: "linear-gradient(135deg, #8e1600, #e67e22)" },
  { name: "死灵术士", role: "召唤 / 控制", desc: "号令亡灵大军，以黑暗之力吞噬一切敌人。", emoji: "💀", gradient: "linear-gradient(135deg, #7d3c98, #a569bd)" },
]
</script>

