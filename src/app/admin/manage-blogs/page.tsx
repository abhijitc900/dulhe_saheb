import Breadcrumb from "../../../../src/components/Breadcrumbs/Breadcrumb";
import { Metadata } from 'next';
import ManageBlogs from "./_components/ManageBlogs";

export const metadata: Metadata = {
  title: "Manage Blogs",
};

export default function manageBlogs() {
  return (
    <>
      <Breadcrumb pageName="Manage Blogs" />

      <div className="flex flex-col gap-10">
        <ManageBlogs/>
      </div>
    </>
  );
}