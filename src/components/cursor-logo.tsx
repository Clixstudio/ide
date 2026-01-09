import * as React from "react";

export function CursorLogo(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 128 128"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M64.0001 0L128 32V96L64.0001 128L0 96V32L64.0001 0Z"
        fill="currentColor"
        fillOpacity="0.05"
      />
      <path
        d="M64 4L4 34V94L64 124L124 94V34L64 4Z"
        stroke="currentColor"
        strokeOpacity="0.1"
        strokeWidth="8"
      />
      <path
        d="M32 48L64 32L96 48M64 32V64M32 48V80L64 96L96 80V48L64 64L32 48Z"
        stroke="currentColor"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
