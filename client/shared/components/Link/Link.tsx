import { ReactNode } from "react";
import styles from "./Link.module.scss";

interface LinkProps {
  url: string;
  node: ReactNode;
  newTab?: boolean;
}

export const Link: React.FC<LinkProps> = (props) => {
  const { url, node, newTab = false } = props;

  if (!url || url.trim() === "") {
    return <>{node}</>;
  }

  return (
    <a href={url} target={newTab ? "_blank" : ""} className={styles.Link}>
      {node}
    </a>
  );
};
