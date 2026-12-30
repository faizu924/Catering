import React from 'react';

const VARIANT_STYLES = {
  Active: 'bg-[#E7F8EE] text-[#118D57]',
  Delivered: 'bg-[#E7F8EE] text-[#118D57]',
  Completed: 'bg-[#E7F8EE] text-[#118D57]',
  Scheduled: 'bg-[#E7F8EE] text-[#118D57]',
  'In Stock': 'bg-[#E7F8EE] text-[#118D57]',
  Solid: 'bg-[#E7F8EE] text-[#118D57]',
  Vegetarian: 'bg-[#E7F8EE] text-[#118D57]',
  Pending: 'bg-[#FFF4E5] text-[#B76E00]',
  'Low Stock': 'bg-[#FFF4E5] text-[#B76E00]',
  Missing: 'bg-[#FFE9E9] text-[#D92D20]',
  Expired: 'bg-[#FFE9E9] text-[#D92D20]',
  'Not Delivered': 'bg-[#FFE9E9] text-[#D92D20]',
  Liquid: 'bg-[#EBF3FE] text-[#0B63F6]',
  Inpatient: 'bg-[#EBF3FE] text-[#0B63F6]',
  'Non-Vegetarian': 'bg-[#FFF0E6] text-[#D9531E]',
};

export const StatusChip = ({ label, className = '' }) => {
  const style = VARIANT_STYLES[label] || 'bg-slate-100 text-slate-700';
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium whitespace-nowrap ${style} ${className}`}
    >
      {label}
    </span>
  );
};
