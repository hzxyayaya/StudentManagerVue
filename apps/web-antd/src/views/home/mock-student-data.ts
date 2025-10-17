import { getStudentList } from '#/api/student';

// 学生信息模拟数据
export const mockStudentData = [
  {
    stuId: '2021001001',
    stuName: '张三',
    stuPwd: '123456',
    gender: '男',
    phone: '13800138001',
    birthDate: '2003-05-15',
    major: '计算机科学与技术',
  },
  {
    stuId: '2021001001',
    stuName: '李四',
    stuPwd: '123456',
    gender: '男',
    phone: '13800138002',
    birthDate: '2003-08-20',
    major: '软件工程',
  },
  {
    stuId: '2021001001',
    stuName: '王五',
    stuPwd: '123456',
    gender: '男',
    phone: '13800138003',
    birthDate: '2003-03-12',
    major: '信息安全',
  },
  {
    stuId: '2021001001',
    stuName: '赵六',
    stuPwd: '123456',
    gender: '女',
    phone: '13800138004',
    birthDate: '2003-11-08',
    major: '数据科学与大数据技术',
  },
  {
    stuId: '2021001001',
    stuName: '钱七',
    stuPwd: '123456',
    gender: '男',
    phone: '13800138005',
    birthDate: '2003-07-25',
    major: '人工智能',
  },
  {
    stuId: 6,
    stuName: '孙八',
    stuPwd: '123456',
    gender: '女',
    phone: '13800138006',
    birthDate: '2003-02-14',
    major: '网络工程',
  },
  {
    stuId: 7,
    stuName: '周九',
    stuPwd: '123456',
    gender: '男',
    phone: '13800138007',
    birthDate: '2003-09-30',
    major: '物联网工程',
  },
  {
    stuId: 8,
    stuName: '吴十',
    stuPwd: '123456',
    gender: '女',
    phone: '13800138008',
    birthDate: '2003-06-18',
    major: '计算机科学与技术',
  },
  {
    stuId: 9,
    stuName: '郑十一',
    stuPwd: '123456',
    gender: '男',
    phone: '13800138009',
    birthDate: '2003-12-05',
    major: '软件工程',
  },
  {
    stuId: 10,
    stuName: '王芳',
    stuPwd: '123456',
    gender: '女',
    phone: '13800138010',
    birthDate: '2003-04-22',
    major: '信息管理与信息系统',
  },
  {
    stuId: 11,
    stuName: '李明',
    stuPwd: '123456',
    gender: '男',
    phone: '13800138011',
    birthDate: '2003-10-11',
    major: '电子信息工程',
  },
  {
    stuId: 12,
    stuName: '陈静',
    stuPwd: '123456',
    gender: '女',
    phone: '13800138012',
    birthDate: '2003-01-28',
    major: '通信工程',
  },
  {
    stuId: 13,
    stuName: '杨帆',
    stuPwd: '123456',
    gender: '男',
    phone: '13800138013',
    birthDate: '2003-08-07',
    major: '自动化',
  },
  {
    stuId: 14,
    stuName: '刘洋',
    stuPwd: '123456',
    gender: '女',
    phone: '13800138014',
    birthDate: '2003-05-19',
    major: '计算机科学与技术',
  },
  {
    stuId: 15,
    stuName: '黄强',
    stuPwd: '123456',
    gender: '男',
    phone: '13800138015',
    birthDate: '2003-03-26',
    major: '软件工程',
  },
  {
    stuId: 16,
    stuName: '周丽',
    stuPwd: '123456',
    gender: '女',
    phone: '13800138016',
    birthDate: '2003-11-15',
    major: '数据科学与大数据技术',
  },
  {
    stuId: 17,
    stuName: '吴勇',
    stuPwd: '123456',
    gender: '男',
    phone: '13800138017',
    birthDate: '2003-07-03',
    major: '人工智能',
  },
  {
    stuId: 18,
    stuName: '徐敏',
    stuPwd: '123456',
    gender: '女',
    phone: '13800138018',
    birthDate: '2003-02-09',
    major: '信息安全',
  },
  {
    stuId: 19,
    stuName: '孙杰',
    stuPwd: '123456',
    gender: '男',
    phone: '13800138019',
    birthDate: '2003-09-14',
    major: '网络工程',
  },
  {
    stuId: 20,
    stuName: '朱丽',
    stuPwd: '123456',
    gender: '女',
    phone: '13800138020',
    birthDate: '2003-06-21',
    major: '物联网工程',
  },
];

// 模拟获取学生列表API
export async function getStudentListApi(params: {
  page: number;
  pageSize: number;
  stuName?: string;
}) {
  const studentList = params.stuName
    ? mockStudentData.filter((item) =>
        item.stuName.includes(params.stuName as string),
      )
    : await getStudentList();
  // 分页
  const start = (params.page - 1) * params.pageSize;
  const end = start + params.pageSize;
  const pageData = studentList.slice(start, end);

  return {
    page: params.page,
    pageSize: params.pageSize,
    total: studentList.length,
    items: pageData,
  };
}
