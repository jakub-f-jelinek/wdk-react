import classNames from "classnames";
import { ReactElement } from "react";
import { Text, TextColor, TextWeigth } from "../Text/Text";
import styles from "./ListItem.module.scss";
interface ListItemProps {
  className?: string;
  label: string | string[];
  content?: string;
  borderBottom?: boolean;
  labelFontWeight?: TextWeigth;
  labelFontColor?: TextColor;
  contentFontWeight?: TextWeigth;
  contentFontColor?: TextColor;
  labelIcon?: ReactElement;
  extendedContent?: string;
  onClickContent?: (e: React.MouseEvent<HTMLElement>) => void;
  nodes?: React.ReactNode;
}

export const ListItem: React.FC<ListItemProps> = (props) => {
  const {
    className,
    label,
    content,
    borderBottom = true,
    labelFontWeight = "600",
    contentFontWeight = "400",
    labelFontColor = "neutral-950",
    contentFontColor = "neutral-950",
    labelIcon,
    extendedContent,
    onClickContent,
    nodes,
  } = props;

  return (
    <div
      className={classNames(
        styles.Item,
        className && className,
        !borderBottom && styles.BorderBottom,
        extendedContent && styles.Extended
      )}
    >
      <div className={styles.LabelCol}>
        {labelIcon && <span className={styles.Icon}>{labelIcon}</span>}
        <Text
          variant="p"
          color={labelFontColor}
          weight={labelFontWeight}
          title={
            label ? (Array.isArray(label) ? label.join(", ") : label) : "/"
          }
        />
      </div>
      {!nodes && (
        <div className={styles.ContentCol}>
          <Text
            variant="p"
            color={contentFontColor}
            weight={contentFontWeight}
            onClickContent={onClickContent}
            title={
              content
                ? Array.isArray(content)
                  ? content.join(", ")
                  : content
                : "/"
            }
          />
        </div>
      )}

      {nodes && (
        <div className={styles.ContentCol}>{nodes && (nodes as any)}</div>
      )}
      {extendedContent && (
        <div className={styles.ExtendedCol}>
          <Text
            variant="p"
            color={contentFontColor}
            weight={contentFontWeight}
            title={
              extendedContent
                ? Array.isArray(extendedContent)
                  ? extendedContent.join(", ")
                  : extendedContent
                : "/"
            }
          />
        </div>
      )}
    </div>
  );
};
