import { TriangleAlert } from "lucide-react";
import React from "react";
import ReactDOM from "react-dom";
import { Button } from "../Button/Button";
import { Text } from "../Text/Text";
import styles from "./Confirm.module.scss";

interface ConfirmProps {
  content?: React.ReactNode;
  onConfirm?: () => void;
  onCancel?: () => void;
}

export const Confirm: React.FC<ConfirmProps> = (props) => {
  const { content, onCancel, onConfirm } = props;

  return ReactDOM.createPortal(
    <>
      <div className={styles.Overlay}></div>
      <div className={styles.Confirm}>
        <div className={styles.Content}>{content && content}</div>
        {!content && (
          <div className={styles.Content}>
            <TriangleAlert size={24} />
            <div className={styles.Content} style={{ marginTop: "12px" }}>
              <Text variant="p" title="Byly provedeny změny." />
              <Text variant="h3" title="Opravdu chcete zavřít formulář?" />
            </div>
          </div>
        )}
        <div className={styles.ButtonGroup}>
          <Button variant="secondary" title="Zpět" onClick={onCancel} />
          <Button variant="primary" title="Zavřít" onClick={onConfirm} />
        </div>
      </div>
    </>,
    document.body
  );
};
