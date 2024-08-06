export const findMax = (array: any[], key: string) => Math.max(...array.map(item => item[key]));
export const findMin = (array: any[], key: string) => Math.min(...array.map(item => item[key]));