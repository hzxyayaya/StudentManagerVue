import { requestClient } from '#/api/request';

export interface Log {
  id: number;
  userName?: string;
  userRole?: string;
  path: string;
  method: string;
  statusCode: number;
  spendTime: string;
  timestamp: Date;
}

export async function getLogList() {
  return requestClient.get<Log[]>('/apiLog/getlogs');
}
