import { ref } from 'vue';

import { fetchCourseList, getCourseByName } from '#/api/course';
import { fetchGradeList, getGradeByStuId } from '#/api/grade';
import { getLogList } from '#/api/log';

// 课程模拟数据
export const mockCourses = [
  {
    id: 1,
    courseId: 'CS101',
    courseName: '数据结构与算法',
    preCourseId: '',
    credits: 4,
    createTime: '2024-01-15 10:30:00',
    updateTime: '2024-01-15 10:30:00',
  },
  {
    id: 2,
    courseId: 'CS102',
    courseName: '计算机网络',
    preCourseId: 'CS101',
    credits: 3,
    createTime: '2024-01-15 11:00:00',
    updateTime: '2024-01-15 11:00:00',
  },
  {
    id: 3,
    courseId: 'CS103',
    courseName: '操作系统',
    preCourseId: 'CS101',
    credits: 4,
    createTime: '2024-01-16 09:00:00',
    updateTime: '2024-01-16 09:00:00',
  },
  {
    id: 4,
    courseId: 'CS104',
    courseName: 'Web开发技术',
    preCourseId: 'CS102',
    credits: 3,
    createTime: '2024-01-16 10:00:00',
    updateTime: '2024-01-16 10:00:00',
  },
  {
    id: 5,
    courseId: 'CS201',
    courseName: '数据库系统',
    preCourseId: 'CS101',
    credits: 4,
    createTime: '2024-01-17 14:00:00',
    updateTime: '2024-01-17 14:00:00',
  },
  {
    id: 6,
    courseId: 'CS202',
    courseName: '软件工程',
    preCourseId: 'CS101',
    credits: 3,
    createTime: '2024-01-17 15:00:00',
    updateTime: '2024-01-17 15:00:00',
  },
  {
    id: 7,
    courseId: 'MATH201',
    courseName: '离散数学',
    preCourseId: '',
    credits: 3,
    createTime: '2024-01-18 09:00:00',
    updateTime: '2024-01-18 09:00:00',
  },
  {
    id: 8,
    courseId: 'MATH202',
    courseName: '线性代数',
    preCourseId: '',
    credits: 3,
    createTime: '2024-01-18 10:00:00',
    updateTime: '2024-01-18 10:00:00',
  },
  {
    id: 9,
    courseId: 'ENG301',
    courseName: '专业英语',
    preCourseId: '',
    credits: 2,
    createTime: '2024-01-19 11:00:00',
    updateTime: '2024-01-19 11:00:00',
  },
  {
    id: 10,
    courseId: 'CS301',
    courseName: '人工智能',
    preCourseId: 'CS101',
    credits: 4,
    createTime: '2024-01-19 14:00:00',
    updateTime: '2024-01-19 14:00:00',
  },
  {
    id: 11,
    courseId: 'CS302',
    courseName: '机器学习',
    preCourseId: 'CS301',
    credits: 4,
    createTime: '2024-01-20 09:00:00',
    updateTime: '2024-01-20 09:00:00',
  },
  {
    id: 12,
    courseId: 'CS303',
    courseName: '云计算技术',
    preCourseId: 'CS102',
    credits: 3,
    createTime: '2024-01-20 10:30:00',
    updateTime: '2024-01-20 10:30:00',
  },
];

