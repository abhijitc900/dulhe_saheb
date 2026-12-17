import Breadcrumb from '../../../../src/components/Breadcrumbs/Breadcrumb';
import OrderManagement from './_components/OrderManagement';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Orders",
};

const BannersPage = () => {
  return (
    <>
      <Breadcrumb pageName="Order Management" />

      <div className="flex flex-col gap-10">
        <OrderManagement />
      </div>
    </>
  );
};

export default BannersPage;