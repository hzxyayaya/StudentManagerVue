<script lang="ts" setup>
import type { VxeGridProps } from '#/adapter/vxe-table';

import { useVbenModal } from '@vben/common-ui';

import { useVbenVxeGrid } from '#/adapter/vxe-table';

import { getMyGradesApi } from './mock-grade-data';

interface MyGradeRowType {
  id: number;
  courseId: string;
  courseName: string;
  credits: number;
  score: number;
}

const gridOptions: VxeGridProps<MyGradeRowType> = {
  checkboxConfig: {
    highlight: true,
    labelField: 'name',
  },
  stripe: true,
  columns: [
    { title: '序号', type: 'seq', width: 80 },
    { field: 'courseId', title: '课程编号' },
    { field: 'courseName', title: '课程名称' },
    { field: 'credits', title: '学分' },
    {
      field: 'score',
      title: '成绩',
      cellRender: {
        name: 'VxeTableCellRender',
      },
      slots: { default: 'score' },
    },
  ],
  keepSource: true,
  pagerConfig: {
    // 启用分页
    enabled: true,
    // 当前页码
    currentPage: 1,
    // 每页显示条数
    pageSize: 10,
    // 每页显示条数选项
    pageSizes: [5, 10, 20, 50, 100],
    // 总记录数
    total: 0,
    // 自定义分页信息显示
    perfect: true,
  },
  // 工具栏按钮事件
  toolbarConfig: {
    refresh: true,
  },
  proxyConfig: {
    ajax: {
      query: async ({ page }) => {
        // 获取我的成绩数据
        return await getMyGradesApi({
          page: page.currentPage,
          pageSize: page.pageSize,
        });
      },
    },
  },
};

const [Grid, gridApi] = useVbenVxeGrid({ gridOptions });

const [Modal, modalApi] = useVbenModal({
  // 连接抽离的组件
  // Modal关闭时检查是否需要刷新数据
  onOpenChange: (isOpen: boolean) => {
    if (!isOpen) {
      // Modal关闭时，检查是否有刷新标志
      const data = modalApi.getData();
      if (data?.refresh) {
        // 刷新表格数据
        gridApi.reload();
      }
    }
  },
});
</script>

<template>
  <div class="vp-raw w-full">
    <Grid table-title="我的成绩">
      <template #score="{ row }">
        <span
          :class="{
            'font-bold text-red-600': row.score < 60,
            'font-bold text-green-600': row.score >= 85,
            'font-bold text-blue-600': row.score >= 60 && row.score < 85,
          }"
        >
          {{ row.score }}
        </span>
      </template>
    </Grid>
    <Modal />
  </div>
</template>
