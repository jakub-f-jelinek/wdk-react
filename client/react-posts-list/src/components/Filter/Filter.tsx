import { Badge } from "@shared/components/Badge/Badge";
import { Button } from "@shared/components/Button/Button";
import { Dialog } from "@shared/components/Dialog/Dialog";
import { Image } from "@shared/components/Image/Image";
import { Input } from "@shared/components/Input/Input";
import { ListItem } from "@shared/components/ListItem/ListItem";
import { Select } from "@shared/components/Select/Select";
import { WrapperCard } from "@shared/components/WrapperCard/WrapperCard";
import { DogFilters, DogObject } from "@shared/types/types";
import {
  ChevronRight,
  Info,
  Mars,
  Plus,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Venus,
} from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import {
  FiltersState,
  resetFilter,
  setFilter,
  setPagination,
  setSearchText,
  Title,
} from "../../redux/filterSlice";

import { CardSkeleton } from "@shared/components/Card/Card-skeleton";
import { CardSkeletonError } from "@shared/components/Card/Card-skeleton-error";
import { Text } from "@shared/components/Text/Text";
import { Tooltip } from "@shared/components/Tooltip/Tooltip";
import { useEventListeners } from "@shared/hooks/EventListeners/useEventListeners";
import { usePagination } from "@shared/hooks/Pagination/Pagination";
import { RootState } from "src/redux/store";
import { useGetDogs } from "../../hooks/useQueryHook";
import { filters, mainSelect } from "../../utils/filters";
import styles from "./Filter.module.scss";

type CustomDogsResponse = {
  data: DogObject[];
  message?: string;
  pageIndex?: number;
  pageSize?: number;
  pageCount?: number;
  itemsCount?: number;
};

interface FilterProps {}

