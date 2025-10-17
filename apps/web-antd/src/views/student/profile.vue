<script setup lang="ts">
import { reactive } from 'vue';

// 模拟学生信息数据
const studentInfo = reactive({
  studentId: '2021001001',
  name: '张三',
  gender: '男',
  age: 20,
  major: '计算机科学与技术',
  phone: '13800138000',
});
</script>

<template>
  <div
    class="min-h-screen p-6"
    style="
      background: linear-gradient(135deg, rgb(28 30 35) 0%, rgb(35 38 45) 100%);
    "
  >
    <div class="mb-6">
      <h2 class="mb-2 text-2xl font-bold text-gray-100">个人信息</h2>
      <p class="text-gray-400">查看和管理您的个人信息</p>
    </div>

    <div
      class="rounded-lg p-8 shadow-xl"
      style="background: rgb(40 42 48 / 60%); backdrop-filter: blur(10px)"
    >
      <!-- 个人信息卡片 -->
      <div class="mx-auto max-w-md">
        <div class="space-y-4">
          <div class="info-item">
            <label class="info-label">学号</label>
            <div class="info-value">{{ studentInfo.studentId }}</div>
          </div>

          <div class="info-item">
            <label class="info-label">姓名</label>
            <div class="info-value">{{ studentInfo.name }}</div>
          </div>

          <div class="info-item">
            <label class="info-label">性别</label>
            <div class="info-value">{{ studentInfo.gender }}</div>
          </div>

          <div class="info-item">
            <label class="info-label">年龄</label>
            <div class="info-value">{{ studentInfo.age }}</div>
          </div>

          <div class="info-item">
            <label class="info-label">专业</label>
            <div class="info-value">{{ studentInfo.major }}</div>
          </div>

          <div class="info-item">
            <label class="info-label">电话号码</label>
            <div class="info-value">{{ studentInfo.phone }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.info-item {
  @apply flex flex-col;
}

.info-label {
  @apply mb-1 text-sm text-gray-400;
}

.info-value {
  @apply text-base font-medium text-gray-100;
}
</style>
