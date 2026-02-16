import { Badge } from "@shared/components/Badge/Badge";
import { Input } from "@shared/components/Input/Input";
import { Text } from "@shared/components/Text/Text";
import { Dog } from "@shared/types/types";
import classNames from "classnames";
import { Check, Loader, X } from "lucide-react";
import { documentsStructure } from "../../utils/utils";
import styles from "./Form.module.scss";

interface DogFormData extends Omit<Dog, "mother" | "fathers"> {
  registrationNumber?: string;
  owner?: string;
  breeder?: string;
  contactPhone?: string;
  contactEmail?: string;
  mother?: string | { name: string };
  fathers?: Array<string | { name: string }>;
  documents?: {
    [key: string]: { id: number };
  };
}

interface FormDocumentsProps {
  errors: Record<string, any>;
  currentDog: DogFormData | null;
  fileUploadStates: {
    [key: string]: "idle" | "uploading" | "success" | "error";
  };
  fileErrorMessages: { [key: string]: string };
  updateDocumentState: (
    type: string,
    state: string,
    errorMessage?: string
  ) => void;
  setValue: (name: string, value: any) => void;
  getValues: (name?: string) => any;
  clearErrors: (name?: string) => void;
  validateFile: (file: File) => { isValid: boolean; errorMessage: string };
}

export const FormDocuments: React.FC<FormDocumentsProps> = (props) => {
  const {
    errors,
    currentDog,
    fileUploadStates,
    fileErrorMessages,
    updateDocumentState,
    validateFile,
    setValue,
    getValues,
    clearErrors,
  } = props;

  const prepareFileForUpload = (file: File | null, type: string) => {
    if (!file) {
      console.error("No file provided");
      return;
    }

    updateDocumentState(type as any, "idle", "");

    const validation = validateFile(file);

    if (!validation.isValid) {
      updateDocumentState(type as any, "error", validation.errorMessage);
      return;
    }

    // from custom hook - set docs to state, clear errors
    updateDocumentState(type as any, "success");

    const currentDocuments = getValues("documents");
    const documentsArray = Array.isArray(currentDocuments)
      ? currentDocuments
      : documentsStructure;

    const updatedDocsWithFile = documentsArray.map((item, index: number) => {
      if (item.type === type) {
        // clear docs - clearErrors from RHF useForm
        clearErrors(`documents.${index}.file` as any);
        return { ...item, file: file, id: null }; // reset ID for new file
      }
      return item;
    });

    setValue("documents", updatedDocsWithFile as any);
  };

  const renderFileUploadStatus = (type: string) => {
    const state = fileUploadStates[type];
    const errorMessage = fileErrorMessages[type];
    const currentDocuments = getValues("documents");
    const currentDoc = Array.isArray(currentDocuments)
      ? currentDocuments.find((doc) => doc.type === type)
      : null;

    if (currentDoc?.id && !currentDoc?.file) {
      return (
        <Badge variant="Success" title="Připraven" icon={<Check size={14} />} />
      );
    }

    switch (state) {
      case "uploading":
        return (
          <Badge
            variant="Light"
            title="Nahrávám..."
            icon={<Loader size={14} className={styles.SpinIcon} />}
          />
        );
      case "success":
        return (
          <Badge
            variant="Success"
            title="Připraven k odeslání"
            icon={<Check size={14} />}
          />
        );
      case "error":
        return (
          <div className={styles.ErrorStatusWrapper}>
            <Badge variant="Error" title="Chyba" icon={<X size={14} />} />
            {errorMessage && (
              <Text
                variant="span"
                className={styles.ErrorMessage}
                title={errorMessage}
              />
            )}
          </div>
        );
      default:
        return null;
    }
  };

  const DOCUMENTS_CONFIG = [
    {
      type: "pedigree_certificate_copy_pdf",
      label: "Kopie průkazu původu",
    },
    {
      type: "dna_profile",
      label: "DNA Profil",
    },
    {
      type: "heart_examination",
      label: "Vyšetření srdce",
    },
  ];

  const getDocumentsIndex = (type: string): number => {
    return documentsStructure.findIndex((doc) => doc.type === type);
  };

  return (
    <>
      <Text variant="h3" title="Povinné dokumenty" />
      <Text
        variant="span"
        title="Nahrajte požadované dokumenty ve formátu PDF"
        className={styles.Subheading}
      />

      <div className={styles.ColsThree}>
        {DOCUMENTS_CONFIG.map((docConfig, index) => {
          const docIndex = getDocumentsIndex(docConfig.type);

          return (
            <div key={docConfig.type} className={styles.InputWrapper}>
              <Text
                title={docConfig.label}
                variant="span"
                className={styles.Label}
              />
              {!currentDog?.documents?.[
                docConfig.type as keyof typeof currentDog.documents
              ] && (
                <>
                  <Input
                    onChange={(e) => {
                      const files = (e.target as HTMLInputElement).files;
                      prepareFileForUpload(
                        files ? files[0] : null,
                        docConfig.type
                      );
                    }}
                    type="file"
                    className={classNames(
                      errors.documents?.[docIndex]?.file && styles.ErrorInput
                    )}
                  />
                </>
              )}
              <div className={styles.FileUploadStatus}>
                {renderFileUploadStatus(docConfig.type)}
              </div>
              {errors.documents?.[docIndex]?.file && (
                <p className={styles.ErrorText}>
                  {typeof errors.documents[docIndex]?.file?.message ===
                    "string" && errors.documents[docIndex]?.file?.message}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
};
