<script setup lang="ts">
import { ref } from 'vue';

import { Page } from '@vben/common-ui';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getExampleTableApi } from '#/views/mock-api';

defineOptions({
  name: 'StudentView',
});
interface StudentRowType {
  stuId: number;
  stuName: string;
  stuPwd: string;
  stuAge: number;
  stuEmail: string;
  stuPhone: string;
  createTime: string;
  updateTime: string;
}
// 查询表单值
const queryFormValues = ref<Partial<StudentRowType>>({});

// 表格配置
const gridOptions = useVbenVxeGrid<StudentRowType>({
  columns: [
    { type: 'seq', width: 50, title: '序号' },
    {
      field: 'stuName',
      minWidth: 120,
      title: '学生姓名',
    },
    {
      field: 'stuAge',
      title: '年龄',
      width: 100,
    },
    {
      field: 'stuEmail',
      minWidth: 200,
      title: '学生邮箱',
    },
    {
      field: 'stuPhone',
      title: '学生电话',
      width: 150,
    },
    {
      field: 'createTime',
      minWidth: 180,
      title: '创建时间',
    },
    {
      field: 'updateTime',
      minWidth: 180,
      title: '更新时间',
    },
  ],
  gridOptions: {
    autoResize: true,
    height: 'auto',
    maxHeight: '100%',
  },
  pagerConfig: {
    enabled: true,
    pageSize: 10,
  },
  proxyConfig: {
    ajax: {
      query: async ({ page }) => {
        return await getExampleTableApi({
          page: page.currentPage,
          pageSize: page.pageSize,
          ...queryFormValues.value,
        });
      },
    },
  },
  toolbarConfig: {
    enabled: true,
    refresh: true,
    zoom: true,
  },
});

const [Grid, gridApi] = gridOptions;

// 查询
function handleQuery() {
  gridApi.query();
}

// 重置
function handleReset() {
  queryFormValues.value = {};
  handleQuery();
}
</script>

<template>
  <Page
    auto-content-height
    content-class="flex flex-col gap-4"
    description="学生只能查看数据，无法进行编辑、删除操作"
    title="学生信息查看"
  >
    <!-- 查询表单 -->
    <div class="bg-background rounded-lg p-4">
      <div class="mb-4 text-base font-semibold">查询条件</div>
      <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div>
          <label class="mb-1 block text-sm">姓名</label>
          <input
            v-model="queryFormValues.stuName"
            class="bg-background border-input w-full rounded-md border px-3 py-2"
            placeholder="请输入姓名"
          />
        </div>
        <div class="flex items-end gap-2">
          <button
            class="bg-primary text-primary-foreground hover:bg-primary/90 rounded-md px-4 py-2"
            @click="handleQuery"
          >
            查询
          </button>
          <button
            class="border-input hover:bg-accent rounded-md border px-4 py-2"
            @click="handleReset"
          >
            重置
          </button>
        </div>
      </div>
    </div>

    <!-- 表格 -->
    <div class="flex flex-1 flex-col overflow-hidden">
      <Grid class="flex-1 overflow-hidden" />
    </div>
  </Page>
</template>
