import { requestClient } from '#/api/request';

export interface GradeRowType extends Record<string, any> {
  id?: number;
  stuId: string;
  stuName: string;
  courseId: string;
  courseName: string;
  score: number;
}

export interface AddGradeType extends Record<string, any> {
  stuId: string;
  courseId: string;
  score: number;
}
export async function fetchGradeList() {
  return requestClient.get<GradeRowType[]>('/grade/getAll');
}

export async function updateGradeApi(data: GradeRowType) {
  return requestClient.put('/grade/update', data);
}

export async function deleteGradeApi(id: number) {
  return requestClient.delete(`/grade/delete/${id}`);
}

export async function addGradeApi(data: AddGradeType) {
  return requestClient.post('/grade/add', data);
}
export async function getGradeByStuId(stuId: string) {
  return requestClient.get<GradeRowType[]>(`/grade/getByStuId/${stuId}`);
}
