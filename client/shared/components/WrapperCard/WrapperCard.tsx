import { ReactNode } from "react";
import styles from "./WrapperCard.module.scss";

interface WrapperCardProps {
  children: ReactNode;
}

export const WrapperCard = (props: WrapperCardProps) => {
  const { children } = props;
  return <div className={styles.WrapperCard}>{children}</div>;
};
