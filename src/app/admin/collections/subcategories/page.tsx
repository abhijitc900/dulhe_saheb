import Breadcrumb from "../../../../../src/components/Breadcrumbs/Breadcrumb";
import SubcategoriesManagement from "./_components/SubcategoriesManagement";
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Subcategories",
};

export default function SubcategoriesPage() {
  return (
    <>
      <Breadcrumb pageName="Subcategories" />

      <div className="flex flex-col gap-10">
        <SubcategoriesManagement />
      </div>
    </>
  );
}