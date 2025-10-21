import type { Recordable, UserInfo } from '@vben/types';

import { ref } from 'vue';
import { useRouter } from 'vue-router';

import { LOGIN_PATH } from '@vben/constants';
import { preferences } from '@vben/preferences';
import { resetAllStores, useAccessStore, useUserStore } from '@vben/stores';

import { notification } from 'ant-design-vue';
import { defineStore } from 'pinia';

import {
  getAccessCodesApi,
  getUserInfoApi,
  loginApi,
  logoutApi,
  registerApi,
} from '#/api';
import { RoleEnum } from '#/enums/roleEnum';
import { $t } from '#/locales';

/**
 * 根据用户角色获取其主页路径
 * @param roles - 用户角色列表
 * @returns 首页路径
 */
function getHomePathByRole(roles: RoleEnum[]): string {
  // 如果是管理员或超级管理员，重定向到学生管理页面
  if (roles.includes(RoleEnum.ADMIN) || roles.includes(RoleEnum.SUPER_ADMIN)) {
    return '/home/student';
  }
  // 如果是学生，重定向到个人信息页面
  if (roles.includes(RoleEnum.STUDENT)) {
    return '/student/profile';
  }
  // 默认或其他角色，可以跳转到仪表盘或根目录
  return '/';
}

export const useAuthStore = defineStore('auth', () => {
  const accessStore = useAccessStore();
  const userStore = useUserStore();
  const router = useRouter();

  const loginLoading = ref(false);

  /**
   * 异步处理登录操作
   * Asynchronously handle the login process
   * @param params 登录表单数据
   */
  async function authLogin(
    params: Recordable<any>,
    onSuccess?: () => Promise<void> | void,
  ) {
    // 异步处理用户登录操作并获取 accessToken
    let userInfo: null | UserInfo = null;
    try {
      loginLoading.value = true;
      const { accessToken } = await loginApi(params);

      // 如果成功获取到 accessToken
      if (accessToken) {
        accessStore.setAccessToken(accessToken);

        // 获取用户信息并存储到 accessStore 中
        const [fetchUserInfoResult, accessCodes] = await Promise.all([
          fetchUserInfo(),
          getAccessCodesApi(),
        ]);

        userInfo = fetchUserInfoResult;

        userStore.setUserInfo(userInfo);
        accessStore.setAccessCodes(accessCodes);

        if (accessStore.loginExpired) {
          accessStore.setLoginExpired(false);
        } else {
          onSuccess
            ? await onSuccess?.()
            : await router.push(
                userInfo.homePath || preferences.app.defaultHomePath,
              );
        }

        if (userInfo?.realName) {
          notification.success({
            description: `${$t('authentication.loginSuccessDesc')}:${userInfo?.realName}`,
            duration: 3,
            message: $t('authentication.loginSuccess'),
          });
        }
      }
    } finally {
      loginLoading.value = false;
    }

    return {
      userInfo,
    };
  }

  async function logout(redirect: boolean = true) {
    try {
      await logoutApi();
    } catch {
      // 不做任何处理
    }
    resetAllStores();
    accessStore.setLoginExpired(false);

    // 回登录页带上当前路由地址
    await router.replace({
      path: LOGIN_PATH,
      query: redirect
        ? {
            redirect: encodeURIComponent(router.currentRoute.value.fullPath),
          }
        : {},
    });
  }

  async function authRegister(params: Recordable<any>) {
    try {
      const status = await registerApi(params);

      if (status) {
        notification.success({
          description: '注册成功',
          duration: 3,
          message: '注册成功',
        });
        await router.push(LOGIN_PATH);
      } else {
        notification.error({
          description: '注册失败',
          duration: 3,
          message: '注册失败',
        });
      }
      return status;
    } catch {
      // 不做任何处理
    }
  }
  async function fetchUserInfo() {
    let userInfo: null | UserInfo = null;
    userInfo = await getUserInfoApi();
    userStore.setUserInfo(userInfo);
    return userInfo;
  }

  function $reset() {
    loginLoading.value = false;
  }

  // // 根据角色计算重定向路径
  // const homePath = getHomePathByRole(userStore.userInfo?.roles as RoleEnum[]);

  // // 使用计算出的路径进行重定向
  // router.push(homePath);

  return {
    $reset,
    authLogin,
    authRegister,
    fetchUserInfo,
    loginLoading,
    logout,
  };
});
