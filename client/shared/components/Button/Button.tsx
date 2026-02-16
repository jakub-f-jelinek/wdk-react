import classNames from "classnames";
import { ReactElement } from "react";
import styles from "./Button.module.scss";

interface ButtonProps {
  title?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  variant:
    | "primary"
    | "secondary"
    | "tertiary"
    | "link"
    | "linkActive"
    | "linkBox"
    | "ghost"
    | "icon";
  disabled?: boolean;
  link?: string;
  newTab?: boolean;
  icon?: ReactElement;
  size?: "sm" | "md" | "iconBox";
  titleSize?: "sm" | "md";
  iconPositon?: "before" | "after";
  className?: string;
  classNameInner?: string;
  gap?: boolean;
  type?: "button" | "submit" | "reset";
}

export const Button = ({
  title,
  onClick,
  variant,
  disabled,
  link,
  newTab = false,
  icon,
  size,
  iconPositon,
  className,
  titleSize = "sm",
  gap = true,
  type = "button",
}: ButtonProps) => {
  const buttonElement = (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classNames(
        styles.Button,
        className,
        disabled ? styles.Disabled : "",
        {
          [styles.Primary]: variant === "primary",
          [styles.Secondary]: variant === "secondary",
          [styles.Tertiary]: variant === "tertiary",
          [styles.Link]: variant === "link",
          [styles.LinkActive]: variant === "linkActive",
          [styles.LinkBox]: variant === "linkBox",
          [styles.Ghost]: variant === "ghost",
          [styles.Icon]: variant === "icon",
        },
        {
          [styles.Medium]: size === "md",
          [styles.Small]: size === "sm",
          [styles.IconBox]: size === "iconBox",
        },
        styles.button
      )}
    >
      <div
        className={classNames(
          styles.ButtonInner,
          iconPositon === "before" ? styles.ReverseCol : "",
          !gap && styles.NoGap
        )}
      >
        <span
          className={classNames(
            styles.ButtonTitle,
            styles[`Size--${titleSize}`]
          )}
        >
          {title}
        </span>
        {icon && <span className={styles.Icon}>{icon}</span>}
      </div>
    </button>
  );

  if (link) {
    return (
      <a href={link} target={newTab ? "_blank" : ""}>
        {buttonElement}
      </a>
    );
  } else {
    return buttonElement;
  }
};
