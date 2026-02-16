import styles from "./Image.module.scss";

type ImageWithFallbackProps = {
  src?: string;
  alt?: string;
  className?: string;
  maxWidth?: string;
};

export const Image: React.FC<ImageWithFallbackProps> = ({
  src,
  alt = "image",
  className = "",
  maxWidth,
}) => {
  return (
    <div className={styles.Image}>
      {src ? (
        <img
          src={src && src.trim() !== "" ? src : ""}
          alt={alt}
          className={className}
          style={{ maxWidth: `${maxWidth}px` }}
        />
      ) : (
        <div className={styles.Placeholder}></div>
      )}
    </div>
  );
};
