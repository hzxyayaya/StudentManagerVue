import type { RouteRecordRaw } from 'vue-router';

import { RoleEnum } from '#/enums/roleEnum';
import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      icon: 'mdi:home',
      // 所有角色都可以访问home父路由
      title: $t('page.home.title'),
    },
    name: 'Home',
    path: '/home',
    redirect: '/home/index',
    children: [
      // 管理员和教师可以管理学生（完整CRUD）
      {
        component: () => import('#/views/home/index.vue'),
        meta: {
          icon: 'mdi:home',
          // 只有管理员和教师可以访问
          title: $t('page.home.index'),
        },
        name: 'index',
        path: '/home/index',
      },
      {
        component: () => import('#/views/home/Student.vue'),
        meta: {
          icon: 'dashicons:admin-users',
          // 只有管理员和教师可以访问
          roles: [RoleEnum.SUPER_ADMIN, RoleEnum.ADMIN, RoleEnum.TEACHER],
          title: $t('page.home.student'),
        },
        name: 'Student',
        path: '/home/student',
      },
      // 学生只能查看（只读）
      {
        component: () => import('#/views/home/StudentView.vue'),
        meta: {
          icon: 'dashicons:admin-users',
          // 只有学生角色可以访问
          roles: [RoleEnum.STUDENT],
          title: '学生信息查看',
        },
        name: 'StudentView',
        path: '/home/student-view',
      },
    ],
  },
];

export default routes;
