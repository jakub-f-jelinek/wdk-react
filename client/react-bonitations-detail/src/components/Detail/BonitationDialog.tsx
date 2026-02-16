import { ListItem } from "@shared/components/ListItem/ListItem";
import classNames from "classnames";
import styles from "./Detail.module.scss";

interface BonitationDialogProps {
  data: any;
}

export const BonitationDialog: React.FC<BonitationDialogProps> = (props) => {
  const { data } = props;

  const typeLabels: Record<string, string> = {
    head: "Hlava",
    eye: "Oko",
    ear: "Ucho",
    neck: "Krk",
    top_line: "Horní linie",
    tail: "Ocas",
    chest: "Hrudník",
    front_limbs: "Hrudní končetiny",
    rear_limbs: "Pánevní končetiny",
    movement: "Pohyb",
    fur: "Srst",
    type: "Typ",
    condition: "Kondice",
    temperament: "Povaha",
  };

  return (
    <div className={classNames(styles.dialogContent)}>
      {data?.map((param: any, index: number) => {
        const isLastItem = index === data.length - 1;

        return (
          <ListItem
            key={`bonitation-${param.type}-${index}`}
            label={typeLabels[param.type] || param.type}
            labelFontWeight="bold"
            content={param.text}
            extendedContent={param.value}
            borderBottom={!isLastItem}
          />
        );
      })}
    </div>
  );
};
