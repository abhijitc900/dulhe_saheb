import Breadcrumb from "../../../../src/components/Breadcrumbs/Breadcrumb";
import { Metadata } from 'next';
import ManageReview from "./_components/ReviewManagement";

export const metadata: Metadata = {
  title: "Reviews",
};

export default function ProductsPage() {
  return (
    <>
      <Breadcrumb pageName="Reviews" />

      <div className="flex flex-col gap-10">
        <ManageReview />
      </div>
    </>
  );
}