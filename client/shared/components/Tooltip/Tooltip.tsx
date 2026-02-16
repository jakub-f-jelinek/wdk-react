import classNames from "classnames";
import { ReactElement, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Text } from "../Text/Text";
import styles from "./Tooltip.module.scss";

interface TooltipProps {
  title: string;
  subTitle?: string;
  children: ReactElement;
  isSvgChild?: boolean;
  style?: "info";
  disabled?: boolean;
}

export const Tooltip: React.FC<TooltipProps> = (props) => {
  const { title, subTitle, children, isSvgChild, style, disabled } = props;
  const [visible, setVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [portalContainer, setPortalContainer] = useState<HTMLElement | null>(
    null
  );

  const tooltipRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isSvgChild && typeof document !== undefined) {
      const container = document.createElement("div");
      container.id = "tooltip-element";
      container.style.position = "fixed";
      container.style.top = "0";
      container.style.left = "0";
      container.style.zIndex = "999";
      container.style.pointerEvents = "none";
      document.body.appendChild(container);
      setPortalContainer(container);

      return () => {
        document.body.removeChild(container);
      };
    }
  }, [isSvgChild]);

  useEffect(() => {
    if (visible && tooltipRef.current && !isSvgChild) {
      const element = tooltipRef.current;
      const elementObject = element.getBoundingClientRect();

      const horizontal =
        elementObject.width + elementObject.x > window.innerWidth;

      if (horizontal) {
        element.style.left = `-${elementObject.width}px`;
        element.style.top = `-${elementObject.height}px`;
      }
    }
  }, [visible]);

  const handleMouseEnter = (e: React.MouseEvent) => {
    // get position
    setVisible(true);

    if (isSvgChild) {
      const rect = (e.target as Element).getBoundingClientRect();
      setMousePosition({
        x: rect.left + rect.width / 2,
        y: rect.top - 10,
      });
    }
  };

  const renderSvgTooltip = () => {
    if (!visible || !isSvgChild || !portalContainer) return;

    return createPortal(
      <div
        className={styles.SvgTooltip}
        style={{
          position: "fixed",
          zIndex: 1000,
          transform: "translate(-50%, -100%)",
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
        }}
      >
        <div className={styles.Wrapper}>
          <Text variant="span" title={title} />
          {subTitle && (
            <Text className={styles.SubTitle} variant="span" title={subTitle} />
          )}
        </div>
      </div>,
      portalContainer
    );
  };

  if (isSvgChild) {
    return (
      <g
        className={styles.SvgWrapper}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={() => setVisible(false)}
      >
        {children}
        {renderSvgTooltip()}
      </g>
    );
  }

  if (disabled) {
    return children;
  }

  return (
    <div
      className={styles.Wrapper}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {visible && (
        <div
          className={classNames(styles.Tooltip, style && styles.Info)}
          ref={tooltipRef}
        >
          <Text
            variant="p"
            title={title}
            className={classNames(
              style && styles.InfoText,
              !title && styles.NoText
            )}
          />
          {subTitle && (
            <Text
              variant="span"
              title={subTitle}
              className={classNames(
                style && styles.InfoText,
                !subTitle && styles.NoText
              )}
            />
          )}
        </div>
      )}
      {children}
    </div>
  );
};
