import { CardSkeleton } from "@shared/components/Card/Card-skeleton";
import { CardSkeletonError } from "@shared/components/Card/Card-skeleton-error";
import { ListItem } from "@shared/components/ListItem/ListItem";
import { Text } from "@shared/components/Text/Text";
import { WrapperCard } from "@shared/components/WrapperCard/WrapperCard";
import { usePagination } from "@shared/hooks/Pagination/Pagination";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useGetRegionStats, useRegionPostQuery } from "../hooks/useQueryHook";
import styles from "./ListMap.module.scss";
import { Map } from "./Map/Map";

interface ListMapProps {}

export interface ListItem {
  id: string;
  title: string;
  breeder: string;
  email: string;
  website: string;
}

const filterData = {
  pageIndex: 0,
  pageSize: 10,
  filters: {
    regionCodes: [] as string[],
  },
};

export const ListMap: React.FC<ListMapProps> = (props) => {
  const [currentArea, setCurrentArea] = useState(filterData);
  const [regionsState, setRegionState] = useState({});
  const [searchParams, setSearchParams] = useSearchParams();

  const { isLoading, error, data } = useGetRegionStats(currentArea);

  const {
    isLoading: isLoadingRegions,
    error: errorRegions,
    data: dataRegions,
  } = useRegionPostQuery(currentArea);

  const handleClickArea = (area: string) => {
    if (area === currentArea.filters.regionCodes[0]) {
      setCurrentArea((prev) => ({
        ...prev,
        pageIndex: 0,
        filters: {
          ...prev.filters,
          regionCodes: [],
        },
      }));
      searchParams.delete("region");
      setSearchParams(searchParams);
    } else {
      setCurrentArea((prev) => ({
        ...prev,
        pageIndex: 0,
        filters: {
          ...prev.filters,
          regionCodes: [area],
        },
      }));
      setSearchParams({ region: area });
    }
  };

  useEffect(() => {
    if (data && data.data) {
      setRegionState(data.data);
    }
  }, [data]);

  useEffect(() => {
    const region = searchParams.get("region");
    if (region) {
      setCurrentArea((prev) => ({
        ...prev,
        filters: {
          regionCodes: [region],
        },
      }));
    }
  }, [searchParams]);

  const pagination = usePagination({
    pageCount: dataRegions?.pageCount || 0,
    itemsCount: dataRegions?.itemsCount || 0,
    pageIndex: currentArea.pageIndex,
    onPageChange: (newPageIndex: number) => {
      const page = newPageIndex
        ? newPageIndex.toString()
        : currentArea.pageIndex.toString();
      setSearchParams({ page: page });
      setCurrentArea((prev) => ({
        ...prev,
        pageIndex: newPageIndex,
      }));
    },
  });

  const loadingQueries = isLoading || isLoadingRegions;
  const errorQueries = error || errorRegions;

  return (
    <div>
      <Map
        currentArea={currentArea.filters.regionCodes}
        handleClickArea={handleClickArea}
        regions={Array.isArray(regionsState) ? regionsState : []}
      />

      <div className={styles.List}>
        {errorQueries && <CardSkeletonError />}
        {dataRegions?.itemsCount === 0 && <CardSkeletonError notFound={true} />}
        {loadingQueries ? (
          <CardSkeleton />
        ) : (
          <>
            {dataRegions?.data.map((item: ListItem) => {
              return (
                <WrapperCard key={item.id}>
                  <ListItem
                    label="Název chovatelské stanice"
                    content={item?.title}
                  />
                  <ListItem label="Chovatel" content={item?.breeder} />
                  <ListItem
                    label="E-mail"
                    content={item?.email}
                    nodes={
                      <Text
                        title={item?.email}
                        variant="link"
                        weight="600"
                        color="primary-600"
                        link={item?.email}
                        linkType="mail"
                      />
                    }
                  />
                  <ListItem
                    label="Webové stránky"
                    content={item?.website}
                    nodes={
                      <Text
                        title={item?.website}
                        variant="link"
                        link={item?.website}
                        linkType="blank"
                      />
                    }
                    borderBottom={false}
                  />
                </WrapperCard>
              );
            })}

            {(dataRegions.itemsCount ?? 0) > 10 && pagination}
          </>
        )}
      </div>
    </div>
  );
};
