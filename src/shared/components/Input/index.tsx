import { InputHTMLAttributes } from "react";
import styles from "./input.module.scss";

export type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  errorMessage?: string;
  isInvalid?: boolean;
  title?: string;
};

const Input = ({ title, errorMessage, isInvalid, ...props }: InputProps) => {
  return (
    <div className={styles.input}>
      <label htmlFor={props.id} className={styles.input__label}>
        {title}
      </label>
      <input {...props} className={`${styles.input__input} ${isInvalid ? styles.input__input__invalid : ""}`} />
      {errorMessage && isInvalid && (
        <p className={styles.input__error}>{errorMessage}</p>
      )}
    </div>
  );
};

export default Input;