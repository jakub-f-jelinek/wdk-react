import { ChevronRight, Home } from "lucide-react";
import { Text } from "../Text/Text";
import styles from "./Breadcrumbs.module.scss";

interface BreadcrumbsProps {
  pageTitle?: string;
  pageLink?: string;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = (props) => {
  const { pageTitle, pageLink } = props;
  return (
    <div className={styles.Wrapper}>
      <a href="/" className={styles.Link}>
        <Home size="18" />
      </a>
      <ChevronRight size="18" />
      {pageLink ? (
        <a href={pageLink}>
          <Text variant="span" title={pageTitle || ""} />
        </a>
      ) : (
        <Text variant="span" title={pageTitle || ""} />
      )}
    </div>
  );
};
