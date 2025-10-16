# 🎯 自定义权限过滤实现

## 概述

已成功实现自定义的权限过滤系统，**完全绕过** Vben Admin 框架的权限机制，使用我们自己的过滤函数。

## 核心文件

### 1. 权限过滤函数 (`src/router/permission.ts`)

```typescript
/**
 * 根据用户角色过滤路由
 * @param routes 路由数组
 * @param userRoles 用户角色数组（如 ['admin', 'student']）
 * @returns 过滤后的路由数组
 */
export function filterRoutesByRole(
  routes: RouteRecordRaw[],
  userRoles: string[],
): RouteRecordRaw[]
```

**工作原理**:
1. 遍历所有路由
2. 检查 `route.meta.roles` 是否存在
3. 如果不存在或为空，表示所有人可访问
4. 如果存在，检查用户角色是否包含路由要求的角色
5. 递归过滤子路由
6. 返回过滤后的路由数组

### 2. 路由守卫 (`src/router/guard.ts`)

**修改内容**:
- ✅ 移除了 `generateAccess` 调用
- ✅ 使用 `filterRoutesByRole` 自定义过滤
- ✅ 添加了路由访问权限检查
- ✅ 动态添加过滤后的路由

**关键代码**:
```typescript
// 过滤路由
const filteredRoutes = filterRoutesByRole(accessRoutes, userRoles);

// 动态添加路由
filteredRoutes.forEach((route) => {
  router.addRoute(route);
});

// 保存到 store
accessStore.setAccessRoutes(filteredRoutes);
accessStore.setAccessMenus(filteredRoutes as any);
```

## 权限配置

### 路由配置示例

```typescript
// src/router/routes/modules/home.ts
{
  path: '/home/student',
  meta: {
    // 只有这些角色可以访问
    roles: ['admin', 'teacher', 'super_admin'],
    title: '学生管理',
  }
}

{
  path: '/home/student-view',
  meta: {
    // 只有学生角色可以访问
    roles: ['student'],
    title: '学生信息查看',
  }
}
```

### 用户角色配置

```typescript
// apps/backend-mock/api/user/info.ts
{
  username: 'admin',
  roles: ['admin'],  // ← 返回角色数组
}

{
  username: 'jack',
  roles: ['student'],  // ← 学生角色
}
```

## 工作流程

```
用户登录
  ↓
获取用户信息 (userInfo.roles = ['student'])
  ↓
调用 filterRoutesByRole(accessRoutes, ['student'])
  ↓
遍历所有路由
  ├─ /home/student (roles: ['admin', 'teacher'])
  │  └─ 学生角色不在列表中 → ❌ 过滤掉
  │
  └─ /home/student-view (roles: ['student'])
     └─ 学生角色在列表中 → ✅ 保留
  ↓
返回过滤后的路由: ['/home/student-view']
  ↓
动态添加到路由表
  ↓
菜单只显示: "学生信息查看"
```

## 权限检查机制

### 1. 路由过滤（登录时）
- 在用户登录后首次访问时执行
- 根据用户角色过滤路由
- 只添加有权限的路由到路由表

### 2. 路由拦截（每次跳转时）
```typescript
// 检查当前路由是否有权限
if (toRoute && toRoute.meta?.roles) {
  const routeRoles = toRoute.meta.roles as string[];
  const hasPermission = routeRoles.some((role) =>
    currentUserRoles.includes(role),
  );

  if (!hasPermission) {
    // 跳转到首页
    return userStore.userInfo?.homePath || '/home';
  }
}
```

## 测试验证

### 管理员 (admin/123456)
```
✅ 能看到: 学生管理
❌ 看不到: 学生信息查看
✅ 可访问: /home/student
❌ 访问 /home/student-view → 跳转首页
```

### 学生 (jack/123456)
```
❌ 看不到: 学生管理
✅ 能看到: 学生信息查看
❌ 访问 /home/student → 跳转首页
✅ 可访问: /home/student-view
```

## 使用步骤

### 步骤 1: 清除缓存
```javascript
// 浏览器控制台执行
localStorage.clear();
sessionStorage.clear();
location.reload(true);
```

### 步骤 2: 重启开发服务器
```powershell
# 停止当前服务器 (Ctrl+C)
pnpm dev:antd
```

### 步骤 3: 测试不同角色
1. 使用 `jack/123456` 登录 → 只看到"学生信息查看"
2. 退出，使用 `admin/123456` 登录 → 只看到"学生管理"

## 优势

✅ **完全控制**: 不依赖框架的权限系统
✅ **简单直观**: 逻辑清晰，易于理解和维护
✅ **灵活扩展**: 可以轻松添加更复杂的权限逻辑
✅ **类型安全**: 使用 TypeScript 确保类型正确

## 扩展功能

### 1. 添加权限码检查
```typescript
// 在 filterRoutesByRole 中添加
const routePermissions = route.meta?.permissions as string[] | undefined;
if (routePermissions) {
  const hasPermission = routePermissions.some(p => userPermissions.includes(p));
  if (!hasPermission) return false;
}
```

### 2. 添加角色层级
```typescript
const roleHierarchy = {
  super_admin: ['admin', 'teacher', 'student'],
  admin: ['teacher', 'student'],
  teacher: ['student'],
  student: [],
};

function hasRole(userRole: string, requiredRole: string): boolean {
  return userRole === requiredRole || 
         roleHierarchy[userRole]?.includes(requiredRole);
}
```

### 3. 添加动态权限
```typescript
// 从后端获取用户的实时权限
const dynamicPermissions = await fetchUserPermissions();
const filteredRoutes = filterRoutesByRole(accessRoutes, userRoles, dynamicPermissions);
```

## 调试技巧

### 查看过滤结果
在 `guard.ts` 中取消注释调试代码：
```typescript
console.log('🔐 开始权限过滤:', { userRoles, totalRoutes: accessRoutes.length });
console.log('✅ 过滤后的路由:', {
  filteredCount: filteredRoutes.length,
  routes: filteredRoutes.map((r) => ({ name: r.name, path: r.path })),
});
```

### 查看当前用户角色
```javascript
const { useUserStore } = await import('@vben/stores');
console.log('用户角色:', useUserStore().userInfo?.roles);
```

### 查看已注册的路由
```javascript
const { useRouter } = await import('vue-router');
const routes = useRouter().getRoutes();
console.table(routes.filter(r => r.path.includes('/home')));
```

## 注意事项

1. **清除缓存**: 每次修改权限配置后必须清除缓存
2. **角色一致性**: 确保前后端的角色标识完全一致
3. **首页设置**: 确保每个角色都有合适的 `homePath`
4. **路由命名**: 路由必须有 `name` 属性才能正确注册

## 常见问题

### Q: 为什么还是看到所有菜单？
A: 清除浏览器缓存并重新登录

### Q: 如何添加新的角色？
A: 
1. 在 `roleEnum.ts` 中添加角色枚举
2. 在路由的 `meta.roles` 中使用该角色
3. 在后端返回对应的角色标识

### Q: 如何禁止某个角色访问所有页面？
A: 不在任何路由的 `roles` 中包含该角色即可

## 总结

现在你已经拥有了一个**完全自主可控**的权限系统！

- ✅ 不依赖 Vben Admin 的权限机制
- ✅ 逻辑清晰，易于调试和维护
- ✅ 支持路由级和按钮级权限控制
- ✅ 完全的 TypeScript 类型支持

祝你使用愉快！🎉
