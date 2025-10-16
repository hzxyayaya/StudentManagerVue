import type { RouteRecordRaw } from 'vue-router';

/**
 * 根据用户角色过滤路由
 * @param routes 路由数组
 * @param userRoles 用户角色数组
 * @returns 过滤后的路由数组
 */
export function filterRoutesByRole(
  routes: RouteRecordRaw[],
  userRoles: string[],
): RouteRecordRaw[] {
  const result: RouteRecordRaw[] = [];

  routes.forEach((route) => {
    // 深拷贝路由对象
    const tempRoute = { ...route };

    // 检查当前路由是否有角色限制
    const routeRoles = route.meta?.roles as string[] | undefined;

    // 判断是否有权限访问
    const hasPermission =
      !routeRoles || // 没有角色限制,所有人可访问
      routeRoles.length === 0 || // 空数组,所有人可访问
      routeRoles.some((role) => userRoles.includes(role)); // 有交集

    if (hasPermission) {
      // 如果有子路由,递归过滤
      if (tempRoute.children && tempRoute.children.length > 0) {
        tempRoute.children = filterRoutesByRole(tempRoute.children, userRoles);
      }

      // 只有当有权限且(没有子路由或有可访问的子路由)时才添加
      if (!tempRoute.children || tempRoute.children.length > 0) {
        result.push(tempRoute);
      }
    }
  });

  return result;
}

/**
 * 检查用户是否有权限访问某个路由
 * @param route 路由对象
 * @param userRoles 用户角色数组
 * @returns 是否有权限
 */
export function hasRoutePermission(
  route: RouteRecordRaw,
  userRoles: string[],
): boolean {
  const routeRoles = route.meta?.roles as string[] | undefined;

  // 没有角色限制或空数组,表示所有人可访问
  if (!routeRoles || routeRoles.length === 0) {
    return true;
  }

  // 检查用户角色是否包含路由要求的任一角色
  return routeRoles.some((role) => userRoles.includes(role));
}
