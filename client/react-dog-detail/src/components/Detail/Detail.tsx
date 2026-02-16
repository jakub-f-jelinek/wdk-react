import { Badge } from "@shared/components/Badge/Badge";
import { Button } from "@shared/components/Button/Button";
import { CardSkeleton } from "@shared/components/Card/Card-skeleton";
import { CardSkeletonError } from "@shared/components/Card/Card-skeleton-error";
import { Dialog } from "@shared/components/Dialog/Dialog";
import { ListItem } from "@shared/components/ListItem/ListItem";
import { Text } from "@shared/components/Text/Text";
import { WrapperCard } from "@shared/components/WrapperCard/WrapperCard";
import { Fathers } from "@shared/types/types";
import classNames from "classnames";
import { ChevronLeft, File, Info, Mars, Venus } from "lucide-react";
import { useState } from "react";
import { useGetDogDetail } from "../../../api/useGetDogDetail";
import GalleryWithLightbox from "../Gallery/Gallery";
import { BonitationDialog } from "./BonitationDialog";
import styles from "./Detail.module.scss";
import { Link } from "@shared/components/Link/Link";

export interface DetailProps {
  postID: string;
}
export const Detail: React.FC<DetailProps> = (props) => {
  const { postID } = props;
  const slug = postID;
  const { data, isLoading, error } = useGetDogDetail(slug);
  const [openDialog, setOpenDialog] = useState(false);

  const youngEvaluationResult = data?.data?.youngEvaluationResult;
  const bonitationResult = data?.data?.bonitationResult;

  const hasBonitationParams = Array.isArray(data?.data?.bonitation?.parameters) && data?.data?.bonitation?.parameters.length > 0;


  const item = data?.data;

  const handleDialog = () => {
    setOpenDialog(true);
  };

  const handleClose = () => {
    setOpenDialog(false);
  };

  return (
    <div className={styles.PageWraper}>
      {isLoading && (
        <>
          <CardSkeleton hasImage={false} />
          <CardSkeleton hasImage={false} />
          <CardSkeleton hasImage={false} />
        </>
      )}
      {error && <CardSkeletonError />}
      {item && (
        <>
          <div className={classNames(styles.Header, styles.PaddingInline)}>
            <Text
              title={item.name}
              variant="h1"
              weight="600"
              className={styles.MainHeading}
            />
            <div className={styles.BadgesWrapper}>
              {item.gender && (
                <Badge
                  variant={item.gender === "female_dog" ? "Pink" : "Light"}
                  title={item.gender === "female_dog" ? "Fena" : "Pes"}
                  icon={item.gender === "female_dog" ? <Venus /> : <Mars />}
                />
              )}
              {item.bonitationResult?.isBreeding === 1 && (
                <Badge variant="Light" title="Chovný" icon={<Info />} />
              )}
            </div>
          </div>

          {item?.images.length > 0 && (
            <GalleryWithLightbox images={item?.images} />
          )}

          <div className={styles.Body}>
            <div className={classNames(styles.Part, styles.PaddingInline)}>
              <ListItem
                label="Číslo zápisu"
                content={item.registrationNumber}
                contentFontWeight="500"
              />
              <ListItem label="Datum narození" content={item.birthDate} />

              {item.deathDate && (
                <ListItem label="Datum úmrtí" content={item.deathDate} />
              )}
              
              <ListItem
                label="Otec"
                nodes={item?.fathers?.reduce(
                  (acc: any, father: Fathers, index: number) => {
                    acc.push(
                      <Text
                        key={father.name}
                        variant={father.url ? "link" : "span"}
                        title={father.name ? father.name : "/"}
                        link={father.url}
                      />
                    );
                    if (index < item.fathers.length - 1 && item.fathers) {
                      console.log(item.fathers.length);
                      acc.push(", ");
                    }
                    return acc;
                  },
                  [] as React.ReactNode[]
                )}
              />

              <ListItem
                label="Matka"
                content={item?.mother?.name || "/"}
                nodes={
                  <Text
                    key={item.mother.name}
                    variant={item.mother.url ? "link" : "span"}
                    title={item.mother.name ? item.mother.name : "/"}
                    link={item.mother.url}
                  />
                }
              />
              <ListItem label="Majitel" content={item.owner} />
              <ListItem label="Chovatel" content={item.breeder} />
              <ListItem
                label="Vrhy"
                borderBottom={false}
                nodes={item.litters.map(
                  (litter: { name: string; detailUrl: string }, idx: number) => {
                    return (
                      <span key={`${item.id}-litter-${idx}`}>
                        <Link
                          url={litter.detailUrl ? litter.detailUrl : ""}
                          node={
                            <Text
                              variant="span"
                              title={litter.name}
                              color={!litter.detailUrl ? "neutral-950" : "primary-600"}
                              weight={!litter.detailUrl ? "400" : "500"}
                            />
                          }
                        />
                        {idx < item.litters.length - 1 && <span>, </span>}
                      </span>
                    );
                  }
                )}
              />
            </div>
          </div>

          {(item?.titles?.length > 0 || item?.exam) && (
            <div className={classNames(styles.Part, styles.PaddingInlineCard)}>
              <WrapperCard>
                <Text title="Dosažené tituly a zkoušky" variant="h3" weight="600" />

                {item?.titles.map((title: any, index: number) => {
                  const titlesCount = item.titles.length;
                  const hasExam = !!item?.exam;

                  const showBorder = (index + 1 === titlesCount && !hasExam) ? false : true;

                  return (
                    <ListItem
                      key={title?.type || `title-${index}`}
                      label={title?.label}
                      content={title?.text}
                      borderBottom={showBorder}
                    />
                  );
                })}

                {item?.exam && (
                  <ListItem
                    key="dog-exam"
                    label="Zkoušky"
                    content={item.exam}
                    borderBottom={false}
                  />
                )}

              </WrapperCard>
            </div>
          )}

          {bonitationResult && (
            <div className={classNames(styles.Part, styles.PaddingInlineCard)}>
              <WrapperCard>
                <ListItem
                  className={classNames(
                    styles.Link,
                    !hasBonitationParams && styles.NotClickable
                  )}
                  label="Bonitační kód"
                  contentFontColor="secondary-600"
                  contentFontWeight="500"
                  content={item?.bonitation?.code}
                  onClickContent={hasBonitationParams ? handleDialog : undefined}
                />
                <ListItem label="Skus" content={item?.bonitationResult?.bite} />
                <ListItem
                  label="Počet zubů"
                  content={item?.bonitationResult?.toothCount}
                />
                <ListItem label="Barva" content={item?.bonitationResult?.color} />
                <ListItem
                  label="Výška"
                  content={item?.bonitationResult?.height}
                />
                <ListItem
                  label="Chovný"
                  content={
                    item?.bonitationResult?.isBreeding === 1 ? "Ano" : "Ne"
                  }
                />
                <ListItem
                  label="Poznámka"
                  content={item?.bonitationResult?.note}
                  borderBottom={false}
                />
              </WrapperCard>
            </div>
          )}

          {youngEvaluationResult && (
            <div className={styles.Body}>
              <div className={classNames(styles.Part, styles.PaddingInline)}>
                <Text title="Výsledky svodu" variant="h3" weight="600" />
                <ListItem
                  label="Skus"
                  content={item?.youngEvaluationResult?.bite}
                />
                <ListItem
                  label="Počet zubů"
                  content={item?.youngEvaluationResult?.toothCount}
                />
                <ListItem
                  label="Typ"
                  content={item?.youngEvaluationResult?.type}
                />
                <ListItem
                  label="Síla kostry"
                  content={item?.youngEvaluationResult?.boneStructure}
                />
                <ListItem
                  label="Oko"
                  content={item?.youngEvaluationResult?.eye}
                />
                <ListItem
                  label="Ucho"
                  content={item?.youngEvaluationResult?.ear}
                />
                <ListItem
                  label="P. končetiny"
                  content={item?.youngEvaluationResult?.forelimbs}
                />
                <ListItem
                  label="Z. končetiny"
                  content={item?.youngEvaluationResult?.hindLimbs}
                />
                <ListItem
                  label="Ocas"
                  content={item?.youngEvaluationResult?.tail}
                />
                <ListItem
                  label="Srst"
                  content={item?.youngEvaluationResult?.coat}
                />
                <ListItem
                  label="Pohyb"
                  content={item?.youngEvaluationResult?.move}
                />
                <ListItem
                  label="Povaha"
                  content={item?.youngEvaluationResult?.temperament}
                />
                <ListItem
                  label="Výška"
                  content={item?.youngEvaluationResult?.height}
                />
                <ListItem
                  label="Závěr"
                  content={item?.youngEvaluationResult?.conclusion}
                />
                <ListItem
                  label="Poznámka"
                  content={item?.youngEvaluationResult?.note}
                  borderBottom={false}
                />
              </div>
            </div>
          )}

          {item?.otherNote && (
            <div className={classNames(styles.Part, styles.PaddingInlineCard)}>
              <WrapperCard>
                <Text title="Další informace" variant="h3" />
                <div className={styles.wpContentReset}>
                  <Text title={item?.otherNote} variant="p" allowHTML />
                </div>
              </WrapperCard>
            </div>
          )}

          {item.documents.length > 0 && (
            <div className={styles.Body}>
              <div
                className={classNames(
                  styles.Part,
                  styles.PaddingInline,
                  styles.Col
                )}
              >
                <Text title="Dokumenty" variant="h2" />
                {item?.documents.map((doc: any) => {
                  return (
                    <Button
                      key={doc.id}
                      variant="link"
                      title={doc.name}
                      link={doc.url}
                      newTab={true}
                      icon={<File />}
                      iconPositon="before"
                      titleSize="md"
                    />
                  );
                })}
              </div>
            </div>
          )}

          <div className={styles.Body}>
            <div className={classNames(styles.Part, styles.PaddingInline)}>
              <Button
                variant="secondary"
                title="Zpět"
                icon={<ChevronLeft />}
                iconPositon="before"
                link="/seznam-iw/"
              />
            </div>
          </div>

          <Dialog
            heading="Bonitační kód"
            open={openDialog}
            onClose={() => handleClose()}
            content={<BonitationDialog data={item?.bonitation?.parameters} />}
            footerLine={false}
            footer={
              <Button
                variant="primary"
                title="Zavřít"
                onClick={() => handleClose()}
              />
            }
          />
        </>
      )}
    </div>
  );
};
