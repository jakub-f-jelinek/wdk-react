import { Button } from "@shared/components/Button/Button";
import { Input } from "@shared/components/Input/Input";
import { Text } from "@shared/components/Text/Text";
import { useDebounce } from "@shared/hooks/Debounce/useDebounce";
import { Dog } from "@shared/types/types";
import classNames from "classnames";
import { Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useUserDogs } from "../../hooks/useApplication";
import styles from "../Form/Form.module.scss";

interface BoxUserProps {
  itemObject: (result: Dog) => void;
  userId: number;
}

export const BoxUser: React.FC<BoxUserProps> = (props) => {
  const { itemObject, userId } = props;

  const [openSearchBar, setOpenSearchBar] = useState(false);

  const [searchText, setSearchText] = useState("");
  const [resultSelected, setResultSelected] = useState(false);

  const searchDebounceText = useDebounce(searchText, 300);

  const searchInput = useRef<HTMLInputElement>(null);
  const box = useRef<HTMLInputElement>(null);

  const searchDogs = {
    pageIndex: 0,
    pageSize: 10,
    filters: {
      search: {
        text: searchDebounceText,
        type: "name",
      },
      pagination: 0,
    },
  };

  const {
    isLoading: isLoadingSearch,
    error: errorSearch,
    data: dataSearch,
  } = useUserDogs(searchDogs, userId, searchDebounceText.length > 0);

  const handleClickResult = (result: any) => {
    itemObject(result);
    setResultSelected(true);
    setSearchText(result?.name || "");
    setOpenSearchBar(false);
  };

  const handleFocus = () => {
    if (searchText !== "") setOpenSearchBar(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setResultSelected(false);
    setSearchText(e.target.value);
  };

  useEffect(() => {
    if (!resultSelected && (dataSearch || isLoadingSearch || errorSearch)) {
      setOpenSearchBar(true);
    }
  }, [dataSearch, isLoadingSearch, errorSearch, resultSelected]);

  useEffect(() => {
    const clickOutisde = (e: MouseEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) {
        setOpenSearchBar(false);
      }
    };

    document.addEventListener("click", clickOutisde);
    return () => document.removeEventListener("mousedown", clickOutisde);
  }, []);

  return (
    <div className={styles.Box}>
      <Text variant="h3" title="Vyhledat psího jedince" />
      <Text
        variant="span"
        title="Zadejte jméno"
        className={styles.Subheading}
      />
      <div
        className={classNames(styles.InputWrapper, styles.SearchBox)}
        ref={box}
      >
        <Input
          ref={searchInput}
          border="None"
          onChange={handleInputChange}
          onFocus={() => handleFocus()}
          value={searchText}
        />
        <div
          className={classNames(
            styles.SearchResultBox,
            openSearchBar && searchText !== "" && styles.Active
          )}
        >
          {isLoadingSearch && (
            <div className={styles.EmptyState}>
              <Text variant="h4" title="Hledám..." />
            </div>
          )}
          {(errorSearch || dataSearch?.data?.length === 0) && (
            <div className={styles.EmptyState}>
              <Text variant="h4" title="Nebyly nalazeny žádné výsledky..." />
            </div>
          )}
          {dataSearch &&
            dataSearch.data.map((result: any, index: number) => (
              <div
                key={index}
                className={styles.ResultItem}
                onClick={() => handleClickResult(result)}
              >
                <Text className={styles.ResultItemName} title={result?.name} />
                <Button
                  className={styles.ResultItemButton}
                  variant="link"
                  size="sm"
                  icon={<Plus />}
                  title="Přidat"
                />
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};
