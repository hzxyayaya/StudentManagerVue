import { eventHandler } from 'h3';
import { verifyAccessToken } from '~/utils/jwt-utils';
import { unAuthorizedResponse, useResponseSuccess } from '~/utils/response';

export default eventHandler((event) => {
  const userinfo = verifyAccessToken(event);
  if (!userinfo) {
    return unAuthorizedResponse(event);
  }

  const username = userinfo.username;
  let roles: string[] = [];
  let homePath = '/home';

  // 根据用户名分配角色
  switch (username) {
    case 'admin': {
      roles = ['admin'];
      homePath = '/home/student';
      break;
    }
    case 'jack': {
      // jack 用户设置为学生角色
      roles = ['student'];
      homePath = '/home/student-view';
      break;
    }
    case 'vben': {
      roles = ['super_admin', 'admin'];
      homePath = '/home/student';
      break;
    }
    default: {
      roles = ['admin'];
      homePath = '/home/student';
    }
  }

  return useResponseSuccess({
    ...userinfo,
    homePath,
    roles, // 返回角色数组
  });
});
