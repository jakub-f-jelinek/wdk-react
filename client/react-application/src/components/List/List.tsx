import { Button } from "@shared/components/Button/Button";
import { CardSkeleton } from "@shared/components/Card/Card-skeleton";
import { CardSkeletonError } from "@shared/components/Card/Card-skeleton-error";
import { Dialog } from "@shared/components/Dialog/Dialog";
import { ListItem } from "@shared/components/ListItem/ListItem";
import { WrapperCard } from "@shared/components/WrapperCard/WrapperCard";
import { Plus } from "lucide-react";
import { useState } from "react";
import { useGetApplications, useGetUser } from "../../hooks/useApplication";
import { Form } from "../Form/Form";
import styles from "./List.module.scss";

export interface CurrentObject {
  id: number;
  youngEvaluation: boolean;
  bonitation: boolean;
  extraordinaryBonitation: boolean;
}

interface FormProps {}

const initCurrentTerm: CurrentObject = {
  id: -1,
  youngEvaluation: false,
  bonitation: false,
  extraordinaryBonitation: false,
};

export const List: React.FC<FormProps> = (props) => {
  const [open, setOpen] = useState(false);
  const [isClosable, setIsClosable] = useState(true);
  const [currentTerm, setCurrentTerm] = useState(initCurrentTerm);
  const { data, error, isLoading } = useGetApplications();
  const {
    data: userData,
    error: userError,
    isLoading: userLoading,
  } = useGetUser();

  const openModal = (
    termId: number,
    youngEvaluation: boolean,
    bonitation: boolean,
    extraordinaryBonitation: boolean
  ) => {
    setOpen(true);
    setCurrentTerm({
      id: termId,
      youngEvaluation: youngEvaluation,
      bonitation: bonitation,
      extraordinaryBonitation: extraordinaryBonitation,
    });
  };

  const handleClose = () => {
    setOpen(false);
    setCurrentTerm(initCurrentTerm);
    setIsClosable(true);
  };

  return (
    <div className={styles.List}>
      {error && userError && <CardSkeletonError notFound={true} />}
      {data?.data?.data.length === 0 && <CardSkeletonError notFound={true} />}

      {isLoading && userLoading ? (
        <CardSkeleton />
      ) : (
        <>
          {data?.data?.data?.map((item: any, index: number) => {
            return (
              <WrapperCard key={`${item.id}-${index}`}>
                <ListItem label="Název" content={item.name} />
                <ListItem label="Datum" content={item.date} />
                <ListItem label="Rozhodčí" content={item.judge} />
                <ListItem
                  label="Začátek přihlašování"
                  content={item.registrationStart}
                />
                <ListItem
                  label="Konec přihlašování"
                  content={item.registrationEnd}
                />
                <ListItem
                  label="Poznámka"
                  content={item.Note}
                  borderBottom={false}
                />

                <div className={styles.ButtonWrapper}>
                  <Button
                    variant="primary"
                    title="Přihlásit se"
                    icon={<Plus />}
                    onClick={() =>
                      openModal(
                        item?.termId,
                        item?.youngEvaluation,
                        item?.bonitation,
                        item?.extraordinaryBonitation
                      )
                    }
                  />
                </div>
              </WrapperCard>
            );
          }) || []}

          <Dialog
            heading="Přihláška"
            open={open}
            onClose={handleClose}
            isOnEventClosable={true}
            isClosable={isClosable}
            content={
              <Form
                currentTerm={currentTerm}
                handleClose={handleClose}
                userId={userData?.data?.id}
                setIsClosable={setIsClosable}
              />
            }
          />
        </>
      )}
    </div>
  );
};
