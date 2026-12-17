import Breadcrumb from '../../../../../src/components/Breadcrumbs/Breadcrumb';
import StaticVideoManagement from './_components/StaticVideoManagement';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Static Video Module',
};

const StaticVideoPage = () => {
  return (
    <>
      <Breadcrumb pageName="Static Video Module" />
      <div className="flex flex-col gap-10">
        <StaticVideoManagement />
      </div>
    </>
  );
};

export default StaticVideoPage;
