import { useUserStore } from '@vben/stores';

import { getGradeList } from '#/api/student';

// 我的成绩模拟数据
export const myGradesData = [
  {
    id: 1,
    courseId: 'CS101',
    courseName: '数据结构与算法',
    credits: 4,
    score: 92,
  },
  {
    id: 2,
    courseId: 'CS102',
    courseName: '计算机网络',
    credits: 3,
    score: 88,
  },
  {
    id: 3,
    courseId: 'CS103',
    courseName: '操作系统',
    credits: 4,
    score: 85,
  },
  {
    id: 4,
    courseId: 'MATH201',
    courseName: '离散数学',
    credits: 3,
    score: 78,
  },
  {
    id: 5,
    courseId: 'ENG301',
    courseName: '专业英语',
    credits: 2,
    score: 90,
  },
  {
    id: 6,
    courseId: 'CS104',
    courseName: 'Web开发技术',
    credits: 3,
    score: 95,
  },
  {
    id: 7,
    courseId: 'CS201',
    courseName: '数据库系统',
    credits: 4,
    score: 89,
  },
  {
    id: 8,
    courseId: 'CS202',
    courseName: '软件工程',
    credits: 3,
    score: 91,
  },
  {
    id: 9,
    courseId: 'MATH202',
    courseName: '线性代数',
    credits: 3,
    score: 82,
  },
  {
    id: 10,
    courseId: 'CS301',
    courseName: '人工智能',
    credits: 4,
    score: 87,
  },
  {
    id: 11,
    courseId: 'CS302',
    courseName: '机器学习',
    credits: 4,
    score: 93,
  },
  {
    id: 12,
    courseId: 'CS303',
    courseName: '云计算技术',
    credits: 3,
    score: 86,
  },
  {
    id: 13,
    courseId: 'MATH301',
    courseName: '概率论与数理统计',
    credits: 3,
    score: 84,
  },
  {
    id: 14,
    courseId: 'PHY101',
    courseName: '大学物理',
    credits: 4,
    score: 76,
  },
  {
    id: 15,
    courseId: 'CS401',
    courseName: '分布式系统',
    credits: 4,
    score: 88,
  },
];
const userInfo = useUserStore().userInfo;
// 模拟获取我的成绩API
export async function getMyGradesApi(params: {
  page: number;
  pageSize: number;
}) {
  const id = Number(userInfo?.userId ?? 0);
  const safeId = Number.isFinite(id) ? id : 0;
  const filteredData = await getGradeList(safeId);

  // 分页
  const start = (params.page - 1) * params.pageSize;
  const end = start + params.pageSize;
  const pageData = filteredData.slice(start, end);

  return {
    page: params.page,
    pageSize: params.pageSize,
    total: filteredData.length,
    items: pageData,
  };
}
