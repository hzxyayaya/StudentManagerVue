<script lang="ts" setup>
import type { VxeGridProps } from '#/adapter/vxe-table';
import type { Log } from '#/api/log';

import { useVbenVxeGrid } from '#/adapter/vxe-table';

import { getLogListApi } from './mock-data';

const gridOptions: VxeGridProps<Log> = {
  checkboxConfig: {
    highlight: true,
    labelField: 'name',
  },
  stripe: true,
  columns: [
    { title: '序号', type: 'seq', width: 50 },
    { field: 'userName', title: '用户名' },
    { field: 'userRole', title: '角色', width: 100 },
    { field: 'path', title: '请求路径' },
    { field: 'method', title: '请求方法' },
    { field: 'statusCode', title: '状态码' },
    { field: 'spendTime', title: '响应时间' },
    {
      field: 'timestamp',
      title: '时间戳',
      formatter: ({ cellValue }) => {
        if (!cellValue) return '';
        // 如果是 ISO 格式，只取日期部分
        if (cellValue.includes('T')) {
          return cellValue.replace('T', ' ').split('.')[0];
        }
        return cellValue;
      },
      width: 180,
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
    export: true,
    import: true,
    refresh: true,
  },
  proxyConfig: {
    ajax: {
      query: async ({ page }) => {
        return await getLogListApi({
          page: page.currentPage,
          pageSize: page.pageSize,
        });
      },
    },
  },
};

const [Grid] = useVbenVxeGrid({ gridOptions });
</script>

<template>
  <div class="vp-raw w-full">
    <Grid table-title="日志列表" />
    <Modal />
  </div>
</template>
