import Breadcrumb from "../../../../src/components/Breadcrumbs/Breadcrumb";
import { Metadata } from 'next';
import InquiriesManagement from './_components/InquiriesManagement';

export const metadata: Metadata = {
  title: 'Inquiries',
};

export default function InquiriesPage() {
  return (
    <>
      <Breadcrumb pageName="Inquiries" />

      <div className="flex flex-col gap-10">
        <InquiriesManagement />
      </div>
    </>
  );
}
