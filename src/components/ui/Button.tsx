interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  onClick?: () => void;
}

export default function Button({
  children,
  variant = "primary",
  onClick,
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center rounded-lg px-5 py-3 text-sm font-medium transition-colors duration-200";

  const variants = {
    primary:
      "bg-black text-white hover:bg-neutral-800",
    secondary:
      "border border-neutral-600 text-neutral-200 hover:bg-neutral-800",
  };

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${variants[variant]}`}
    >
      {children}
    </button>
  );
}