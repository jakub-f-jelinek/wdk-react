import classNames from "classnames";
import { ChevronDown } from "lucide-react";
import { useId } from "react";
import styles from "./Select.module.scss";

interface Option {
  label: string;
  value: string | number | boolean | null | undefined;
}

interface SelectProps {
  name?: string;
  label?: string;
  options: Option[];
  value?: string | number | boolean | null | undefined;
  className?: string;
  col?: boolean;
  disabled?: boolean;
  borderRadius?: "Around" | "None";
  labelWeight?: "300" | "500" | "600" | "800";
  labelSize?: "sm" | "md" | "lg";
  border?: "none" | "bottom";
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

export const Select: React.FC<SelectProps> = ({
  name,
  label,
  options = [],
  value,
  className,
  col = false,
  disabled = false,
  borderRadius = "None",
  labelSize = "sm",
  labelWeight = "300",
  border = "none",
  onChange,
}) => {
  const id = useId();

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    if (onChange) {
      onChange(e);
    }
  };

  return (
    <div
      className={classNames(
        styles.Wrapper,
        col && styles.Col,
        borderRadius !== "None" && styles.Around,
        disabled && styles.IsDisabled,
        border === "bottom" && styles.BorderBottom,
        className && className
      )}
    >
      {label && (
        <label
          htmlFor={id}
          className={classNames(
            styles.Label,
            styles[`Weight--${labelWeight}`],
            styles[`Size--${labelSize}`]
          )}
        >
          {label}
        </label>
      )}
      <div className={styles.WrapperInput}>
        <select
          className={styles.Select}
          name={name}
          id={id}
          disabled={disabled}
          value={value === null || value === undefined ? "" : String(value)}
          onChange={handleChange}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
            }
          }}
        >
          {options.map((option, index) => (
            <option
              key={`${String(option.value)}-${index}`}
              value={
                option.value === null || option.value === undefined
                  ? ""
                  : typeof option.value === "boolean"
                  ? String(option.value)
                  : String(option.value)
              }
            >
              {option.label}
            </option>
          ))}
        </select>
        <div className={styles.Icon}>
          <ChevronDown size="16" />
        </div>
      </div>
    </div>
  );
};
