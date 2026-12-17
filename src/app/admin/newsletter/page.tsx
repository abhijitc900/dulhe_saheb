import Breadcrumb from "../../../../src/components/Breadcrumbs/Breadcrumb";
import { Metadata } from 'next';
import ManageNewsletter from "./_component/ManageNewsletter";

export const metadata: Metadata = {
  title: "Newsletter",
};

export default function ProductsPage() {
  return (
    <>
      <Breadcrumb pageName="Newsletter" />

      <div className="flex flex-col gap-10">
        <ManageNewsletter/>
      </div>
    </>
  );
}