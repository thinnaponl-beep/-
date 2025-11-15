import React from 'react';

interface FooterNavigationProps {
  onPrev: () => void;
  onNext: () => void;
  canGoPrev: boolean;
  canGoNext: boolean;
}

const FooterNavigation: React.FC<FooterNavigationProps> = ({ onPrev, onNext, canGoPrev, canGoNext }) => {
  return (
    <footer className="fixed bottom-0 left-0 w-full bg-gray-100 p-4 border-t border-gray-200 flex justify-center space-x-4 z-50">
      <button
        onClick={onPrev}
        disabled={!canGoPrev}
        className="px-6 py-2 bg-gray-300 text-gray-900 font-medium rounded-full hover:bg-gray-400 transition duration-150 disabled:opacity-50"
        aria-label="ย้อนกลับ (สไลด์ก่อนหน้า)"
      >
        <svg className="w-5 h-5 inline-block mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
        ย้อนกลับ
      </button>
      <button
        onClick={onNext}
        disabled={!canGoNext}
        className="px-6 py-2 bg-indigo-800 text-white font-medium rounded-full hover:bg-indigo-900 transition duration-150 disabled:opacity-50"
        aria-label="ถัดไป (สไลด์ถัดไป)"
      >
        ถัดไป
        <svg className="w-5 h-5 inline-block ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
      </button>
    </footer>
  );
};

export default FooterNavigation;