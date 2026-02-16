export type Dog = {
  id: number;
  registrationNumber?: string;
  name: string;
  birthDate: string;
  gender?: string;
  sex?: string;
  isBreeding?: boolean;
  yearOfBirth?: number;
  isAlive?: boolean;
  isWdkOwner?: boolean;
  titles?: string[];
  isVeteran?: boolean;
  fathers: string | string[];
  mother: string;
};

export type DogFilters = {
  search?: {
    text: string;
    type: "registrationNumber" | "owner" | "parent" | "name";
  };
  gender?: "dog" | "female_dog";
  isBreeding?: boolean;
  yearOfBirth?: number;
  isAlive?: boolean;
  isWdkOwner?: boolean;
  titles?: string[];
  isVeteran?: boolean;
  registrationNumber?: string;
};

export type DogsRequest = {
  pageIndex: number;
  pageSize: number;
  filters?: DogFilters;
};

export type PaginationData = {
  pageIndex?: number;
  pageSize?: number;
  pageCount: number;
  itemsCount: number;
};

export interface DogsResponseData {
  dogs: Dog[];
}

export interface DogsResponse {
  message: string;
  data: DogsResponseData;
  PaginationData: PaginationData;
}

export interface Fathers {
  name?: string;
  url?: string;
}

export interface Mother {
  name?: string;
  url?: string;
}

export type DogObject = {
  id: number;
  detailUrl: string;
  fathers: Fathers[];
  mother: Mother;
  gender: string;
  imageUrl?: string;
  isBreeding?: 1;
  name: string;
  registrationNumber: string;
  isProductive?: boolean;
};
