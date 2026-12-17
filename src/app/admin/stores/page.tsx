import Breadcrumb from "../../../../src/components/Breadcrumbs/Breadcrumb";
import { Metadata } from 'next';
import StoreLocator from "./_components/StoreManagement";
import StoresManagement from "./_components/StoreManagement";

export const metadata: Metadata = {
  title: "Stores",
};

export default function ProductsPage() {
  return (
    <>
      <Breadcrumb pageName="Stores" />

      <div className="flex flex-col gap-10">
        <StoresManagement />
      </div>
    </>
  );
}