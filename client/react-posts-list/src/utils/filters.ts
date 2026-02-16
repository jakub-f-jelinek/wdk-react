import type { FiltersState } from "../redux/filterSlice";

export const mainSelect = [
  {
    id: "type",
    options: [
      {
        label: "Psa/fenu",
        value: "name",
      },
      {
        label: "Rodiče",
        value: "parent",
      },
      {
        label: "Majitele",
        value: "owner",
      },
      {
        label: "Číslo zápisu",
        value: "registrationNumber",
      },
    ],
  },
];

export const filters: Array<{
  id: keyof FiltersState;
  label: string;
  isSelect?: boolean;
  type?: string;
  placeholder?: string;
  options?: Array<{
    label: string;
    value: string | number | boolean | null;
  }>;
}> = [
  {
    id: "gender",
    label: "Pohlaví",
    isSelect: true,
    options: [
      {
        label: "Vyberte možnost",
        value: null,
      },
      {
        label: "Pes",
        value: "dog",
      },
      {
        label: "Fena",
        value: "female_dog",
      },
    ],
  },
  {
    id: "breeding",
    label: "Chovný",
    isSelect: true,
    options: [
      {
        label: "Vyberte možnost",
        value: null,
      },
      {
        label: "Ano",
        value: true,
      },
      {
        label: "Ne",
        value: false,
      },
    ],
  },

  {
    id: "isAlive",
    label: "Žijící",
    isSelect: true,
    options: [
      {
        label: "Vyberte možnost",
        value: null,
      },
      {
        label: "Ano",
        value: true,
      },
      {
        label: "Ne",
        value: false,
      },
    ],
  },

  {
    id: "isVeteran",
    label: "Veterán",
    isSelect: true,
    options: [
      {
        label: "Vyberte možnost",
        value: null,
      },
      {
        label: "Ano",
        value: true,
      },
      {
        label: "Ne",
        value: false,
      },
    ],
  },

  {
    id: "ownerMember",
    label: "Majitel člen WDK",
    isSelect: true,
    options: [
      {
        label: "Vyberte možnost",
        value: null,
      },
      {
        label: "Ano",
        value: true,
      },
      {
        label: "Ne",
        value: false,
      },
    ],
  },

  {
    id: "titles",
    label: "Tituly",
    isSelect: true,
    options: [
      {
        label: "Vyberte možnost",
        value: null,
      },
      {
        label: "Junioršampion",
        value: "junior_champion",
      },
      {
        label: "Šampion",
        value: "champion",
      },
      {
        label: "Klub. šampion",
        value: "club_champion",
      },
      {
        label: "Interšampion",
        value: "international_champion",
      },
      {
        label: "Veterán šampion",
        value: "veteran_champion",
      },
    ],
  },

  {
    id: "yearOfBirth",
    label: "Rok narození",
    isSelect: false,
    type: "number",
    placeholder: "např.: 2025",
  },
];
