import { Button } from "@shared/components/Button/Button";
import { CardSkeleton } from "@shared/components/Card/Card-skeleton";
import { CardSkeletonError } from "@shared/components/Card/Card-skeleton-error";
import { Link } from "@shared/components/Link/Link";
import { ListItem } from "@shared/components/ListItem/ListItem";
import { Select } from "@shared/components/Select/Select";
import { Text } from "@shared/components/Text/Text";
import { WrapperCard } from "@shared/components/WrapperCard/WrapperCard";
import { usePagination } from "@shared/hooks/Pagination/Pagination";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useQueryLitters, useQueryYears } from "../hooks/useQueryLitters";
import styles from "./List.module.scss";

interface ListLittersProps {}

export const ListLitters: React.FC<ListLittersProps> = (props) => {
  const {
    data: years,
    isLoading: isLoadingYears,
    error: errorYears,
  } = useQueryYears();

  const [searchParams, setSearchParams] = useSearchParams();
  const [pageIndexValue, setPageIndexValue] = useState(0);
  const isInitialized = useRef(false);
  const hasProcessedData = useRef(false);

  const [appliedFilters, setAppliedFilters] = useState<{
    pageIndex: number;
    pageSize: number;
    filters: {
      year: number | undefined;
      id: string | null;
    };
  }>({
    pageIndex: 0,
    pageSize: 10,
    filters: {
      year: undefined,
      id: null,
    },
  });

  const [searchData, setSearchData] = useState(appliedFilters);

  // Enable query only if we have year or id
  const { data, isLoading, error } = useQueryLitters(
    appliedFilters,
    appliedFilters.filters.year !== undefined ||
      appliedFilters.filters.id !== null,
  );
  const items = data?.data;

  const handleSelect = (value: string) => {
    setSearchData((prev) => ({
      ...prev,
      pageIndex: 0,
      filters: {
        id: null,
        year: Number(value),
      },
    }));

    setSearchParams((prev) => {
      const newParams = new URLSearchParams(prev);
      newParams.set("data-year", value);
      newParams.delete("pageIndex");
      newParams.delete("data-id");
      return newParams;
    });
  };

  const handleSearch = () => {
    // Remove id from filter when clicking Search
    const filtersWithoutId = {
      ...searchData,
      pageIndex: 0,
      filters: {
        ...searchData.filters,
        id: null,
      },
    };
    setSearchData(filtersWithoutId);
    setAppliedFilters(filtersWithoutId);

    // Set data-year in URL params
    setSearchParams((prev) => {
      const newParams = new URLSearchParams(prev);
      if (filtersWithoutId?.filters?.year !== undefined) {
        newParams.set("data-year", filtersWithoutId.filters.year.toString());
      }
      newParams.delete("data-id");
      newParams.delete("pageIndex");
      return newParams;
    });

    // Reset page index
    setPageIndexValue(0);
  };

  // Initialize filters when years are loaded
  useEffect(() => {
    if (
      years?.data?.data.years &&
      years?.data?.data.years.length > 0 &&
      !isInitialized.current
    ) {
      isInitialized.current = true;

      const latestYear = Math.max(
        ...years?.data?.data.years.map((y: String) => Number(y)),
      );

      const paramsYear = searchParams.get("data-year");
      const paramsPageIndex = searchParams.get("pageIndex");
      const paramsId = searchParams.get("data-id");
      const id = paramsId ? paramsId : null;

      let selectedYear: number | undefined;

      if (id !== null) {
        // If we have ID, leave year as undefined and set it later from data
        selectedYear = undefined;
      } else if (paramsYear) {
        const yearNum = Number(paramsYear);
        const checkYear = years?.data?.data.years.includes(yearNum.toString());
        selectedYear = checkYear ? yearNum : latestYear;
      } else {
        selectedYear = latestYear;
      }

      const pageIdx = paramsPageIndex ? Number(paramsPageIndex) : 0;

      const newFilters = {
        pageIndex: pageIdx,
        pageSize: 10,
        filters: {
          year: selectedYear,
          id: id,
        },
      };

      setSearchData(newFilters);
      setAppliedFilters(newFilters);
      setPageIndexValue(pageIdx);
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
    pageCount: data?.data?.pageCount || 0,
    itemsCount: data?.data?.itemsCount || 0,
    pageIndex: pageIndexValue,
    onPageChange: (newPageIndex: number) => {
      setPageIndexValue(newPageIndex);
      setSearchData((prev) => ({
        ...prev,
        pageIndex: newPageIndex,
      }));

      setSearchParams((prev) => {
        const newParams = new URLSearchParams(prev);
        newParams.set("pageIndex", newPageIndex.toString());
        return newParams;
      });

      setAppliedFilters((prev) => ({
        ...prev,
        pageIndex: newPageIndex,
      }));
    },
  });

  useEffect(() => {
    const hasID = searchParams.get("data-id");
    if (!hasID || hasProcessedData.current) return;

    if (
      data?.data?.data?.[0]?.birthDate &&
      appliedFilters.filters.year === undefined
    ) {
      hasProcessedData.current = true;
      const year = data.data.data[0].birthDate;
      const formattedYear = Number(year.split(".")[2]);

      setSearchData((prev) => ({
        ...prev,
        filters: {
          ...prev.filters,
          year: formattedYear,
        },
      }));
    }
  }, [data?.data?.data, searchParams, appliedFilters.filters.year]);

  // Reset hasProcessedData when ID changes
  useEffect(() => {
    const hasID = searchParams.get("data-id");
    if (!hasID) {
      hasProcessedData.current = false;
    }
  }, [searchParams]);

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
        {data?.data?.itemsCount === 0 && <CardSkeletonError notFound={true} />}

        {isLoading ? (
          <CardSkeleton />
        ) : (
          <>
            {/* TODO: types */}
            {items?.data?.map((item: any, index: number) => {
              return (
                <WrapperCard key={`${item.id}-${index}`}>
                  <ListItem label="Název CHS" content={item.kennel} />
                  <ListItem label="Chovatel" content={item.breeder} />
                  <ListItem
                    label="Matka"
                    nodes={
                      <Link
                        url={item.mother.url ? item.mother.url : ""}
                        node={
                          <Text
                            variant="span"
                            title={item.mother.name}
                            color={
                              !item.mother.url ? "neutral-950" : "primary-600"
                            }
                            weight={!item.mother.url ? "400" : "500"}
                          />
                        }
                      />
                    }
                  />
                  <ListItem
                    label="Otec"
                    nodes={item.fathers.map(
                      (father: { name: string; url: string }, idx: number) => {
                        return (
                          <span key={`${item.id}-father-${idx}`}>
                            <Link
                              url={father.url ? father.url : ""}
                              node={
                                <Text
                                  variant="span"
                                  title={father.name}
                                  color={
                                    !father.url ? "neutral-950" : "primary-600"
                                  }
                                  weight={!father.url ? "400" : "500"}
                                />
                              }
                            />
                            {idx < item.fathers.length - 1 && <span> / </span>}
                          </span>
                        );
                      },
                    )}
                  />
                  <ListItem label="Počet psů" content={item.counts.dog} />
                  <ListItem label="Počet fen" content={item.counts.femaleDog} />
                  <ListItem label="Datum narození" content={item.birthDate} />
                  <ListItem
                    label="Poznámka"
                    content={item.Note}
                    borderBottom={false}
                  />
                </WrapperCard>
              );
            }) || []}

            {(data?.data?.itemsCount ?? 0) > 10 && pagination}
          </>
        )}
      </div>
    </div>
  );
};
