<script lang="ts" setup>
import type { CourseRowType } from '#/api/course';

import { computed, onMounted, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { addCourseApi, fetchCourseList, updateCourseApi } from '#/api/course';

const data = ref();
const allCourseOptions = ref<Array<{ label: string; value: string }>>([]);

const courseOptions = computed(() => {
  if (data.value?.type === 'edit' && data.value?.content?.courseId) {
    const currentCourseId = String(data.value.content.courseId);
    return allCourseOptions.value.filter(
      (option) => option.value !== currentCourseId,
    );
  }
  return allCourseOptions.value;
});

async function fetchCourseOptions() {
  try {
    const courses = await fetchCourseList(); // 获取所有课程（返回 Course[]）
    allCourseOptions.value = courses.map((course) => ({
      label: course.courseName,
      value: String(course.courseId),
    }));
  } catch (error) {
    console.error('获取课程列表失败:', error);
    message.error('获取课程列表失败');
  }
}
onMounted(() => {
  fetchCourseOptions();
});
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
            courseId: data.value.content.courseId || '',
            courseName: data.value.content.courseName || '',
            preCourseId: data.value.content.preCourseId || '',
            credit: data.value.content.credit || 0,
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
      component: 'Select',
      // 对应组件的参数
      componentProps: {
        placeholder: '请输入先修课程Id',
        options: courseOptions,
        onChange: (value: string) => {
          // 根据选择的先修课程Id自动填充课程号
          formApi.setFieldValue('preCourseId', value);
        },
      },
      // 字段名
      fieldName: 'preCourseId',
      // 界面显示的label
      label: '先修课程Id',
    },
    {
      // 组件需要在 #/adapter.ts内注册，并加上类型
      component: 'Input',
      // 对应组件的参数
      componentProps: {
        placeholder: '请输入学分',
      },
      // 字段名
      fieldName: 'credit',
      // 界面显示的label
      label: '学分',
    },
  ],
  // wrapperClass: 'grid-cols-1',
});

// 表单数据已在 onOpenChange 中直接处理

async function onSubmit(values: Record<string, any>) {
  if (data.value.type === 'add') {
    // 这里可以调用新增API，例如：
    // await addCourseApi(values as addCourseParams);
    // 然后关闭Modal并通知父组件刷新数据
    await addCourseApi(values as CourseRowType);
    modalApi.close();
    modalApi.setData({ refresh: true });
    message.success('课程新增成功');
  } else if (data.value.type === 'edit') {
    try {
      // eslint-disable-next-line no-console
      console.log('提交的数据:', values); // 调试用，查看数据

      // 提交到API
      await updateCourseApi(values as CourseRowType);

      message.success('课程信息更新成功');

      // 关闭Modal并通知父组件刷新数据
      modalApi.close();
      modalApi.setData({ refresh: true });
    } catch (error) {
      message.error('更新失败，请重试');
      console.error('更新课程信息失败:', error);
    }
  } else {
    message.error('未知操作类型');
  }
}
</script>
<template>
  <Modal title="编辑课程信息">
    <BaseForm class="col-center" />
  </Modal>
</template>
