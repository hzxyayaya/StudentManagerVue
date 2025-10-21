<script setup lang="ts">
import type { Student } from '#/api/student';

import { onMounted, ref } from 'vue';

import { useUserStore } from '@vben/stores';

import { getStudentById } from '#/api/student';

// 学生信息（异步获取）
const studentInfo = ref<null | Student>(null);
const userInfo = useUserStore().userInfo;
onMounted(async () => {
  const id = Number(userInfo?.userId ?? 0);
  const safeId = Number.isFinite(id) ? id : 0;
  studentInfo.value = await getStudentById(safeId);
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
      <div
        v-if="studentInfo"
        class="rounded-lg p-8 shadow-xl"
        style="background: rgb(40 42 48 / 60%); backdrop-filter: blur(10px)"
      >
        <div
          class="rounded-lg p-8 shadow-xl"
          style="background: rgb(40 42 48 / 60%); backdrop-filter: blur(10px)"
        >
          <!-- 个人信息卡片 -->
          <div class="mx-auto max-w-md">
            <div class="space-y-4">
              <div class="info-item">
                <label class="info-label">学号</label>
                <div class="info-value">{{ studentInfo.stuId }}</div>
              </div>

              <div class="info-item">
                <label class="info-label">姓名</label>
                <div class="info-value">{{ studentInfo.stuName }}</div>
              </div>

              <div class="info-item">
                <label class="info-label">性别</label>
                <div class="info-value">{{ studentInfo.gender }}</div>
              </div>

              <div class="info-item">
                <label class="info-label">出生日期</label>
                <div class="info-value">
                  {{ studentInfo.birthDate }}
                </div>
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
