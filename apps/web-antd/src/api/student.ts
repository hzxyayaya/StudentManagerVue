import type { Recordable } from '@vben/types';

import { requestClient } from '#/api/request';

export interface Student {
  id: number;
  stuId: string;
  stuName: string;
  stuPwd: string;
  gender: string;
  phone: string;
  birthDate: Date;
  major: string;
}

interface registerStudentParams extends Recordable<any> {
  stuName: string;
  stuId: string;
  stuPwd: string;
  stuGender: string;
  stuPhone: string;
  birthDate: Date;
}
export async function updateStudentApi(data: Student) {
  return requestClient.put('/student/update', data);
}

export async function deleteStudentApi(id: number) {
  return requestClient.delete(`/student/delete/${id}`);
}

export async function addStudentApi(data: Student) {
  return requestClient.post('/student/add', data);
}

export async function getStudentList() {
  return requestClient.get<Student[]>('/student/getAll');
}

export async function getStudentByName(name: string) {
  return requestClient.get<Student[]>('/student/getByName', {
    params: { name },
  });
}

export async function getStudentById(id: number) {
  return requestClient.get<Student>(`/student/get/${id}`);
}

export async function registerStudent(data: registerStudentParams) {
  return requestClient.post('/student/register', data);
}

export async function getGradeList(id: number) {
  return requestClient.get(`/student/getGradeById/${id}`);
}
