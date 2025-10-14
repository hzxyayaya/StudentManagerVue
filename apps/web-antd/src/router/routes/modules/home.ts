import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      icon: 'mdi:home',
      title: $t('page.home.title'),
    },
    name: 'Home',
    path: '/home',
    redirect: '/home/student',
    children: [
      // {
      //   name: 'HomeIndex',
      //   path: '/home/index',
      //   component: () => import('#/views/home/index.vue'),
      //   meta: {
      //     icon: 'dashicons:admin-home',
      //     title: $t('page.home.index'),
      //   },
      // },
      {
        name: 'Student',
        path: '/home/student',
        component: () => import('#/views/home/Student.vue'),
        meta: {
          icon: 'dashicons:admin-users',
          title: $t('page.home.student'),
        },
      },
    ],
  },
];

export default routes;
