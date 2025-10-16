<script setup lang="ts">
import { useRouter } from 'vue-router';

import { MdiKeyboardEsc } from '@vben/icons';
import { useUserStore } from '@vben/stores';

import { Button, Card, Space } from 'ant-design-vue';
// 跳转路由
const router = useRouter();

const changeRoute = () => {
  router.push({
    path: '/demos/ant-design',
  });
};
// eslint-disable-next-line no-console
console.log('后端返回:', useUserStore().userInfo?.roles);
</script>

<template>
  <div>
    <div>
      <h1>home page</h1>
    </div>

    <Card class="m-5" title="按钮">
      <Space>
        <Button @click="changeRoute">Default</Button>
        <Button type="primary"> Primary </Button>
        <Button> Info </Button>
        <Button danger> Error </Button>
      </Space>
    </Card>
    <Card class="m-5" title="图标">
      <MdiKeyboardEsc class="size-5" />
    </Card>
  </div>
</template>
