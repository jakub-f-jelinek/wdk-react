import { Button } from "@shared/components/Button/Button";
import { CardSkeleton } from "@shared/components/Card/Card-skeleton";
import { CardSkeletonError } from "@shared/components/Card/Card-skeleton-error";
import { Dialog } from "@shared/components/Dialog/Dialog";
import { ListItem } from "@shared/components/ListItem/ListItem";
import { Text } from "@shared/components/Text/Text";
import { WrapperCard } from "@shared/components/WrapperCard/WrapperCard";
import classNames from "classnames";
import { CalendarDays, ChevronLeft } from "lucide-react";
import { useState } from "react";
import { useGetBonitationDetail } from "../../../api/useGetBonitationDetail";
import { BonitationDialog } from "./BonitationDialog";
import styles from "./Detail.module.scss";
import { Link } from "@shared/components/Link/Link";

export interface DetailProps {
  postID: string;
}

export const Detail: React.FC<DetailProps> = (props) => {
  const { postID } = props;
  const slug = postID;
  const { data, isLoading, error } = useGetBonitationDetail(slug);

  const [bonitationDialogData, setBonitationDialogData] = useState<any[] | null>(null);

  const [openDialog, setOpenDialog] = useState(false);

  const evaluationData = data?.data;
  const items = data?.data?.items || [];

  const handleDialog = (params: any[]) => {
    setBonitationDialogData(params);
  };

  const handleClose = () => {
    setBonitationDialogData(null);
  };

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

      {items.length > 0 && evaluationData && (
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
                title={evaluationData.date}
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
            <Text title="Výsledek bonitace" variant="h2" weight="500" />
          </div>

          {items.map((dogItem: any, idx: number) => {
            const bonitationResult = dogItem?.bonitationResult;
            const dogInfo = dogItem?.dog;
            const fathersNames = dogInfo?.fathers?.map((f: any) => f.name).join(" × ") || "";
            const motherName = dogInfo?.mother?.name || "";
            const parentsDisplay =
              fathersNames && motherName
                ? `${fathersNames} × ${motherName}`
                : fathersNames || motherName || "Neznámí rodiče";
            const hasData = dogInfo && bonitationResult;
            return hasData ? (
              <div key={dogInfo?.id || idx} className={classNames(styles.Part, styles.PaddingInlineCard)}>
                <WrapperCard>
                  <ListItem label="Číslo zápisu" content={dogInfo.registrationNumber} />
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
                  <ListItem label="Majitel" content={dogInfo.owner || "N/A"} />
                  <ListItem label="Chovatel" content={dogInfo.breeder || "N/A"} />
                  <ListItem
                    className={classNames(styles.Link)}
                    label="Bonitační kód"
                    contentFontWeight="700"
                    contentFontColor="secondary-600"
                    content={dogItem.bonitation?.code}
                    onClickContent={() => handleDialog(dogItem.bonitation?.parameters)}
                  />
                  <ListItem label="Skus" content={bonitationResult.bite} />
                  <ListItem label="Počet zubů" content={bonitationResult.toothCount} />
                  <ListItem label="Barva" content={bonitationResult.color} />
                  <ListItem label="Výška" content={`${bonitationResult.height} cm`} />
                  <ListItem label="Chovný" content={bonitationResult.isBreeding === 1 ? "Ano" : "Ne"} />
                  <ListItem label="Poznámka" content={bonitationResult.note || "/"} borderBottom={false} />
                </WrapperCard>
              </div>
            ) : null;
          })}

          <div className={classNames(styles.Part, styles.PaddingInlineCard)}>
            <Button
              variant="secondary"
              title="Zpět"
              icon={<ChevronLeft />}
              iconPositon="before"
              link="/vysledky-bonitaci/"
            />
          </div>

          <Dialog
            heading="Bonitační kód"
            open={!!bonitationDialogData}
            onClose={() => handleClose()}
            content={<BonitationDialog data={bonitationDialogData} />}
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
