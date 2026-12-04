import { useState } from 'react';

interface InstitutionCrestProps {
  className?: string;
  withFrame?: boolean;
}

export function InstitutionCrest({
  className = 'h-10 w-10',
  withFrame = false,
}: InstitutionCrestProps) {
  const [imgError, setImgError] = useState(false);

  const imageNode = !imgError ? (
    <img
      src={`${import.meta.env.BASE_URL}assets/aistudio/image_cfb22d36.png`}
      alt="ตราพระเกี้ยวประจำโรงเรียนเตรียมอุดมศึกษาน้อมเกล้า นครราชสีมา"
      onError={() => setImgError(true)}
      className="h-full w-full object-contain"
    />
  ) : (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
      aria-hidden="true"
    >
      <path
        d="M32 4L56 12V31C56 45.5 45.6 56.2 32 60C18.4 56.2 8 45.5 8 31V12L32 4Z"
        fill="#0F294A"
        stroke="#BE185D"
        strokeWidth="2.5"
      />
      <path d="M32 14L35.5 21H28.5L32 14Z" fill="#FBCFE8" />
      <path
        d="M23 23.5C23 21.8 27 20.5 32 20.5C37 20.5 41 21.8 41 23.5L39.5 26.5H24.5L23 23.5Z"
        fill="#BE185D"
      />
    </svg>
  );

  if (withFrame) {
    return (
      <div
        className={`flex items-center justify-center rounded-lg bg-white p-1 ring-1 ring-pink-200/70 ${className}`}
      >
        {imageNode}
      </div>
    );
  }

  return <div className={`flex items-center justify-center ${className}`}>{imageNode}</div>;
}
