import { useCallback, useState } from "react";

const ACCEPTED_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

const MAX_FILE_SIZE_MB = 2;

type UploadState = "idle" | "uploading" | "success" | "error";
type DocumentType =
  | "pedigree_certificate_copy_pdf"
  | "heart_examination"
  | "dna_profile";

export const useDocumentUpload = () => {
  const [fileUploadStates, setFileUploadStates] = useState<{
    [key: string]: UploadState;
  }>({
    pedigree_certificate_copy_pdf: "idle",
    heart_examination: "idle",
    dna_profile: "idle",
  });

  const [fileErrorMessages, setFileErrorMessages] = useState<{
    [key: string]: string;
  }>({
    pedigree_certificate_copy_pdf: "",
    heart_examination: "",
    dna_profile: "",
  });

  /**
   * Reset all document upload states and error messages
   */
  const resetAllStates = useCallback(() => {
    setFileUploadStates({
      pedigree_certificate_copy_pdf: "idle",
      heart_examination: "idle",
      dna_profile: "idle",
    });
    setFileErrorMessages({
      pedigree_certificate_copy_pdf: "",
      heart_examination: "",
      dna_profile: "",
    });
  }, []);

  /**
   * Update state for specific document
   */
  const updateDocumentState = useCallback(
    (type: DocumentType, state: UploadState, errorMessage?: string) => {
      setFileUploadStates((prev) => ({ ...prev, [type]: state }));
      if (errorMessage !== undefined) {
        setFileErrorMessages((prev) => ({ ...prev, [type]: errorMessage }));
      }
    },
    []
  );

  /**
   * Clear error message for specific document
   */
  const clearDocumentError = useCallback((type: DocumentType) => {
    setFileErrorMessages((prev) => ({ ...prev, [type]: "" }));
  }, []);

  /**
   * Initialize states from existing documents (e.g., from API response)
   */
  const initializeFromDocuments = useCallback(
    (documents: {
      pedigree_certificate_copy_pdf?: { id: number };
      heart_examination?: { id: number };
      dna_profile?: { id: number };
    }) => {
      const newStates: { [key: string]: UploadState } = {
        pedigree_certificate_copy_pdf: "idle",
        heart_examination: "idle",
        dna_profile: "idle",
      };

      Object.keys(newStates).forEach((type) => {
        if (documents[type as keyof typeof documents]?.id) {
          newStates[type] = "success";
        }
      });

      setFileUploadStates(newStates);
      setFileErrorMessages({
        pedigree_certificate_copy_pdf: "",
        heart_examination: "",
        dna_profile: "",
      });
    },
    []
  );

  /**
   * Validate file type and size
   */
  const validateFile = useCallback(
    (file: File): { isValid: boolean; errorMessage: string } => {
      const maxSizeInBytes = MAX_FILE_SIZE_MB * 1024 * 1024;

      if (!ACCEPTED_TYPES.includes(file.type)) {
        return {
          isValid: false,
          errorMessage: "Povolené jsou pouze soubory .doc, .docx a .pdf",
        };
      }

      if (file.size > maxSizeInBytes) {
        return {
          isValid: false,
          errorMessage: `Soubor je příliš velký. Maximální velikost je ${MAX_FILE_SIZE_MB} MB`,
        };
      }

      return {
        isValid: true,
        errorMessage: "",
      };
    },
    []
  );

  return {
    fileUploadStates,
    setFileUploadStates,
    fileErrorMessages,
    setFileErrorMessages,
    resetAllStates,
    updateDocumentState,
    clearDocumentError,
    initializeFromDocuments,
    validateFile,
  };
};
