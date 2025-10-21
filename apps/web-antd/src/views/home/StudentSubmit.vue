<script lang="ts" setup>
import type { Student } from '#/api/student';

import { ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { addStudentApi, updateStudentApi } from '#/api/student';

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
            id: data.value.content.id || '',
            stuId: data.value.content.stuId || '', // 设置ID
            stuName: data.value.content.stuName || '',
            stuPwd: data.value.content.stuPwd || '',
            gender: data.value.content.gender || '',
            phone: data.value.content.phone || '',
            birthDate: data.value.content.birthDate || '',
            major: data.value.content.major || '',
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
      component: 'Input',
      componentProps: {
        type: 'hidden',
      },
      fieldName: 'id',
      label: '',
    },
    {
      // 隐藏的ID字段
      component: 'Input',
      componentProps: {
        placeholder: '请输入学号',
      },
      fieldName: 'stuId',
      label: '学号',
    },
    {
      // 组件需要在 #/adapter.ts内注册，并加上类型
      component: 'Input',
      // 对应组件的参数
      componentProps: {
        placeholder: '请输入姓名',
      },
      // 字段名
      fieldName: 'stuName',
      // 界面显示的label
      label: '姓名',
    },
    {
      component: 'InputPassword',
      componentProps: {
        placeholder: '请输入密码',
      },
      fieldName: 'stuPwd',
      label: '密码',
    },
    {
      component: 'Select',
      componentProps: {
        placeholder: '请选择性别',
        options: [
          { label: '男', value: '男' },
          { label: '女', value: '女' },
        ],
      },
      fieldName: 'gender',
      label: '性别',
    },
    {
      component: 'Input',
      componentProps: {
        placeholder: '请输入电话',
      },
      fieldName: 'phone',
      label: '电话',
    },
    {
      component: 'DatePicker',
      componentProps: {
        placeholder: '请选择出生日期',
        format: 'YYYY-MM-DD',
        valueFormat: 'YYYY-MM-DD',
        style: { width: '100%' },
      },
      fieldName: 'birthDate',
      label: '出生日期',
    },
    {
      component: 'Input',
      componentProps: {
        placeholder: '请输入专业',
      },
      fieldName: 'major',
      label: '专业',
    },
  ],
  // wrapperClass: 'grid-cols-1',
});

// 表单数据已在 onOpenChange 中直接处理

async function onSubmit(values: Record<string, any>) {
  if (data.value.type === 'add') {
    // 这里可以调用新增API，例如：
    // await addStudentApi(values as addStudentParams);
    // 然后关闭Modal并通知父组件刷新数据
    await addStudentApi(values as Student);
    modalApi.close();
    modalApi.setData({ refresh: true });
    message.success('学生新增成功');
  } else if (data.value.type === 'edit') {
    try {
      // eslint-disable-next-line no-console
      console.log('提交的数据:', values); // 调试用，查看数据

      // 提交到API
      await updateStudentApi(values as Student);

      message.success('学生信息更新成功');

      // 关闭Modal并通知父组件刷新数据
      modalApi.close();
      modalApi.setData({ refresh: true });
    } catch (error) {
      message.error('更新失败，请重试');
      console.error('更新学生信息失败:', error);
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
