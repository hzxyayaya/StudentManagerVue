<script lang="ts" setup>
import type { AddGradeType, GradeRowType } from '#/api/grade';

import { ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { addGradeApi, updateGradeApi } from '#/api/grade';

const data = ref();

const [Modal, modalApi] = useVbenModal({
  draggable: true,
  cancelText: '重置',
  confirmText: '提交',
  onCancel() {
    formApi.resetForm();
    // modalApi.close();
  },
  async onConfirm() {
    // 检查表单数据
    const formValues = await formApi.getValues();
    // eslint-disable-next-line no-console
    console.log('表单当前数据:', formValues);

    // 提交表单
    formApi.submitForm();
  },
  onOpenChange(isOpen: boolean) {
    if (isOpen) {
      data.value = modalApi.getData<Record<string, any>>();
      // message.info(data.value.type === 'add' ? '新增学生' : '编辑学生');
      // 延迟设置表单值，确保表单已经渲染完成
      setTimeout(() => {
        if (data.value && formApi) {
          formApi.setValues({
            id: data.value.content.id || '', // 设置ID
            stuId: data.value.content.stuId || '',
            stuName: data.value.content.stuName || '',
            courseId: data.value.content.courseId || '',
            courseName: data.value.content.courseName || '',
            score: data.value.content.score || 0,
          });
        }
      }, 100);
    } else {
      // 关闭时清空表单
      formApi.resetForm();
    }
  },
});

const [BaseForm, formApi] = useVbenForm({
  // 所有表单项共用，可单独在表单内覆盖
  commonConfig: {
    // 所有表单项
    componentProps: {
      class: 'w-full',
    },
  },
  submitButtonOptions: {
    show: false,
  },
  resetButtonOptions: {
    show: false,
  },
  // 提交函数
  // formApi.setFormOptions({ resetButtonOptions: { show: false } });

  handleSubmit: onSubmit,
  // 垂直布局，label和input在不同行，值为vertical
  // 水平布局，label和input在同一行
  layout: 'horizontal',
  schema: [
    {
      // 隐藏的ID字段
      component: 'Input',
      componentProps: {
        type: 'hidden',
      },
      fieldName: 'id',
      label: '',
    },
    {
      // 组件需要在 #/adapter.ts内注册，并加上类型
      component: 'Input',
      // 对应组件的参数
      componentProps: {
        placeholder: '请输入学号',
      },
      // 字段名
      fieldName: 'stuId',
      // 界面显示的label
      label: '学号',
    },
    {
      // 组件需要在 #/adapter.ts内注册，并加上类型
      component: 'Input',
      // 对应组件的参数
      componentProps: {
        placeholder: '请输入学生姓名',
      },
      // 字段名
      fieldName: 'stuName',
      // 界面显示的label
      label: '学生姓名',
    },
    {
      // 组件需要在 #/adapter.ts内注册，并加上类型
      component: 'Input',
      // 对应组件的参数
      componentProps: {
        placeholder: '请输入课程号',
      },
      // 字段名
      fieldName: 'courseId',
      // 界面显示的label
      label: '课程号',
    },
    {
      // 组件需要在 #/adapter.ts内注册，并加上类型
      component: 'Input',
      // 对应组件的参数
      componentProps: {
        placeholder: '请输入课程名称',
      },
      // 字段名
      fieldName: 'courseName',
      // 界面显示的label
      label: '课程名称',
    },

    {
      // 组件需要在 #/adapter.ts内注册，并加上类型
      component: 'Input',
      // 对应组件的参数
      componentProps: {
        placeholder: '请输入成绩',
      },
      // 字段名
      fieldName: 'score',
      // 界面显示的label
      label: '成绩',
    },
  ],
  // wrapperClass: 'grid-cols-1',
});

// 表单数据已在 onOpenChange 中直接处理

async function onSubmit(values: Record<string, any>) {
  if (data.value.type === 'add') {
    // 这里可以调用新增API，例如：
    // await addGradeApi(values as addGradeParams);
    // 然后关闭Modal并通知父组件刷新数据
    await addGradeApi(values as AddGradeType);
    modalApi.close();
    modalApi.setData({ refresh: true });
    message.success('成绩新增成功');
  } else if (data.value.type === 'edit') {
    try {
      // eslint-disable-next-line no-console
      console.log('提交的数据:', values); // 调试用，查看数据

      // 提交到API
      await updateGradeApi(values as GradeRowType);

      message.success('成绩信息更新成功');

      // 关闭Modal并通知父组件刷新数据
      modalApi.close();
      modalApi.setData({ refresh: true });
    } catch (error) {
      message.error('更新失败，请重试');
      console.error('更新成绩信息失败:', error);
    }
  } else {
    message.error('未知操作类型');
  }
}
</script>
<template>
  <Modal title="编辑学生信息">
    <BaseForm class="col-center" />
  </Modal>
</template>
