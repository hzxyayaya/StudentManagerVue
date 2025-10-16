import type { Router } from 'vue-router';

import { LOGIN_PATH } from '@vben/constants';
import { preferences } from '@vben/preferences';
import { useAccessStore, useUserStore } from '@vben/stores';
import { startProgress, stopProgress } from '@vben/utils';

import { accessRoutes, coreRouteNames } from '#/router/routes';
import { useAuthStore } from '#/store';

import { filterRoutesByRole } from './permission';

/**
 * 通用守卫配置
 * @param router
 */
function setupCommonGuard(router: Router) {
  // 记录已经加载的页面
  const loadedPaths = new Set<string>();

  router.beforeEach((to) => {
    to.meta.loaded = loadedPaths.has(to.path);

    // 页面加载进度条
    if (!to.meta.loaded && preferences.transition.progress) {
      startProgress();
    }
    return true;
  });

  router.afterEach((to) => {
    // 记录页面是否加载,如果已经加载，后续的页面切换动画等效果不在重复执行

    loadedPaths.add(to.path);

    // 关闭页面加载进度条
    if (preferences.transition.progress) {
      stopProgress();
    }
  });
}

/**
 * 权限访问守卫配置
 * @param router
 */
function setupAccessGuard(router: Router) {
  router.beforeEach(async (to, from) => {
    const accessStore = useAccessStore();
    const userStore = useUserStore();
    const authStore = useAuthStore();

    // 基本路由，这些路由不需要进入权限拦截
    if (coreRouteNames.includes(to.name as string)) {
      if (to.path === LOGIN_PATH && accessStore.accessToken) {
        return decodeURIComponent(
          (to.query?.redirect as string) ||
            userStore.userInfo?.homePath ||
            preferences.app.defaultHomePath,
        );
      }
      return true;
    }

    // accessToken 检查
    if (!accessStore.accessToken) {
      // 明确声明忽略权限访问权限，则可以访问
      if (to.meta.ignoreAccess) {
        return true;
      }

      // 没有访问权限，跳转登录页面
      if (to.fullPath !== LOGIN_PATH) {
        return {
          path: LOGIN_PATH,
          // 如不需要，直接删除 query
          query:
            to.fullPath === preferences.app.defaultHomePath
              ? {}
              : { redirect: encodeURIComponent(to.fullPath) },
          // 携带当前跳转的页面，登录后重新跳转该页面
          replace: true,
        };
      }
      return to;
    }

    // 🔥 检查当前路由是否有权限访问
    if (accessStore.isAccessChecked) {
      const currentUserRoles = userStore.userInfo?.roles ?? [];
      const toRoute = to.matched[to.matched.length - 1];

      if (toRoute && toRoute.meta?.roles) {
        const routeRoles = toRoute.meta.roles as string[];
        const hasPermission = routeRoles.some((role) =>
          currentUserRoles.includes(role),
        );

        if (!hasPermission) {
          // 无权限，跳转到首页或 403
          return (
            userStore.userInfo?.homePath || preferences.app.defaultHomePath
          );
        }
      }

      return true;
    }

    // 生成路由表
    // 当前登录用户拥有的角色标识列表
    const userInfo = userStore.userInfo || (await authStore.fetchUserInfo());
    const userRoles = userInfo.roles ?? [];

    // 🔥 使用自定义权限过滤函数
    // console.log('🔐 开始权限过滤:', { userRoles, totalRoutes: accessRoutes.length });

    // 过滤路由
    const filteredRoutes = filterRoutesByRole(accessRoutes, userRoles);

    // console.log('✅ 过滤后的路由:', {
    //   filteredCount: filteredRoutes.length,
    //   routes: filteredRoutes.map((r) => ({ name: r.name, path: r.path })),
    // });

    // 动态添加路由
    filteredRoutes.forEach((route) => {
      router.addRoute(route);
    });

    // 保存路由信息（菜单也使用过滤后的路由）
    accessStore.setAccessRoutes(filteredRoutes);
    // 菜单使用相同的过滤后路由（类型转换）
    accessStore.setAccessMenus(filteredRoutes as any);
    accessStore.setIsAccessChecked(true);

    const redirectPath = (from.query.redirect ??
      (to.path === preferences.app.defaultHomePath
        ? userInfo.homePath || preferences.app.defaultHomePath
        : to.fullPath)) as string;

    return {
      ...router.resolve(decodeURIComponent(redirectPath)),
      replace: true,
    };
  });
}

/**
 * 项目守卫配置
 * @param router
 */
function createRouterGuard(router: Router) {
  /** 通用 */
  setupCommonGuard(router);
  /** 权限访问 */
  setupAccessGuard(router);
}

export { createRouterGuard };
