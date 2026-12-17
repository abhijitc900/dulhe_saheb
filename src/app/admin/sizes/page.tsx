import Breadcrumb from "../../../../src/components/Breadcrumbs/Breadcrumb";
import SizesManagement from "./_components/SizesManagement";
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Sizes",
};

export default function SizesPage() {
  return (
    <>
      <Breadcrumb pageName="Sizes" />

      <div className="flex flex-col gap-10">
        <SizesManagement />
      </div>
    </>
  );
}