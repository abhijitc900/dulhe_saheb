import { Metadata } from 'next';
import { Suspense } from "react";
import ContactPage from './_components/ContactUs';

export const metadata: Metadata = {
  title: "Contact Us",
};

export default function ColorsPage() {
  return (
    <>
      {/* <Breadcrumb pageName="Colors" /> */}
      {/* <Suspense fallback={<div>Loading...</div>}> */}
      <div className="flex flex-col gap-10">
        <ContactPage />
      </div>
      {/* </Suspense> */}
    </>
  );
}
