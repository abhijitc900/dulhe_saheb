import Breadcrumb from "../../../../../src/components/Breadcrumbs/Breadcrumb";
import type { Metadata } from "next";
import { GeneralSettingsForm } from "./_components/general-settings";

export const metadata: Metadata = {
  title: "Settings Page",
};

export default function SettingsPage() {
  return (
    <div className="mx-auto w-full max-w-[1200px]">
      <Breadcrumb pageName="Settings" />

      <div className="grid grid-cols-1 gap-8">
        <div className="col-span-1">
          <GeneralSettingsForm />
        </div>
      </div>
    </div>
  );
};

