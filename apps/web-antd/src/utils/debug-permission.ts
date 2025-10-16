/**
 * 权限调试工具
 * 在浏览器控制台导入并使用
 */

export async function debugPermission() {
  console.log('🔍 开始权限调试...\n');

  // 1. 检查权限模式
  const { preferences } = await import('@vben/preferences');
  console.log('1️⃣ 权限模式:', preferences.app.accessMode);
  console.log('   预期: frontend\n');

  // 2. 检查用户信息
  const { useUserStore } = await import('@vben/stores');
  const userStore = useUserStore();
  console.log('2️⃣ 用户信息:');
  console.log('   用户名:', userStore.userInfo?.username);
  console.log('   角色:', userStore.userInfo?.roles);
  console.log('   首页:', userStore.userInfo?.homePath);
  console.log('');

  // 3. 检查访问权限码
  const { useAccessStore } = await import('@vben/stores');
  const accessStore = useAccessStore();
  console.log('3️⃣ 访问权限码:', accessStore.accessCodes);
  console.log('');

  // 4. 检查路由
  const { useRouter } = await import('vue-router');
  const router = useRouter();
  const allRoutes = router.getRoutes();

  const homeRoutes = allRoutes.filter(
    (r) => r.path.includes('/home') && r.name,
  );

  console.log('4️⃣ Home 路由配置:');
  console.table(
    homeRoutes.map((r) => ({
      name: r.name,
      path: r.path,
      roles: r.meta?.roles || '无限制',
      title: r.meta?.title,
    })),
  );

  // 5. 权限匹配测试
  const userRoles = userStore.userInfo?.roles || [];
  console.log('\n5️⃣ 权限匹配测试:');

  homeRoutes.forEach((route) => {
    const routeRoles = route.meta?.roles as string[] | undefined;

    if (!routeRoles || routeRoles.length === 0) {
      console.log(`✅ ${route.name}: 无限制（所有人可访问）`);
    } else {
      const hasPermission = routeRoles.some((role) => userRoles.includes(role));
      console.log(
        `${hasPermission ? '✅' : '❌'} ${route.name}: 需要角色 [${routeRoles.join(', ')}]`,
      );
    }
  });

  // 6. 菜单可见性测试
  console.log('\n6️⃣ 预期菜单显示:');
  const expectedMenus = homeRoutes.filter((route) => {
    const routeRoles = route.meta?.roles as string[] | undefined;
    if (!routeRoles || routeRoles.length === 0) return true;
    return routeRoles.some((role) => userRoles.includes(role));
  });

  if (expectedMenus.length > 0) {
    expectedMenus.forEach((menu) => {
      console.log(`   ✅ ${menu.meta?.title || menu.name}`);
    });
  } else {
    console.log('   ⚠️ 无可访问菜单');
  }

  // 7. 检查角色枚举值
  console.log('\n7️⃣ 角色枚举值检查:');
  const { RoleEnum } = await import('#/enums/roleEnum');
  console.log('   ADMIN:', RoleEnum.ADMIN);
  console.log('   STUDENT:', RoleEnum.STUDENT);
  console.log('   TEACHER:', RoleEnum.TEACHER);

  console.log('\n✅ 调试完成！');
}

// 使用方法：
// 在浏览器控制台执行：
// const { debugPermission } = await import('/src/utils/debug-permission.ts');
// debugPermission();