export const Filter: React.FC<FilterProps> = (props) => {
  const stateFilterValues = useSelector((state: RootState) => state.filters);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [openFilters, setOpenFilters] = useState(false);
  const [appliedFilters, setAppliedFilters] = useState<DogFilters>({});
  const [searchParams, setSearchParams] = useSearchParams();
  const [pageIndexValue, setPageIndexValue] = useState(0);
  const dispatch = useDispatch();

  const { isLoading, error, data, refetch } = useGetDogs(
    {
      pageIndex: pageIndexValue,
      pageSize: 10,
      filters: appliedFilters,
    },
    false
  ) as {
    isLoading: boolean;
    error: any;
    data: CustomDogsResponse | undefined;
    refetch: () => void;
  };

  // Pagination
  const pagination = usePagination({
    pageCount: data?.pageCount || 0,
    itemsCount: data?.itemsCount || 0,
    pageIndex: pageIndexValue,
    onPageChange: (newPageIndex: number) => {
      setPageIndexValue(newPageIndex);
      const stringPage = newPageIndex.toString();
      dispatch(setPagination(newPageIndex));
      setSearchParams({ page: stringPage });
    },
  });

  const dialogRef = useRef(null);

  // Modal
  const openFilter = () => {
    setOpenFilters(!openFilters);
  };

  const handleClose = () => {
    if (openFilters) {
      setOpenFilters(false);
    }
  };

  // Shortcuts
  useEventListeners({
    escape: () => handleClose(),
  });

  // Reset filter
  const handleReset = () => {
    dispatch(resetFilter());
    dispatch(setSearchText(null));
    setSearchTerm("");
    setAppliedFilters({});
    setSearchParams();
  };

  // Search filters
  const handleSearch = () => {
    if (searchTerm !== "") {
      dispatch(setSearchText(searchTerm));
      searchParamsState("text", searchTerm);
    }

    if (searchTerm === "") {
      dispatch(
        setFilter({
          id: "search",
          value: null,
        })
      );

      dispatch(setSearchText(null));

      const updatedParams = new URLSearchParams(searchParams);
      updatedParams.delete("text");
      updatedParams.delete("search");
      setSearchParams(updatedParams);
    }

    dispatch(setPagination(0));

    const updatedSearchParams = new URLSearchParams(searchParams);
    updatedSearchParams.delete("page");
    setSearchParams(updatedSearchParams);

    const cleanedFilters = Object.fromEntries(
      Object.entries(stateFilterValues).filter(
        ([_, value]) =>
          value !== null && value !== undefined && value.length !== 0
      )
    ) as DogFilters;

    const newData = {
      ...cleanedFilters,
      ...(searchTerm !== "" && {
        search: {
          text: searchTerm,
          type: stateFilterValues.search?.type || "name",
        },
      }),
    };

    setAppliedFilters(newData);
  };

  const handleSelect = (
    e: any,
    id: keyof FiltersState,
    value: string | boolean | number | Title[] | null
  ) => {
    e.preventDefault();

    if (id === "search") {
      dispatch(
        setFilter({
          id: "search",
          value: value as string,
        })
      );
    } else {
      dispatch(
        setFilter({
          id: id,
          value: value,
        })
      );
    }

    searchParamsState(id, value);
  };

  const searchParamsState = (
    id: string,
    value: string | boolean | number | Title[] | null
  ) => {
    const updatedParams = new URLSearchParams(searchParams);

    if (
      value === null ||
      value === "" ||
      (Array.isArray(value) && value.length === 0)
    ) {
      updatedParams.delete(id);
    } else if (Array.isArray(value)) {
      updatedParams.set(id, value.join(","));
    } else {
      updatedParams.set(id, String(value));
    }

    setSearchParams(updatedParams);
  };

  const urlFiltersParams = () => {
    const urlFilters: Record<string, any> = {};

    searchParams.forEach((value, key) => {
      if (key === "titles") {
        urlFilters.titles = value.split(",") as Title[];
      } else if (key === "text") {
        setSearchTerm(value);
        urlFilters.text = value;
      } else if (value === "true" || value === "false") {
        urlFilters[key] = value === "true";
      } else if (key === "page") {
        const pageValue = parseInt(value, 10);
        setPageIndexValue(pageValue);
      } else {
        urlFilters[key] = value;
      }
    });

    if (Object.keys(urlFilters).length > 0) {
      Object.entries(urlFilters).forEach(([key, value]) => {
        dispatch(setFilter({ id: key as keyof FiltersState, value }));
      });

      setAppliedFilters(urlFilters);
    }
  };

  useEffect(() => {
    refetch();
  }, [appliedFilters, pageIndexValue]);

  useEffect(() => {
    urlFiltersParams();
  }, []);

  return (
    <div>
      <>
        <WrapperCard>
          <div className={styles.Wrapper}>
            <div className={styles.FilterInputWrapper}>
              <Input
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Vyhledat"
                icon={<Search size="12" />}
                border="None"
                value={searchTerm}
              />
              {mainSelect.map((select) => {
                const currentValue = stateFilterValues?.search?.type || "name";

                return (
                  <Select
                    key={select.id}
                    options={select.options}
                    onChange={(e) => handleSelect(e, "search", e.target.value)}
                    value={currentValue}
                    className={styles.FilterSelect}
                  />
                );
              })}
            </div>
            <div className={styles.FilterButtonWrapper}>
              <Button
                variant="ghost"
                title="Filtry"
                onClick={() => openFilter()}
                icon={<SlidersHorizontal />}
              />
              <Button
                variant="primary"
                title="Vyhledat"
                className={styles.ButtonSearch}
                icon={<Plus />}
                onClick={() => handleSearch()}
              />
            </div>
          </div>
        </WrapperCard>

        <div className={styles.List}>
          {error && <CardSkeletonError />}
          {data?.itemsCount === 0 && <CardSkeletonError notFound={true} />}
          {isLoading ? (
            <CardSkeleton />
          ) : (
            <>
              {data?.data?.map((item: DogObject, index) => {
                return (
                  <WrapperCard key={index}>
                    <div className={styles.BadgesWrapper}>
                      {item.gender && (
                        <Badge
                          variant={
                            item.gender === "female_dog" ? "Pink" : "Blue"
                          }
                          title={item.gender === "female_dog" ? "Fena" : "Pes"}
                          icon={
                            item.gender === "female_dog" ? <Venus /> : <Mars />
                          }
                        />
                      )}
                      {item.isBreeding && (
                        <Badge
                          variant="Light"
                          title={
                            item.gender === "female_dog" ? "Chovná" : "Chovný"
                          }
                          icon={
                            item.gender === "female_dog" &&
                            (item.isProductive === true ? (
                              <Info size={16} />
                            ) : undefined) ? (
                              <Tooltip
                                title="V produktivním věku"
                                isSvgChild={false}
                                style="info"
                              >
                                <Info size={16} />
                              </Tooltip>
                            ) : undefined
                          }
                        />
                      )}
                    </div>

                    <div className={styles.CardBody}>
                      <Image src={item.imageUrl} className={styles.CardImage} />
                      <div className={styles.CardContent}>
                        <ListItem label="Jméno" content={item.name} />

                        <ListItem
                          label="Otec"
                          nodes={item.fathers.reduce((acc, father, index) => {
                            acc.push(
                              <Text
                                key={father.name}
                                variant={father.url ? "link" : "span"}
                                title={father.name ? father.name : "/"}
                                link={father.url}
                              />
                            );
                            if (
                              index < item.fathers.length - 1 &&
                              item.fathers.length > 1
                            ) {
                              acc.push(", ");
                            }
                            return acc;
                          }, [] as React.ReactNode[])}
                        />

                        <ListItem
                          label="Matka"
                          content={item?.mother?.name || "/"}
                          nodes={
                            <Text
                              key={item.mother.name}
                              variant={item.mother.url ? "link" : "span"}
                              title={item.mother.name ? item.mother.name : "/"}
                              link={item.mother.url}
                            />
                          }
                        />

                        <ListItem
                          label="Číslo zápisu"
                          content={item.registrationNumber ?? "N/A"}
                          borderBottom={false}
                        />

                        <div className={styles.ButtonWrapper}>
                          <Button
                            link={item.detailUrl}
                            variant="ghost"
                            title="Zobrazit více"
                            icon={<ChevronRight />}
                          />
                        </div>
                      </div>
                    </div>
                  </WrapperCard>
                );
              })}
            </>
          )}
        </div>

        {(data?.itemsCount ?? 0) > 10 && pagination}

        <Dialog
          ref={dialogRef}
          heading="Filtry"
          open={openFilters}
          onClose={() => handleClose()}
          header={
            <div>
              <Text
                variant="p"
                title="Vyfiltrujte si hledaného IW pomocí kritérií níže."
              />
            </div>
          }
          content={
            <>
              {filters.map((filter, index) => {
                const value = (stateFilterValues as Record<string, any>)[
                  filter.id
                ];
                let displayValue: string | number | boolean | null | undefined;
                if (filter.id === "titles") {
                  displayValue =
                    Array.isArray(value) && value.length > 0 ? value[0] : null;
                } else {
                  displayValue = Array.isArray(value) ? null : value;
                }
                return (
                  <React.Fragment key={filter.id ?? index}>
                    {filter.isSelect ? (
                      <Select
                        label={filter.label}
                        labelWeight="600"
                        options={filter.options ?? []}
                        value={displayValue}
                        col={true}
                        border="bottom"
                        className={styles.Select}
                        onChange={(e) => {
                          const targetValue = e.target.value;
                          let newValue: string | boolean | number | null;
                          if (targetValue === "") {
                            newValue = null;
                          } else if (targetValue === "true") {
                            newValue = true;
                          } else if (targetValue === "false") {
                            newValue = false;
                          } else if (!isNaN(Number(targetValue))) {
                            newValue = Number(targetValue);
                          } else {
                            newValue = targetValue;
                          }
                          if (filter.id === "titles") {
                            const arrayValue =
                              newValue === null ? [] : [newValue as Title];
                            handleSelect(e, filter.id, arrayValue);
                          } else {
                            handleSelect(e, filter.id, newValue);
                          }
                        }}
                      />
                    ) : (
                      <Input
                        label={filter.label}
                        labelSize="sm"
                        labelWeight="600"
                        border="Bottom"
                        className={styles.InputWrapper}
                        type={filter.type}
                        value={value ? value : ""}
                        classNameInput={styles.Input}
                        placeholder={filter.placeholder}
                        onChange={(e) =>
                          handleSelect(e, filter.id, e.target.value)
                        }
                      />
                    )}
                  </React.Fragment>
                );
              })}
            </>
          }
          footerBorder={true}
          footer={
            <>
              <Button
                variant="ghost"
                title="Resetovat filtry"
                icon={<RotateCcw />}
                onClick={handleReset}
              />
              <Button
                variant="primary"
                title="Zobrazit"
                onClick={() => {
                  handleClose();
                  handleSearch();
                }}
              />
            </>
          }
        />
      </>
    </div>
  );
};
