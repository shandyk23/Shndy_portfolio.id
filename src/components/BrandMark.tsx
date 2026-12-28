import React from 'react';

export function BrandMark({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M15.75 28L3.019 28L15.75 15.269L15.75 28ZM28 22.695L21.875 28L21.875 6.125L0 6.125L5.25 0L28 0L28 22.695ZM0 22.356L0 12.25L10.106 12.25L0 22.356Z"
        fill="currentColor"
      />
    </svg>
  );
}
