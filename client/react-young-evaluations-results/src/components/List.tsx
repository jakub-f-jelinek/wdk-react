import { Button } from "@shared/components/Button/Button";
import { CardSkeleton } from "@shared/components/Card/Card-skeleton";
import { CardSkeletonError } from "@shared/components/Card/Card-skeleton-error";
import { ListItem } from "@shared/components/ListItem/ListItem";
import { Select } from "@shared/components/Select/Select";
import { Text } from "@shared/components/Text/Text";
import { WrapperCard } from "@shared/components/WrapperCard/WrapperCard";
import { usePagination } from "@shared/hooks/Pagination/Pagination";
import { ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  useQueryYears,
  useQueryYoungEvaluationsResults,
} from "../hooks/useQueryYoungEvaluationsResults";
import styles from "./List.module.scss";

interface ListYoungEvaluationsResultsProps {}

const dataObject = {
  pageIndex: 0,
  pageSize: 10,
  filters: {
    year: 2025,
  },
};

export const ListYoungEvaluationsResults: React.FC<
  ListYoungEvaluationsResultsProps
> = (props) => {
  const [searchData, setSearchData] = useState(dataObject);
  const [appliedFilters, setAppliedFilters] = useState(dataObject);
  const [searchParams, setSearchParams] = useSearchParams();
  const [pageIndexValue, setPageIndexValue] = useState(0);
  const { data, isLoading, error } =
    useQueryYoungEvaluationsResults(appliedFilters);
  const {
    data: years,
    isLoading: isLoadingYears,
    error: errorYears,
  } = useQueryYears();
  const items = data?.data;

  const handleSelect = (value: string) => {
    setSearchData((prev) => ({
      ...prev,
      filters: {
        ...prev.filters,
        year: Number(value),
      },
    }));

    searchParams.set("data-year", value);
    setSearchParams(searchParams);
  };

  const handleSearch = () => {
    setAppliedFilters(searchData);
  };

  // set last year to init filter
  useEffect(() => {
    if (years?.data?.data.years && years?.data?.data.years.length > 0) {
      const latestYear = Math.max(
        ...years?.data?.data.years.map((y: String) => Number(y))
      );

      const paramsYear = searchParams.get("data-year");
      const selectedYear = paramsYear ? Number(paramsYear) : latestYear;

      setSearchData((prev) => ({
        ...prev,
        filters: {
          ...prev.filters,
          year: selectedYear,
        },
      }));

      setAppliedFilters((prev) => ({
        ...prev,
        filters: {
          ...prev.filters,
          year: selectedYear,
        },
      }));
    }
  }, [years]);

  // Transform data - years range
  const options =
    years?.data?.data.years.map((year: string) => {
      return {
        label: year,
        value: Number(year),
      };
    }) || [];

  // Pagination
  const pagination = usePagination({
    pageCount: data?.pageCount || 0,
    itemsCount: data?.itemsCount || 0,
    pageIndex: pageIndexValue,
    onPageChange: (newPageIndex: number) => {
      setPageIndexValue(newPageIndex);
    },
  });

  return (
    <div className={styles.PageWrapper}>
      {errorYears && <CardSkeletonError notFound={true} />}

      {isLoadingYears ? (
        <CardSkeleton />
      ) : (
        <WrapperCard>
          <div className={styles.Wrapper}>
            <Text variant="h4" title="Zvolte rok" weight="600" />
            <div className={styles.Select}>
              <Select
                options={options}
                onChange={(e) => handleSelect(e.target.value)}
                value={searchData.filters.year}
              />
            </div>
            <Button
              variant="primary"
              title="Vyhledat"
              onClick={() => handleSearch()}
            />
          </div>
        </WrapperCard>
      )}
      <div className={styles.List}>
        {error && <CardSkeletonError notFound={true} />}
        {items?.itemsCount === 0 && <CardSkeletonError notFound={true} />}

        {isLoading ? (
          <CardSkeleton />
        ) : (
          <>
            {items?.data?.map((item: any, index: number) => {
              return (
                <WrapperCard key={`${item.id}-${index}`}>
                  <ListItem label="Název" content={item.name} />
                  <ListItem label="Datum" content={item.date} />
                  <ListItem label="Rozhodčí" content={item.judge} />
                  <div className={styles.ButtonWrapper}>
                    <Button
                      link={item.detailUrl}
                      variant="ghost"
                      title="Zobrazit více"
                      icon={<ChevronRight />}
                    />
                  </div>
                </WrapperCard>
              );
            }) || []}

            {(data?.itemsCount ?? 0) > 10 && pagination}
          </>
        )}
      </div>
    </div>
  );
};
