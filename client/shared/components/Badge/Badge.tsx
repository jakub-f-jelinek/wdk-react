import classNames from "classnames";
import type { ReactElement } from "react";
import styles from "./Badge.module.scss";

type BadgeVariant = "Success" | "Error" | "Alert" | "Blue" | "Pink" | "Light";

interface BadgeProps {
  variant?: BadgeVariant;
  title?: string;
  icon?: ReactElement;
}

export const Badge: React.FC<BadgeProps> = ({ variant, title, icon }) => {
  return (
    <span className={classNames(styles.Badge, styles[`Badge${variant}`])}>
      <span className={styles.Title}>{title}</span>
      {icon && <span className={styles.Icon}>{icon}</span>}
    </span>
  );
};
