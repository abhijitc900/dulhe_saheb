import Breadcrumb from '../../../../../src/components/Breadcrumbs/Breadcrumb';
import CMSManagement from './_components/CMSManagement';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "CMS",
};

const CMSPage = () => {
  return (
    <>
      <Breadcrumb pageName="CMS Management" />

      <div className="flex flex-col gap-10">
        <CMSManagement />
      </div>
    </>
  );
};

export default CMSPage;