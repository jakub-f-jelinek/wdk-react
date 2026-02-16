import classNames from "classnames";
import { ChevronLeft } from "lucide-react";
import { Button } from "../Button/Button";
import { Text } from "../Text/Text";
import styles from "./Card-skeleton-error.module.scss";

interface CardSkeletonErrorProps {
  hasButton?: boolean;
  link?: string;
  mainText?: string;
  subText?: string;
  notFound?: boolean;
}

export const CardSkeletonError = (props: CardSkeletonErrorProps) => {
  const { hasButton, link, mainText, subText, notFound = false } = props;

  return (
    <div className={classNames(styles.Wrapper, notFound && styles.NotFound)}>
      <div className={styles.Image}></div>
      {notFound ? (
        <Text
          variant="h4"
          title={mainText ? mainText : "Nebyla nalazena žádná data"}
          weight="medium"
        />
      ) : (
        <Text
          variant="h4"
          title={
            mainText
              ? mainText
              : "Váš vlkodav zřejmě zabloudil do neznámého teritoria."
          }
          weight="medium"
        />
      )}
      {!notFound && (
        <Text
          variant="h4"
          title={
            subText
              ? subText
              : "Ale žádný strach - zpět na známé stezky se dostanete jedním klikem."
          }
        />
      )}
      {hasButton && (
        <Button
          variant="primary"
          title="Zpět"
          link={link && hasButton ? link : "/"}
          icon={<ChevronLeft />}
          iconPositon="before"
        />
      )}
    </div>
  );
};
