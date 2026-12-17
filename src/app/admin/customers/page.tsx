import Breadcrumb from "../../../../src/components/Breadcrumbs/Breadcrumb";
import CustomersManagement from "./_components/CustomersManagement";
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Customers",
};

export default function CustomersPage() {
  return (
    <>
      <Breadcrumb pageName="Customers" />

      <div className="flex flex-col gap-10">
        <CustomersManagement />
      </div>
    </>
  );
}
