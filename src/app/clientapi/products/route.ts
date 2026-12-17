import { getProducts } from "../../../../src/controllers/Frontend/ProductController";

export async function GET(req: Request) {
  return getProducts(req as any);
}
