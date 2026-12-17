import Breadcrumb from "../../../../src/components/Breadcrumbs/Breadcrumb";
import ProductsManagement from "./_components/ProductsManagement";
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Products",
};

export default function ProductsPage() {
  return (
    <>
      <Breadcrumb pageName="Products" />

      <div className="flex flex-col gap-10">
        <ProductsManagement />
      </div>
    </>
  );
}