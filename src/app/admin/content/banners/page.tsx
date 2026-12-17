import Breadcrumb from '../../../../../src/components/Breadcrumbs/Breadcrumb';
import BannerManagement from './_components/BannerManagement';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Banners",
};

const BannersPage = () => {
  return (
    <>
      <Breadcrumb pageName="Banner Management" />

      <div className="flex flex-col gap-10">
        <BannerManagement />
      </div>
    </>
  );
};

export default BannersPage;