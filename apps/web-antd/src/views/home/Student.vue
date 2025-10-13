<!-- eslint-disable no-console -->

<script lang="ts" setup>
import type { VbenFormProps } from '@vben/common-ui';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { confirm, useVbenModal } from '@vben/common-ui';

import { Button, message } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteStudentApi } from '#/api/student';

import { getStudentListApi } from '../mock-api';
import ExtraModal from './modal.vue';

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
const formOptions: VbenFormProps = {
  // 默认展开
  collapsed: false,
  schema: [
    {
      component: 'Input',
      componentProps: {
        placeholder: '请输入姓名',
      },
      fieldName: 'stuName',
      label: '姓名',
    },
  ],
  // 控制表单是否显示折叠按钮
  showCollapseButton: false,
  // 是否在字段值改变时提交表单
  submitOnChange: false,
  // 按下回车时是否提交表单
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<StudentRowType> = {
  checkboxConfig: {
    highlight: true,
    labelField: 'name',
  },
  columns: [
    { title: '序号', type: 'seq', width: 50 },
    { field: 'stuName', title: '学生姓名', width: 100 },
    { field: 'stuPwd', title: '密码', width: 100 },
    { field: 'stuAge', title: '年龄', width: 50 },
    { field: 'stuEmail', title: '学生邮箱', width: 160 },
    { field: 'stuPhone', title: '学生电话', width: 100 },
    {
      field: 'createTime',
      formatter: 'formatDateTime',
      title: '创建时间',
      width: 160,
    },
    {
      field: 'updateTime',
      formatter: 'formatDateTime',
      title: '更新时间',
      width: 160,
    },
    {
      cellRender: {
        name: 'CellLink',
        props: { text: ['编辑', '删除'], actions: ['edit', 'delete'] },
      },
      field: 'action',
      fixed: 'right',
      slots: { default: 'action' },
      title: '操作',
      width: 150,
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
      query: async ({ page, form }) => {
        // form 包含查询表单的数据
        return await getStudentListApi({
          page: page.currentPage,
          pageSize: page.pageSize,
          // 传递查询参数
          form,
        });
      },
    },
  },
};

const [Grid, gridApi] = useVbenVxeGrid({ formOptions, gridOptions });

// 手动查询函数
const handleSearch = (searchParams: Record<string, any>) => {
  // 使用查询参数重新加载数据
  gridApi.query(searchParams);
};

const editRow = (row: StudentRowType) => {
  console.log('id:', row.stuId);
  modalApi
    .setData({
      content: row,
      type: 'edit',
      // payload: '外部传递的数据 payload',
    })
    .open();
};
const confirmDelete = (id: number) => {
  confirm('删除后数据无法恢复，请谨慎操作！', '确认删除吗？').then(() => {
    deleteRow(id);
  });
};
const deleteRow = (id: number) => {
  console.log('id:', id);
  deleteStudentApi(id).then(() => {
    gridApi.reload();
    message.success('删除成功');
  });
};

const addStudent = () => {
  modalApi
    .setData({
      content: null, // 新增时不传递内容
      type: 'add',
      // payload: '外部传递的数据 payload',
    })
    .open();
};

const [Modal, modalApi] = useVbenModal({
  // 连接抽离的组件
  connectedComponent: ExtraModal,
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
    <Grid table-title="数据列表">
      <template #action="{ row }">
        <Button type="link" @click="editRow(row)" style="margin-right: 8px">
          编辑
        </Button>
        <Button type="link" danger @click="confirmDelete(row.stuId)">
          删除
        </Button>
      </template>

      <template #toolbar-tools>
        <!-- Add toolbar tools content here if needed -->
        <Button type="primary" @click="addStudent"> 添加 </Button>
      </template>

      <!-- 查询表单的操作按钮 -->
      <template #form-action="{ form }">
        <Button type="primary" @click="handleSearch(form)"> 查询 </Button>
      </template>
    </Grid>
    <Modal />
  </div>
</template>
