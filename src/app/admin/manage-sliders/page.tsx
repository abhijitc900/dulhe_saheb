import Breadcrumb from "../../../../src/components/Breadcrumbs/Breadcrumb";
import { Metadata } from 'next';
import ManageSlider from "./_components/ManageSlider";

export const metadata: Metadata = {
  title: "Manage Sliders",
};

export default function manageSliders() {
  return (
    <>
      <Breadcrumb pageName="Manage Sliders" />

      <div className="flex flex-col gap-10">
        <ManageSlider/>
      </div>
    </>
  );
}