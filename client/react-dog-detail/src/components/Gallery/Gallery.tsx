import classNames from "classnames";
import { useMemo, useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import styles from "./Gallery.module.scss";

interface GalleryProps {
  images: string[];
}

export const GalleryWithLightbox: React.FC<GalleryProps> = (props) => {
  // props
  const { images } = props;

  // lightbox state (set current index)
  const [openIndex, setOpenIndex] = useState<number | undefined>(undefined);

  const currentImages = useMemo(() => {
    if (!images) return [];
    return images;
  }, [images]);

  const slides = useMemo(
    () => currentImages.map((src) => ({ src })),
    [currentImages],
  );

  const openLightBox = (index: number) => {
    const currentIndex = index;
    setOpenIndex(currentIndex);
  };

  return (
    <>
      <div
        className={classNames(
          styles.GalleryContainer,
          images.length === 1 && styles.SingleImage,
        )}
      >
        {images.map((img, index) => {
          return (
            <div className={styles.ImgWrapper}>
              <img
                key={`img-${index}`}
                src={img}
                alt={`gallery-img-${index}`}
                className={styles.GalleryImg}
                onClick={() => openLightBox(index)}
              />
            </div>
          );
        })}
      </div>

      {openIndex !== undefined && (
        <Lightbox
          open={true}
          close={() => setOpenIndex(undefined)}
          slides={slides}
          index={openIndex}
          carousel={{ finite: false }}
        />
      )}
    </>
  );
};

export default GalleryWithLightbox;
