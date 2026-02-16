import { CircleX } from "lucide-react";
import ReactDOM from "react-dom";

import classNames from "classnames";
import { useRef, useState } from "react";
import { useClickOutside } from "../../hooks/EventListeners/useEventListeners";
import { Button } from "../Button/Button";
import { Text } from "../Text/Text";
import { Confirm } from "./Confirm";
import styles from "./Dialog.module.scss";

interface DialogProps {
  open: boolean;
  onClose?: () => void;
  heading?: string;
  content?: React.ReactNode;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  footerLine?: boolean;
  ref?: React.RefObject<null>;
  footerBorder?: boolean;
  isOnEventClosable?: boolean;
  isClosable?: boolean;
}

export const Dialog: React.FC<DialogProps> = (props) => {
  const {
    open = false,
    heading,
    onClose,
    isOnEventClosable = false,
    isClosable = true,
    content,
    header,
    footer,
    footerBorder = false,
  } = props;

  const dialogRef = useRef<HTMLDivElement>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  useClickOutside(dialogRef, () => {
    if (open && isOnEventClosable) {
      handleRequestClose();
    }
  });

  const handleRequestClose = () => {
    if (!isClosable) {
      setConfirmOpen(true);
    } else {
      onClose?.();
    }
  };

  if (!open) return null;

  return ReactDOM.createPortal(
    <>
      <div className={styles.Overlay} />
      <div
        ref={dialogRef}
        className={styles.Wrapper}
        role="dialog"
        aria-modal="true"
        onSubmit={(e) => e.preventDefault()}
      >
        {confirmOpen && (
          <Confirm
            onConfirm={() => {
              setConfirmOpen(false);
              onClose?.();
            }}
            onCancel={() => setConfirmOpen(false)}
          />
        )}
        <div className={styles.Header}>
          <div className={styles.CloseButton}>
            {onClose && (
              <Button
                variant="icon"
                onClick={handleRequestClose}
                icon={<CircleX size="16" />}
              />
            )}
          </div>
          {heading && <Text className={styles.Title} title={heading} />}
          {header && (
            <div className={styles.HeaderElement}>{header as any}</div>
          )}
        </div>
        <div className={styles.Content}>{content as any}</div>
        <div
          className={classNames(
            styles.Footer,
            footerBorder && styles.FooterBorder
          )}
        >
          {footer as any}
        </div>
      </div>
    </>,
    document.body
  );
};
