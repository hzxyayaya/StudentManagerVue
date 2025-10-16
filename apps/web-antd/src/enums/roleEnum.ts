/**
 * 角色枚举
 */
export enum RoleEnum {
  /**
   * 管理员
   */
  ADMIN = 'admin',

  /**
   * 访客
   */
  GUEST = 'guest',

  /**
   * 学生
   */
  STUDENT = 'student',

  /**
   * 超级管理员
   */
  SUPER_ADMIN = 'super_admin',

  /**
   * 教师
   */
  TEACHER = 'teacher',
}

/**
 * 权限码枚举
 */
export enum PermissionEnum {
  /**
   * 学生添加权限
   */
  STUDENT_ADD = 'student:add',

  /**
   * 学生删除权限
   */
  STUDENT_DELETE = 'student:delete',

  /**
   * 学生编辑权限
   */
  STUDENT_EDIT = 'student:edit',

  /**
   * 学生管理权限
   */
  STUDENT_MANAGE = 'student:manage',

  /**
   * 学生查看权限
   */
  STUDENT_VIEW = 'student:view',
}
