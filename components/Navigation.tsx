import React from 'react';

interface NavigationProps {
  slideTitle: string;
  slideCounter: string;
}

const Navigation: React.FC<NavigationProps> = ({ slideTitle, slideCounter }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-lg p-3 md:p-4 flex justify-between items-center">
      <h1 className="text-lg md:text-xl font-bold text-gray-800">
        รายงานสรุปผลการทดลองใช้บริการ BeNeat
      </h1>
      <div className="flex items-center space-x-2 text-sm md:text-base text-gray-600">
        <span className="font-medium text-indigo-800">{slideTitle}</span>
        <span>{slideCounter}</span>
      </div>
    </nav>
  );
};

export default Navigation;