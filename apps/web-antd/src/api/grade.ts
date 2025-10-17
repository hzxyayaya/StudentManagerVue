import { requestClient } from '#/api/request';

interface GradeRowType extends Record<string, any> {
  id?: number;
  stuId: string;
  stuName: string;
  courseId: string;
  courseName: string;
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

export async function addGradeApi(data: GradeRowType) {
  return requestClient.post('/grade/add', data);
}
