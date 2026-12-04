import React from 'react';

interface MeftheLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  lightText?: boolean;
  label?: string;
}

export const MeftheLogo: React.FC<MeftheLogoProps> = ({
  className = '',
  size = 'md',
  lightText = true,
  label = 'Mefthe Tech',
}) => {
  const iconDim = size === 'sm' ? 'w-6 h-6' : size === 'lg' ? 'w-9 h-9' : 'w-7 h-7';
  const textCls =
    size === 'sm'
      ? 'text-sm font-bold'
      : size === 'lg'
        ? 'text-xl font-bold'
        : 'text-base font-bold';

  return (
    <div className={`inline-flex items-center gap-2.5 shrink-0 ${className}`}>
      <svg
        viewBox="0 0 40 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconDim} shrink-0`}
        aria-hidden="true"
      >
        <path
          d="M4 30V9.5C4 7.3 6.5 6.1 8.2 7.4L18.2 15.1C19.3 15.9 20.7 15.9 21.8 15.1L31.8 7.4C33.5 6.1 36 7.3 36 9.5V30"
          stroke="#6965FF"
          strokeWidth="6.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M4 30L12.5 22.8L20 28.5L27.5 22.8L36 30"
          stroke="#3987FF"
          strokeWidth="5.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={`${textCls} font-display tracking-tight whitespace-nowrap ${
          lightText ? 'text-[#F4F6FA]' : 'text-slate-950'
        }`}
      >
        {label}
      </span>
    </div>
  );
};
