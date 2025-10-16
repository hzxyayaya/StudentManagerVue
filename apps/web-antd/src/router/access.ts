import type {
  ComponentRecordType,
  GenerateMenuAndRoutesOptions,
} from '@vben/types';

import { generateAccessible } from '@vben/access';
import { preferences } from '@vben/preferences';

import { message } from 'ant-design-vue';

import { getAllMenusApi } from '#/api';
import { BasicLayout, IFrameView } from '#/layouts';
import { $t } from '#/locales';
import { filterRoutesByRole } from '#/router/permission';

const forbiddenComponent = () => import('#/views/_core/fallback/forbidden.vue');

async function generateAccess(options: GenerateMenuAndRoutesOptions) {
  const pageMap: ComponentRecordType = import.meta.glob('../views/**/*.vue');

  const layoutMap: ComponentRecordType = {
    BasicLayout,
    IFrameView,
  };

  // 🔥 在生成路由之前,先根据用户角色过滤路由
  const userRoles = options.roles || [];
  const originalRoutes = options.routes || [];

  // 使用自定义过滤函数过滤路由
  const filteredRoutes = filterRoutesByRole(originalRoutes, userRoles);

  // console.log('🔐 角色过滤:', {
  //   userRoles,
  //   原始路由数: originalRoutes.length,
  //   过滤后路由数: filteredRoutes.length,
  // });

  return await generateAccessible(preferences.app.accessMode, {
    ...options,
    // 🔥 使用过滤后的路由替换原始路由
    routes: filteredRoutes,
    fetchMenuListAsync: async () => {
      message.loading({
        content: `${$t('common.loadingMenu')}...`,
        duration: 1.5,
      });
      return await getAllMenusApi();
    },
    // 可以指定没有权限跳转403页面
    forbiddenComponent,
    // 如果 route.meta.menuVisibleWithForbidden = true
    layoutMap,
    pageMap,
  });
}

export { generateAccess };
