import React from "react";

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}) => {
  const baseStyles = "inline-flex items-center justify-center font-bold transition-all duration-300 cursor-pointer rounded-xl hover:-translate-y-1 active:scale-95";

  const variants = {
    primary: "bg-gradient-to-b from-orange-400 to-orange-500 text-white shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40",
    secondary: "bg-zinc-900 text-white hover:bg-zinc-800 shadow-lg shadow-zinc-900/10",
    outline: "border-2 border-orange-500 text-orange-500 hover:bg-orange-50",
    ghost: "text-zinc-600 hover:bg-zinc-100",
  };

  const sizes = {
    sm: "px-5 py-2 text-sm",
    md: "px-8 py-3 text-md",
    lg: "px-10 py-4 lg:px-12 lg:py-5 text-lg md:text-xl",
  };

  const combinedClasses = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  return (
    <button className={combinedClasses} {...props}>
      {children}
    </button>
  );
};

export default Button;