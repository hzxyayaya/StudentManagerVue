import { requestClient } from '#/api/request';

export interface updateStudentParams extends Record<string, any> {
  stuId: number;
  stuName: string;
  stuPwd: string;
  stuAge: number;
  stuEmail: string;
  stuPhone: string;
}

export async function updateStudentApi(data: updateStudentParams) {
  return requestClient.put('/student/update', data);
}

export async function deleteStudentApi(id: number) {
  return requestClient.delete(`/student/delete/${id}`);
}

export interface addStudentParams extends Record<string, any> {
  stuName: string;
  stuPwd: string;
  stuAge: number;
  stuEmail: string;
  stuPhone: string;
}

export async function addStudentApi(data: addStudentParams) {
  return requestClient.post('/student/add', data);
}
