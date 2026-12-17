import Breadcrumb from "../../../../src/components/Breadcrumbs/Breadcrumb";
import { Metadata } from 'next';
import ManageEmailTemplates from "./_components/ManageEmailTemplates";

export const metadata: Metadata = {
  title: "Email Templates",
};

export default function ProductsPage() {
  return (
    <>
      <Breadcrumb pageName="Email Templates" />

      <div className="flex flex-col gap-10">
        <ManageEmailTemplates/>
      </div>
    </>
  );
}