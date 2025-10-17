<script lang="ts" setup>
import type { VbenFormSchema } from '@vben/common-ui';
import type { Recordable } from '@vben/types';

import { computed, ref } from 'vue';

import { AuthenticationRegister, z } from '@vben/common-ui';

import { useAuthStore } from '#/store';

defineOptions({ name: 'Register' });

const loading = ref(false);

const authStore = useAuthStore();
const formSchema = computed((): VbenFormSchema[] => {
  return [
    {
      component: 'VbenInput',
      componentProps: {
        placeholder: '请输入用户名',
      },
      fieldName: 'stuName',
      label: '用户名',
      rules: z.string().min(1, { message: '请输入用户名' }),
    },
    {
      component: 'VbenInput',
      componentProps: {
        placeholder: '请输入学号',
      },
      fieldName: 'stuId',
      label: '学号',
      rules: z.string().min(1, { message: '请输入学号' }),
    },
    {
      component: 'VbenInputPassword',
      componentProps: {
        placeholder: '请输入密码',
      },
      fieldName: 'stuPwd',
      label: '密码',
      rules: z.string().min(1, { message: '请输入密码' }),
    },
    {
      component: 'VbenSelect',
      componentProps: {
        placeholder: '请选择性别',
        options: [
          { label: '男', value: '男' },
          { label: '女', value: '女' },
        ],
      },
      fieldName: 'gender',
      label: '性别',
      rules: z.string().min(1, { message: '请选择性别' }),
    },
    {
      component: 'VbenInput',
      componentProps: {
        placeholder: '请输入电话',
      },
      fieldName: 'phone',
      label: '电话',
      rules: z.string().min(1, { message: '请输入电话号码' }),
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
      rules: z.string().min(1, { message: '请选择出生日期' }),
    },
  ];
});

function handleSubmit(value: Recordable<any>) {
  // eslint-disable-next-line no-console
  console.log('register submit:', value);
  authStore.authRegister(value);
}
</script>

<template>
  <AuthenticationRegister
    :form-schema="formSchema"
    :loading="loading"
    @submit="handleSubmit"
  />
</template>
