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
    redirect: '/home/student',
    children: [
      // // 管理员和教师可以管理学生（完整CRUD）
      // {
      //   component: () => import('#/views/home/index.vue'),
      //   meta: {
      //     icon: 'mdi:home',
      //     // 只有管理员和教师可以访问
      //     title: $t('page.home.index'),
      //   },
      //   name: 'index',
      //   path: '/home/index',
      // },
      {
        component: () => import('#/views/home/Student.vue'),
        meta: {
          icon: 'dashicons:admin-users',
          // 只有学生角色可以访问
          roles: [RoleEnum.ADMIN],
          title: '学生管理',
        },
        name: 'StudentView',
        path: '/home/student',
      },
      {
        component: () => import('#/views/home/Course.vue'),
        meta: {
          icon: 'mdi:book-open-page-variant',
          // 只有教师和管理员可以访问
          roles: [
            RoleEnum.TEACHER,
            RoleEnum.STUDENT,
            RoleEnum.ADMIN,
            RoleEnum.SUPER_ADMIN,
          ],
          title: '课程管理',
        },
        name: 'CourseManage',
        path: '/home/course',
      },
      {
        component: () => import('#/views/home/Grade.vue'),
        meta: {
          icon: 'mdi:chart-bar',
          // 只有教师和管理员可以访问
          roles: [
            RoleEnum.TEACHER,
            RoleEnum.STUDENT,
            RoleEnum.ADMIN,
            RoleEnum.SUPER_ADMIN,
          ],
          title: '成绩管理',
        },
        name: 'GradeManage',
        path: '/home/grade',
      },
      {
        component: () => import('#/views/home/Log.vue'),
        meta: {
          icon: 'mdi:history',
          // 只有超级管理员可以访问
          roles: [RoleEnum.ADMIN, RoleEnum.STUDENT, RoleEnum.SUPER_ADMIN],
          title: '系统日志',
        },
        name: 'SystemLog',
        path: '/home/log',
      },
      // 学生只能查看（只读）
    ],
  },
  {
    meta: {
      icon: 'mdi:home',
      // 所有角色都可以访问home父路由
      title: '学生端',
    },
    name: 'Student',
    path: '/student',
    redirect: '/student/profile',
    children: [
      // 学生个人信息
      {
        component: () => import('#/views/student/profile.vue'),
        meta: {
          icon: 'mdi:account-circle',
          roles: [RoleEnum.ADMIN, RoleEnum.STUDENT],
          title: '个人信息',
        },
        name: 'StudentProfile',
        path: '/student/profile',
      },
      // 学生成绩查询
      {
        component: () => import('#/views/student/grades.vue'),
        meta: {
          icon: 'mdi:chart-line',
          roles: [RoleEnum.ADMIN, RoleEnum.STUDENT],
          title: '我的成绩',
        },
        name: 'StudentGrades',
        path: '/student/grades',
      },
    ],
  },
];

export default routes;
