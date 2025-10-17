import { requestClient } from '#/api/request';

export interface CourseRowType extends Record<string, any> {
  id?: number;
  courseId: string;
  courseName: string;
  preCourseId?: string;
  credits: number;
}

export async function fetchCourseList() {
  return requestClient.get<CourseRowType[]>('/course/getAll');
}

export async function updateCourseApi(data: CourseRowType) {
  return requestClient.put('/course/update', data);
}

export async function deleteCourseApi(id: number) {
  return requestClient.delete(`/course/delete/${id}`);
}

export async function addCourseApi(data: CourseRowType) {
  return requestClient.post('/course/add', data);
}

export async function getStudentByName(name: string) {
  return requestClient.get<CourseRowType[]>('/student/getByName', {
    params: { name },
  });
}
