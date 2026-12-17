import Breadcrumb from "../../../../src/components/Breadcrumbs/Breadcrumb";
import { Metadata } from 'next';
import CartPage from "./_components/CartPage";
import Newsletter from "@/components/frontend-pages/home/Newsletter";

export const metadata: Metadata = {
  title: "Cart",
};

export default function ColorsPage() {
  return (
    <>
      {/* <Breadcrumb pageName="Colors" /> */}

      <div className="flex flex-col gap-10">
        <CartPage />
        <Newsletter/>
      </div>
    </>
  );
}