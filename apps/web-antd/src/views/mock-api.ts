import { getStudentList, MOCK_STUDENT_DATA } from './table-data';

export namespace DemoTableApi {
  export interface PageFetchParams {
    [key: string]: any;
    page: number;
    pageSize: number;
    form: {
      [key: string]: any;
    };
  }
}

export function sleep(time = 1000) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(true);
    }, time);
  });
}

/**
 * 获取示例表格数据
 */
async function getExampleTableApi(params: DemoTableApi.PageFetchParams) {
  return new Promise<{ items: any; total: number }>((resolve) => {
    const { page, pageSize } = params;
    const items = MOCK_STUDENT_DATA.slice(
      (page - 1) * pageSize,
      page * pageSize,
    );

    // eslint-disable-next-line no-console
    console.log(items);

    sleep(1000).then(() => {
      resolve({
        total: items.length,
        items,
      });
    });
  });
}

async function getStudentListApi(params: DemoTableApi.PageFetchParams) {
  return new Promise((resolve) => {
    sleep(1000).then(async () => {
      const { page, pageSize, form } = params;
      const studentList = await getStudentList();
      const items = studentList.slice((page - 1) * pageSize, page * pageSize);
      resolve({
        total: studentList.length,
        items,
      });
    });
  });
}

export { getExampleTableApi, getStudentListApi };
