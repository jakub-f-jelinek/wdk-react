import { Button } from "@shared/components/Button/Button";
import { CardSkeleton } from "@shared/components/Card/Card-skeleton";
import { CardSkeletonError } from "@shared/components/Card/Card-skeleton-error";
import { ListItem } from "@shared/components/ListItem/ListItem";
import { Text } from "@shared/components/Text/Text";
import { WrapperCard } from "@shared/components/WrapperCard/WrapperCard";
import classNames from "classnames";
import { CalendarDays, ChevronLeft } from "lucide-react";
import { useGetEvaluationDetail } from "../../../api/useGetEvaluationDetail";
import styles from "./Detail.module.scss";
import { Link } from "@shared/components/Link/Link";

export interface DetailProps {
  postID: string;
}
export const Detail: React.FC<DetailProps> = (props) => {
  const { postID } = props;
  const slug = postID;
  const { data, isLoading, error } = useGetEvaluationDetail(slug);

  const evaluationData = data?.data;
  const items = evaluationData?.items || [];

  const hasData = evaluationData && items.length > 0;

  return (
    <div className={styles.PageWrapper}>
      {isLoading && (
        <>
          <CardSkeleton hasImage={false} />
          <CardSkeleton hasImage={false} />
          <CardSkeleton hasImage={false} />
        </>
      )}
      {error && <CardSkeletonError />}

      {hasData && (
        <>
          <div className={classNames(styles.Header, styles.PaddingInlineCard)}>
            <Text
              title={evaluationData.name}
              variant="h1"
              weight="600"
              className={styles.MainHeading}
            />
          </div>
          <div
            className={classNames(
              styles.Header,
              styles.PaddingInlineCard,
              styles.InfoWrapper
            )}
          >
            <div className={classNames(styles.Header, styles.Column)}>
              <Text
                title="Datum"
                variant="h3"
                weight="600"
                className={styles.SubHeading}
              />
              <Text
                title={evaluationData?.date}
                variant="h3"
                weight="500"
                className={styles.HeadingSmall}
                icon={<CalendarDays className={styles.Icon} />}
              />
            </div>

            <div className={classNames(styles.Header, styles.Column)}>
              <Text
                title="Rozhodčí"
                variant="h3"
                weight="600"
                className={styles.SubHeading}
              />
              <Text
                title={evaluationData.judge}
                variant="h3"
                weight="500"
                className={styles.HeadingSmall}
              />
            </div>
          </div>

          <div className={classNames(styles.Header, styles.PaddingInlineCard)}>
            <Text
              title="Výsledek svodu mladých"
              variant="h2"
              weight="500"
              className={styles.SubHeading}
            />
          </div>

          <div className={classNames(styles.Part, styles.PaddingInlineCard)}>
            {items.map((dogItem: any, idx: number) => {
              const evaluationResult = dogItem?.youngEvaluationResult || {};
              const dogInfo = dogItem?.dog || {};

              const fathersNames =
                dogInfo?.fathers?.map((f: any) => f.name).join(" + ") || "";
              const motherName = dogInfo?.mother?.name || "";

              const parentsDisplay =
                fathersNames && motherName
                  ? `${fathersNames} × ${motherName}`
                  : fathersNames || motherName || "Neznámí rodiče";

              return (
                <WrapperCard key={`${dogInfo.registrationNumber || idx}`}> 
                  <ListItem label="Číslo zápisu" content={dogInfo.registrationNumber}/>
                  <ListItem
                    label="Jméno psa/feny"
                    contentFontWeight="700"
                    contentFontColor="primary-700"
                    nodes={
                      <Link
                        url={dogInfo?.detailUrl}
                        node={
                          <Text
                            title={dogInfo.name || "/"}
                            variant="p"
                            weight="700"
                            color="primary-700"
                          />
                        }
                        newTab
                      />
                    }
                  />
                  <ListItem label="Datum narození" content={dogInfo?.birthDate} />
                  <ListItem label="Rodiče" content={parentsDisplay} />
                  <ListItem label="Majitel" content={dogInfo.owner} />
                  <ListItem label="Chovatel" content={dogInfo.breeder} />
                  <ListItem label="Skus" content={evaluationResult.bite} />
                  <ListItem label="Počet zubů" content={evaluationResult.toothCount} />
                  <ListItem label="Typ" content={evaluationResult.type} />
                  <ListItem label="Síla kostry" content={evaluationResult.boneStructure} />
                  <ListItem label="Oko" content={evaluationResult.eye} />
                  <ListItem label="Ucho" content={evaluationResult.ear} />
                  <ListItem label="P. končetiny" content={evaluationResult.forelimbs} />
                  <ListItem label="Z. končetiny" content={evaluationResult.hindLimbs} />
                  <ListItem label="Ocas" content={evaluationResult.tail} />
                  <ListItem label="Srst" content={evaluationResult.coat} />
                  <ListItem label="Pohyb" content={evaluationResult.move} />
                  <ListItem label="Povaha" content={evaluationResult.temperament} />
                  <ListItem label="Závěr" content={evaluationResult.conclusion} />
                  <ListItem label="Poznámka" content={evaluationResult.note} borderBottom={false}/>
                </WrapperCard>
              );
            })}
          </div>

          <div className={classNames(styles.Part, styles.PaddingInlineCard)}>
            <Button
              variant="secondary"
              title="Zpět"
              icon={<ChevronLeft />}
              iconPositon="before"
              link="/vysledky-svodu-mladych/"
            />
          </div>
        </>
      )}
    </div>
  );
};
