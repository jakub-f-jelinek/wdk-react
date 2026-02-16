import { ChevronLeft, ChevronRight } from "lucide-react";
import React, { useMemo } from "react";
import { Button } from "../../components/Button/Button";
import { PaginationData } from "../../types/types";
import styles from "./Pagination.module.scss";

interface PaginationProps extends PaginationData {
  onPageChange?: (pageIndex: number) => void;
  onPageSizeChange?: (pageSize: number) => void;
}

export const usePagination = ({
  pageIndex = 0,
  pageSize = 10,
  pageCount = 0,
  itemsCount = 0,
  onPageChange,
}: PaginationProps) => {
  const handlePage = (newPageIndex: number) => {
    if (onPageChange) {
      onPageChange(newPageIndex);
    }
  };

  const paginationButtons = useMemo(() => {
    const buttons = [];
    const totalPages = pageCount || Math.ceil(itemsCount / pageSize);

    if (pageIndex !== 0 && pageCount > 10)
      buttons.push(
        <React.Fragment key="first-fragment">
          <Button
            className={styles.Button}
            variant={"linkBox"}
            key="first"
            title="1"
            onClick={() => handlePage(0)}
          />
          {pageIndex !== 1 && <span key="first-ellipsis">...</span>}
        </React.Fragment>,
      );

    let iterable =
      totalPages > 10 ? Math.max(0, Math.min(pageIndex, totalPages - 10)) : 0;
    let pageVariable = totalPages > 10 ? iterable + 10 : totalPages;

    for (let i = iterable; i < pageVariable; i++) {
      const pageNumber = (i + 1).toString();
      const isActive = i === pageIndex;

      buttons.push(
        <Button
          className={styles.Button}
          variant={isActive ? "linkActive" : "linkBox"}
          key={"btn-" + i}
          title={pageNumber}
          onClick={() => handlePage(i)}
        />,
      );
    }

    if (pageCount > 10 && pageVariable !== pageCount) {
      buttons.push(
        <React.Fragment key="last-fragment">
          <span key="last-ellipsis">...</span>
          <Button
            className={styles.Button}
            variant={"linkBox"}
            key="last"
            title={pageCount.toString()}
            onClick={() => handlePage(pageCount)}
          />
        </React.Fragment>,
      );
    }
    return buttons;
  }, [pageCount, itemsCount, pageSize, pageIndex, handlePage]);

  const paginationComponent = (
    <div className={styles.Pagination}>
      <Button
        key="pre-btn"
        className={styles.ButtonPrev}
        variant="link"
        icon={<ChevronLeft />}
        onClick={() => handlePage(Math.max(pageIndex - 1, 0))}
        gap={false}
      />
      {paginationButtons}
      <Button
        key="pre-next"
        className={styles.ButtonNext}
        variant="link"
        icon={<ChevronRight />}
        gap={false}
        onClick={() =>
          handlePage(
            Math.min(
              pageIndex + 1,
              pageCount ? pageCount - 1 : Math.ceil(itemsCount / pageSize) - 1,
            ),
          )
        }
      />
    </div>
  );

  return paginationComponent;
};
