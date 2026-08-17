import { PaginatedMeta } from '../types/common.js';

export const calculatePagination = (page?: number, limit?: number) => {
  const parsedPage = Math.max(1, page || 1);
  const parsedLimit = Math.min(100, Math.max(1, limit || 20));
  const offset = (parsedPage - 1) * parsedLimit;

  return { page: parsedPage, limit: parsedLimit, offset };
};

export const createPaginatedMeta = (page: number, limit: number, total: number): PaginatedMeta => {
  const totalPages = Math.ceil(total / limit);
  return { page, limit, total, totalPages };
};
