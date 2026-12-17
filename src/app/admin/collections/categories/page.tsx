import Breadcrumb from "../../../../../src/components/Breadcrumbs/Breadcrumb";
import CategoriesManagement from "./_components/CategoriesManagement";
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Categories",
};

export default function CategoriesPage() {
  return (
    <>
      <Breadcrumb pageName="Categories" />

      <div className="flex flex-col gap-10">
        <CategoriesManagement />
      </div>
    </>
  );
}