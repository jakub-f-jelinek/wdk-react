import classNames from "classnames";
import { forwardRef, useId } from "react";
import styles from "./Input.module.scss";

interface InputProps {
  placeholder?: string;
  icon?: any;
  type?: string;
  value?: string;
  label?: string;
  border?: "Bottom" | "Around" | "None";
  className?: string;
  name?: string;
  disabled?: boolean;
  labelWeight?: "300" | "500" | "600" | "800";
  labelSize?: "sm" | "md" | "lg";
  direction?: "Col" | "Row";
  classNameInput?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      placeholder,
      icon,
      type,
      value,
      label,
      border,
      className,
      name,
      labelWeight = "300",
      labelSize = "md",
      disabled = false,
      direction = "Col",
      classNameInput,
      onChange,
      onBlur,
      onFocus,
    },
    ref
  ) => {
    const id = useId();

    return (
      <div
        className={classNames(
          styles.Wrapper,
          disabled && styles.IsDisabled,
          className,
          direction && styles[direction],
          type === "checkbox" && styles.Checkbox
        )}
      >
        {label && (
          <label
            className={classNames(
              styles.Label,
              styles[`Weight--${labelWeight}`],
              styles[`Size--${labelSize}`]
            )}
            htmlFor={id}
          >
            {label}
          </label>
        )}
        <div
          className={classNames(
            styles.InputContainer,
            border && styles[`${border}`]
          )}
        >
          {icon && <span className={styles.Icon}>{icon}</span>}
          <input
            id={id}
            ref={ref}
            type={type || "text"}
            placeholder={placeholder}
            value={value}
            name={name}
            onChange={onChange}
            onBlur={onBlur}
            onFocus={onFocus}
            className={classNames(styles.Input, classNameInput)}
            disabled={disabled}
          />
        </div>
      </div>
    );
  }
);

Input.displayName = "Input";
