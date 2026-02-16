export const documentsStructure: Array<{
  type: "pedigree_certificate_copy_pdf" | "heart_examination" | "dna_profile";
  id: number | null;
  file: File | undefined;
}> = [
  {
    type: "pedigree_certificate_copy_pdf",
    id: null,
    file: undefined,
  },
  {
    type: "heart_examination",
    id: null,
    file: undefined,
  },
  {
    type: "dna_profile",
    id: null,
    file: undefined,
  },
];
