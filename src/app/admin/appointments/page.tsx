import Breadcrumb from "../../../../src/components/Breadcrumbs/Breadcrumb";
import { Metadata } from 'next';
import AppointmentManagement from "./_components/AppointmentManagement";

export const metadata: Metadata = {
  title: "Appointments",
};

export default function ColorsPage() {
  return (
    <>
      <Breadcrumb pageName="Appointments" />

      <div className="flex flex-col gap-10">
        <AppointmentManagement />
      </div>
    </>
  );
}