// 成绩模拟数据
export const mockGrades = [
  {
    id: 1,
    stuId: '2021001001',
    stuName: '张三',
    courseId: 'CS101',
    courseName: '数据结构与算法',
    score: 92,
    createTime: '2024-02-01 10:00:00',
    updateTime: '2024-02-01 10:00:00',
  },
  {
    id: 2,
    stuId: '2021001001',
    stuName: '张三',
    courseId: 'CS102',
    courseName: '计算机网络',
    score: 88,
    createTime: '2024-02-01 10:05:00',
    updateTime: '2024-02-01 10:05:00',
  },
  {
    id: 3,
    stuId: '2021001001',
    stuName: '张三',
    courseId: 'MATH201',
    courseName: '离散数学',
    score: 78,
    createTime: '2024-02-01 10:10:00',
    updateTime: '2024-02-01 10:10:00',
  },
  {
    id: 4,
    stuId: '2021001002',
    stuName: '李四',
    courseId: 'CS101',
    courseName: '数据结构与算法',
    score: 85,
    createTime: '2024-02-01 11:00:00',
    updateTime: '2024-02-01 11:00:00',
  },
  {
    id: 5,
    stuId: '2021001002',
    stuName: '李四',
    courseId: 'CS102',
    courseName: '计算机网络',
    score: 90,
    createTime: '2024-02-01 11:05:00',
    updateTime: '2024-02-01 11:05:00',
  },
  {
    id: 6,
    stuId: '2021001002',
    stuName: '李四',
    courseId: 'CS103',
    courseName: '操作系统',
    score: 87,
    createTime: '2024-02-01 11:10:00',
    updateTime: '2024-02-01 11:10:00',
  },
  {
    id: 7,
    stuId: '2021001003',
    stuName: '王五',
    courseId: 'CS101',
    courseName: '数据结构与算法',
    score: 95,
    createTime: '2024-02-02 09:00:00',
    updateTime: '2024-02-02 09:00:00',
  },
  {
    id: 8,
    stuId: '2021001003',
    stuName: '王五',
    courseId: 'CS104',
    courseName: 'Web开发技术',
    score: 93,
    createTime: '2024-02-02 09:05:00',
    updateTime: '2024-02-02 09:05:00',
  },
  {
    id: 9,
    stuId: '2021001003',
    stuName: '王五',
    courseId: 'ENG301',
    courseName: '专业英语',
    score: 90,
    createTime: '2024-02-02 09:10:00',
    updateTime: '2024-02-02 09:10:00',
  },
  {
    id: 10,
    stuId: '2021001004',
    stuName: '赵六',
    courseId: 'CS201',
    courseName: '数据库系统',
    score: 89,
    createTime: '2024-02-03 10:00:00',
    updateTime: '2024-02-03 10:00:00',
  },
  {
    id: 11,
    stuId: '2021001004',
    stuName: '赵六',
    courseId: 'CS202',
    courseName: '软件工程',
    score: 91,
    createTime: '2024-02-03 10:05:00',
    updateTime: '2024-02-03 10:05:00',
  },
  {
    id: 12,
    stuId: '2021001004',
    stuName: '赵六',
    courseId: 'MATH202',
    courseName: '线性代数',
    score: 86,
    createTime: '2024-02-03 10:10:00',
    updateTime: '2024-02-03 10:10:00',
  },
  {
    id: 13,
    stuId: '2021001005',
    stuName: '钱七',
    courseId: 'CS101',
    courseName: '数据结构与算法',
    score: 82,
    createTime: '2024-02-04 14:00:00',
    updateTime: '2024-02-04 14:00:00',
  },
  {
    id: 14,
    stuId: '2021001005',
    stuName: '钱七',
    courseId: 'CS301',
    courseName: '人工智能',
    score: 88,
    createTime: '2024-02-04 14:05:00',
    updateTime: '2024-02-04 14:05:00',
  },
  {
    id: 15,
    stuId: '2021001006',
    stuName: '孙八',
    courseId: 'CS302',
    courseName: '机器学习',
    score: 94,
    createTime: '2024-02-05 09:00:00',
    updateTime: '2024-02-05 09:00:00',
  },
];

// 模拟课程列表API
// export async function getCourseListApi(params: {
//   courseName?: string;
//   page: number;
//   pageSize: number;
// }) {
//   await new Promise((resolve) => setTimeout(resolve, 300)); // 模拟网络延迟

//   let filteredData = [...mockCourses];

//   // 过滤课程编号
//   if (params.courseId) {
//     filteredData = filteredData.filter((item) =>
//       item.courseId.toLowerCase().includes(params.courseId!.toLowerCase()),
//     );
//   }

//   // 过滤课程名
//   if (params.courseName) {
//     filteredData = filteredData.filter((item) =>
//       item.courseName.includes(params.courseName!),
//     );
//   }

//   // 分页
//   const start = (params.page - 1) * params.pageSize;
//   const end = start + params.pageSize;
//   const pageData = filteredData.slice(start, end);

//   return {
//     page: params.page,
//     pageSize: params.pageSize,
//     total: filteredData.length,
//     items: pageData,
//   };
// }

export async function getCourseListApi(params: {
  courseName?: string;
  page: number;
  pageSize: number;
}) {
  // 过滤课程名
  const courseList = ref();
  courseList.value = await (params.courseName
    ? getCourseByName(params.courseName)
    : fetchCourseList());

  // 分页
  const start = (params.page - 1) * params.pageSize;
  const end = start + params.pageSize;
  const pageData = courseList.value.slice(start, end);

  return {
    page: params.page,
    pageSize: params.pageSize,
    total: courseList.value.length,
    items: pageData,
  };
}

// 模拟成绩列表API
export async function getGradeListApi(params: {
  courseId?: string;
  page: number;
  pageSize: number;
  stuId?: string;
}) {
  // 过滤学号
  const gradeList = ref();
  gradeList.value = await (params.stuId
    ? getGradeByStuId(params.stuId)
    : fetchGradeList());

  // 分页
  const start = (params.page - 1) * params.pageSize;
  const end = start + params.pageSize;
  const pageData = gradeList.value.slice(start, end);

  return {
    page: params.page,
    pageSize: params.pageSize,
    total: gradeList.value.length,
    items: pageData,
  };
}
export async function getLogListApi(params: {
  page: number;
  pageSize: number;
}) {
  // 直接调用真实的获取日志列表API
  const logList = ref();
  logList.value = await getLogList();

  // 分页
  const start = (params.page - 1) * params.pageSize;
  const end = start + params.pageSize;
  const pageData = logList.value.slice(start, end);

  return {
    page: params.page,
    pageSize: params.pageSize,
    total: logList.value.length,
    items: pageData,
  };
}
