import classNames from "classnames";
import { ReactElement } from "react";
import styles from "./Text.module.scss";

export type TextVariant = "h1" | "h2" | "h3" | "h4" | "p" | "span" | "link";
export type TextWeigth =
  | "light"
  | "medium"
  | "bold"
  | "100"
  | "200"
  | "300"
  | "400"
  | "500"
  | "600"
  | "700"
  | "800";
export type TextColor =
  | "black"
  | "primary-100"
  | "primary-600"
  | "primary-700"
  | "primary-900"
  | "secondary-100"
  | "secondary-600"
  | "secondary-700"
  | "secondary-900"
  | "tertiary-100"
  | "tertiary-600"
  | "tertiary-700"
  | "tertiary-800"
  | "tertiary-900"
  | "neutral-50"
  | "neutral-300"
  | "neutral-500"
  | "neutral-600"
  | "neutral-700"
  | "neutral-950"
  | "red-50"
  | "red-300"
  | "error"
  | "warning"
  | "success";

interface TextProps {
  title: string;
  allowHTML?: boolean;
  variant?: TextVariant;
  uppercase?: boolean;
  className?: string;
  icon?: ReactElement;
  weight?: TextWeigth;
  color?: TextColor;
  link?: string;
  linkType?: "blank" | "mail" | "tel";
  onClickContent?: (e: React.MouseEvent<HTMLElement>) => void;
}

export const Text = ({
  title,
  variant,
  uppercase,
  className,
  icon,
  allowHTML = false,
  weight = "medium",
  color,
  link,
  linkType,
  onClickContent,
}: TextProps) => {
  const Tag = variant === "link" ? "a" : variant ? variant : "p";

  const getHref = () => {
    if (!link) return undefined;

    if (
      link.startsWith("http://") ||
      link.startsWith("https://") ||
      link.startsWith("//")
    ) {
      return link;
    }

    if (link.includes(".") && !link.startsWith("/")) {
      return `https://${link}`;
    }

    return link;
  };

  return (
    <Tag
      {...(variant === "link" && { href: getHref() })}
      {...(linkType === "mail" && { href: "mailto:" + link })}
      {...(linkType === "tel" && { href: "tel:" + link })}
      {...(linkType === "blank" && { target: "_blank" })}
      className={classNames(
        styles.Text,
        uppercase && styles.Uppercase,
        className,
        styles[`Weight--${weight}`],
        color && styles[`Color--${color}`],
        variant === "link" && styles.Link,
        onClickContent && styles.Clickable
      )}
      onClick={onClickContent}
    >
      {icon && <span className="icon">{icon}</span>}
      {allowHTML ? (
        <span dangerouslySetInnerHTML={{ __html: title }} />
      ) : (
        title
      )}
    </Tag>
  );
};
