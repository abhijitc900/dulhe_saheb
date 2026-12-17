import Breadcrumb from "../../../../src/components/Breadcrumbs/Breadcrumb";
import { Metadata } from 'next';
import LeadsManagement from "./_components/LeadsManagement";

export const metadata: Metadata = {
  title: "Leads/Inquiries",
};

export default function ProductsPage() {
  return (
    <>
      <Breadcrumb pageName="Leads & Inquiries" />

      <div className="flex flex-col gap-10">
        <LeadsManagement/>
      </div>
    </>
  );
}