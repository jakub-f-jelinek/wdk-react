import { WrapperCard } from "../WrapperCard/WrapperCard";
import styles from "./Card-skeleton.module.scss";

interface CardSkeletonProps {
  hasImage?: boolean;
  hasBadge?: boolean;
}

export const CardSkeleton = (props: CardSkeletonProps) => {
  const { hasImage = true, hasBadge = true } = props;
  return (
    <WrapperCard>
      <div className={styles.Inner}>
        <div className={styles.Content}>
          {hasBadge && (
            <div className={styles.Header}>
              <div className={styles.Badges}>
                <div className={styles.Badge} />
                <div className={styles.Badge} />
              </div>
            </div>
          )}
          <div className={styles.Body}>
            {hasImage && (
              <div>
                <div className={styles.ImagePlaceholder} />
              </div>
            )}
            <div className={styles.Rows}>
              <div className={styles.SkeletonLine} />
              <div className={styles.SkeletonLine} />
              <div className={styles.SkeletonLine} />
              <div className={styles.SkeletonLine} />
            </div>
          </div>
          <div className={styles.Footer}>
            <div className={styles.Button} />
          </div>
        </div>
      </div>
    </WrapperCard>
  );
};
