import { getFilterOptionsAPI } from '../../../../../src/controllers/Frontend/ProductController';

export async function GET(req: Request) {
  return getFilterOptionsAPI(req as any);
}