import React from 'react';

interface SlideContentProps {
  htmlContent: string;
}

const SlideContent: React.FC<SlideContentProps> = ({ htmlContent }) => {
  // Using dangerouslySetInnerHTML as the source HTML is trusted and static.
  // In a real application with untrusted content, this would require sanitization.
  return (
    <div
      className="p-4 md:p-8 bg-white rounded-2xl shadow-custom slide-container overflow-y-auto transition-opacity duration-500 ease-in-out opacity-100"
      dangerouslySetInnerHTML={{ __html: htmlContent }}
    />
  );
};

export default SlideContent;
