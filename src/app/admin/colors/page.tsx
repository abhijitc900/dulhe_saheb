import Breadcrumb from "../../../../src/components/Breadcrumbs/Breadcrumb";
import ColorsManagement from "./_components/ColorsManagement";
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Colors",
};

export default function ColorsPage() {
  return (
    <>
      <Breadcrumb pageName="Colors" />

      <div className="flex flex-col gap-10">
        <ColorsManagement />
      </div>
    </>
  );
}