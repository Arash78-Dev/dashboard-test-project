import { ButtonHTMLAttributes } from "react";
import styles from "./button.module.scss";

const Button = ({
  isLoading,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { isLoading?: boolean }) => {
  return (
    <button
      {...props}
      onClick={props.disabled || isLoading ? undefined : props.onClick}
      className={`${styles.button} ${props.className}`}
      disabled={isLoading}
    >
      {isLoading ? "loading..." : props.children}
    </button>
  );
};

export default Button;
