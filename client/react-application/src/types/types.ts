// types.ts - nový soubor
export type DocumentType =
  | "pedigree_certificate_copy_pdf"
  | "heart_examination"
  | "dna_profile";

export type UploadState = "idle" | "uploading" | "success" | "error";

export interface DocumentUploadStates {
  [key: string]: UploadState;
}

export interface DocumentErrorMessages {
  [key: string]: string;
}

export interface DogFormData {
  id: number | null;
  registrationNumber?: string;
  name?: string;
  gender?: string;
  mother?: { name: string };
  birthDate?: string;
  owner?: string;
  breeder?: string;
  contactPhone?: string;
  contactEmail?: string;
  fathers?: Array<{ name: string }>;
  documents?: {
    pedigree_certificate_copy_pdf?: { id: number };
    heart_examination?: { id: number };
    dna_profile?: { id: number };
  };
}
