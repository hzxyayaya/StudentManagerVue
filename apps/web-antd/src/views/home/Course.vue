<script lang="ts" setup>
import type { VbenFormProps } from '@vben/common-ui';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { confirm, useVbenModal } from '@vben/common-ui';

import { Button, message } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteStudentApi } from '#/api/student';

import ExtraModal from './CourseSubmit.vue';
import { getCourseListApi } from './mock-data';

interface CourseRowType {
  id: number;
  courseId: string;
  courseName: string;
  preCourseId?: string;
  credits: number;
}

const formOptions: VbenFormProps = {
  // 默认展开
  collapsed: false,
  schema: [
    {
      component: 'Input',
      componentProps: {
        placeholder: '请输入课程编号',
      },
      fieldName: 'courseId',
      label: '课程编号',
    },
    {
      component: 'Input',
      componentProps: {
        placeholder: '请输入课程名',
      },
      fieldName: 'courseName',
      label: '课程名',
    },
  ],
  // 控制表单是否显示折叠按钮
  showCollapseButton: false,
  // 是否在字段值改变时提交表单
  submitOnChange: false,
  // 按下回车时是否提交表单
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<CourseRowType> = {
  checkboxConfig: {
    highlight: true,
    labelField: 'name',
  },
  stripe: true,
  columns: [
    { title: '序号', type: 'seq', width: 50 },
    { field: 'courseId', title: '课程号' },
    { field: 'courseName', title: '课程名' },
    { field: 'preCourseId', title: '先修课号' },
    { field: 'credits', title: '课程学分' },

    {
      cellRender: {
        name: 'CellLink',
        props: { text: ['编辑', '删除'], actions: ['edit', 'delete'] },
      },
      field: 'action',
      slots: { default: 'action' },
      title: '操作',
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
      query: async ({ page }, formValues) => {
        // form 包含查询表单的数据
        return await getCourseListApi({
          page: page.currentPage,
          pageSize: page.pageSize,
          // 传递查询参数
          ...formValues,
        });
      },
    },
  },
};

const [Grid, gridApi] = useVbenVxeGrid({ formOptions, gridOptions });

const editRow = (row: CourseRowType) => {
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
  deleteStudentApi(id).then(() => {
    gridApi.reload();
    message.success('删除成功');
  });
};

const addCourse = () => {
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
    <Grid table-title="课程信息">
      <template #action="{ row }">
        <Button type="link" @click="editRow(row)" style="margin-right: 8px">
          编辑
        </Button>
        <Button type="link" danger @click="confirmDelete(row.id)">
          删除
        </Button>
      </template>

      <template #toolbar-tools>
        <!-- Add toolbar tools content here if needed -->
        <Button type="primary" @click="addCourse"> 添加 </Button>
      </template>
    </Grid>
    <Modal />
  </div>
</template>
