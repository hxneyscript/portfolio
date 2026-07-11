import type { ReactNode } from "react";

interface HeadingProps {
  children: ReactNode;
  level?: 1 | 2 | 3;
}

export default function Heading({
  children,
  level = 1,
}: HeadingProps) {
  switch (level) {
    case 1:
      return (
        <h1 className="text-6xl font-bold tracking-tight">
          {children}
        </h1>
      );

    case 2:
      return (
        <h2 className="text-4xl font-semibold tracking-tight">
          {children}
        </h2>
      );

    case 3:
      return (
        <h3 className="text-2xl font-semibold">
          {children}
        </h3>
      );

    default:
      return (
        <h1 className="text-6xl font-bold tracking-tight">
          {children}
        </h1>
      );
  }
}