import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@shared/components/Button/Button";
import { Input } from "@shared/components/Input/Input";
import { Select } from "@shared/components/Select/Select";
import { Text } from "@shared/components/Text/Text";
import { Tooltip } from "@shared/components/Tooltip/Tooltip";
import { Dog } from "@shared/types/types";
import classNames from "classnames";
import { ArrowLeft, CircleCheckBig, CircleX, Loader } from "lucide-react";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";
import { usePostApplication, usePostMedia } from "../../hooks/useApplication";
import { useDocumentUpload } from "../../hooks/useDocumentUpload";
import { formSchema, gender, type } from "../../utils/schema";
import { documentsStructure } from "../../utils/utils";
import { BoxUser } from "../BoxUser/BoxUser";
import { CurrentObject } from "../List/List";
import styles from "./Form.module.scss";
import { FormDocuments } from "./FormDocuments";

interface FormProps {
  currentTerm: CurrentObject;
  handleClose: () => void;
  userId: number;
  setIsClosable?: Dispatch<SetStateAction<boolean>>;
}

type FormValues = z.infer<typeof formSchema>;

interface DogFormData extends Omit<Dog, "mother" | "fathers"> {
  registrationNumber?: string;
  owner?: string;
  breeder?: string;
  contactPhone?: string;
  contactEmail?: string;
  membershipNumber?: number;
  youngEvaluationCompleted?: boolean;
  mother?: string | { name: string };
  fathers?: Array<string | { name: string }>;
  documents?: {
    pedigree_certificate_copy_pdf?: { id: number };
    heart_examination?: { id: number };
    dna_profile?: { id: number };
  };
}

export const Form: React.FC<FormProps> = (props) => {
  const { currentTerm, handleClose, userId, setIsClosable } = props;

  const { youngEvaluation, bonitation, extraordinaryBonitation } = currentTerm;

  let selectOptions;

  if (extraordinaryBonitation) {
    // jen Mimoradna Bonitace
    selectOptions = type.filter(
      (item) => item.value === "extraordinary_bonitation",
    );
  } else if (!youngEvaluation && bonitation) {
    // jen Bonitace
    selectOptions = type.filter((item) => item.value === "bonitation");
  } else if (youngEvaluation && !bonitation) {
    // jen Svod mladých
    selectOptions = type.filter((item) => item.value === "young_evaluation");
  } else {
    //jinak vratit oboje
    selectOptions = type.filter(
      (item) =>
        item.value === "choose_addition" ||
        item.value === "bonitation" ||
        item.value === "young_evaluation",
    );
  }

  // bind
  useEffect(() => {
    if (currentTerm) {
      if (currentTerm.extraordinaryBonitation)
      {
        setValue("applicationType", "extraordinary_bonitation");
      }
      else if (currentTerm.bonitation && !currentTerm.youngEvaluation)
      {
        setValue("applicationType", "bonitation");
      }
      else if (!currentTerm.bonitation && currentTerm.youngEvaluation)
      {
        setValue("applicationType", "young_evaluation");
      }
    }
  }, [currentTerm]);

  // States
  const [currentDog, setCurrentDog] = useState<DogFormData | null>(null);
  const [apiErrorMessage, setApiErrorMessage] = useState<string | null>(null);
  const {
    fileUploadStates,
    fileErrorMessages,
    updateDocumentState,
    resetAllStates,
    initializeFromDocuments,
    validateFile,
  } = useDocumentUpload();

  const {
    handleSubmit,
    register,
    setValue,
    watch,
    getValues,
    clearErrors,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    mode: "onBlur",
    shouldUnregister: false,
    defaultValues: {
      termId: currentTerm?.id,
      phone: "",
      email: "",
      userId: userId ? userId : 0,
      membershipNumber: undefined,
      applicationType: undefined,
      dog: {
        youngEvaluationCompleted: currentDog?.youngEvaluationCompleted || false,
        id: currentDog?.id || null,
        number: "",
        name: "",
        sex: undefined,
        birthDate: new Date().toISOString().split("T")[0],
        father: "",
        mother: "",
        breeder: "",
        owner: "",
      },
      documents: documentsStructure,
    },
  });

  // API
  const {
    mutate: formMutate,
    isPending: formIsPending,
    isSuccess: formIsSuccess,
    isError: formIsError,
  } = usePostApplication();

  const { mutate: mediaMutate } = usePostMedia();

  // Watchers
  const applicationType = watch("applicationType");
  const dogSex = watch("dog.sex");

  useEffect(() => {
    if (currentDog) {
      setValue("dog.id", currentDog?.id || null);
      setValue("dog.number", currentDog?.registrationNumber || "");
      setValue("dog.name", currentDog?.name || "");
      setValue(
        "dog.sex",
        (currentDog?.gender as "dog" | "female_dog") || undefined,
      );
      const motherValue = currentDog?.mother;
      setValue(
        "dog.mother",
        typeof motherValue === "string"
          ? motherValue
          : (motherValue as any)?.name || "",
      );
      setValue("dog.birthDate", currentDog?.birthDate || "");

      setValue("dog.owner", currentDog?.owner || "");
      setValue("dog.breeder", currentDog?.breeder || "");
      setValue("phone", currentDog?.contactPhone || "");
      setValue("email", currentDog?.contactEmail || "");

      if (currentDog?.fathers && currentDog.fathers.length > 0) {
        const fatherValue = currentDog?.fathers?.[0];
        setValue(
          "dog.father",
          typeof fatherValue === "string"
            ? fatherValue
            : (fatherValue as any)?.name || "",
        );
      }

      if (currentDog?.membershipNumber) {
        setValue("membershipNumber", currentDog.membershipNumber);
      } else {
        setValue("membershipNumber", undefined);
      }

      if (currentDog?.youngEvaluationCompleted !== undefined) {
        setValue(
          "dog.youngEvaluationCompleted",
          currentDog.youngEvaluationCompleted,
        );
      }

      // Set documents from response
      if (currentDog?.documents) {
        const documentsFromResponse = documentsStructure.map((docStructure) => {
          const responseDoc =
            currentDog.documents?.[
              docStructure.type as keyof typeof currentDog.documents
            ];
          if (responseDoc && responseDoc.id) {
            return {
              type: docStructure.type,
              id: responseDoc.id,
              file: undefined,
            };
          }
          return docStructure;
        });

        setValue("documents", documentsFromResponse as any);
        initializeFromDocuments(currentDog.documents);
      }
    }
  }, [currentDog, setValue, initializeFromDocuments]);

  useEffect(() => {
    if (formIsSuccess && !apiErrorMessage) {
      resetAllStates();
    }
  }, [formIsSuccess, apiErrorMessage]);

  useEffect(() => {
    if (!setIsClosable) return;
    const subscription = watch(() => {
      setIsClosable(false);
    });

    return () => subscription.unsubscribe();
  }, [watch, setIsClosable]);

  const onSubmit = async (dataForm: FormValues) => {
    try {
      // 1. At first POST all prepared documents
      const uploadedFiles = await uploadFilesToServer();

      // 2. Update files array from form values (set from response)
      const currentDocuments = getValues("documents");
      const documentsArray = Array.isArray(currentDocuments)
        ? currentDocuments
        : documentsStructure;

      const updatedDocuments = documentsArray
        .map((doc) => {
          // If file was updated, use new ID
          if (uploadedFiles[doc.type]) {
            return {
              type: doc.type,
              id: uploadedFiles[doc.type].id,
              file: undefined, // Delete file after succes upload
            };
          }
          // If doc already has ID
          if (doc.id && doc.id !== null) {
            return {
              type: doc.type,
              id: doc.id,
              file: undefined,
            };
          }
          return doc;
        })
        .filter((doc) => doc.id !== null && doc.id !== undefined);

      // 3. Form data with documents - IDs form response
      const finalDataForm = {
        ...dataForm,
        documents: updatedDocuments,
      };

      const { termId, membershipNumber, ...restData } = finalDataForm;

      // Build apiData with conditional fields
      const apiData: any = {
        id: termId?.toString() || "",
        ...restData,
      };

      // Add membershipNumber only if it exists
      if (membershipNumber) {
        apiData.membershipNumber = membershipNumber;
      }

      // 4. Sent form
      formMutate(apiData, {
        onSuccess: (response: { success?: boolean; data?: string }) => {
          if (response && response.success === false) {
            setApiErrorMessage(
              response.data || "Nastala chyba při odesílání přihlášky",
            );
          } else {
            setApiErrorMessage(null);
          }
        },
        onError: (error: any) => {
          console.error("Chyba při odesílání formuláře:", error);

          const errorMessage =
            error?.response?.data?.message ||
            error?.response?.data?.data ||
            error?.message ||
            "Nastala chyba při komunikaci se serverem";

          setApiErrorMessage(errorMessage);
        },
      });
    } catch (error) {
      console.error("Chyba při odesílání formuláře:", error);
      setApiErrorMessage("Nastala chyba při přípravě formuláře");
    }
  };

  const uploadFilesToServer = async (): Promise<{
    [key: string]: { id: number; type: string };
  }> => {
    const currentDocuments = getValues("documents");
    const documentsArray = Array.isArray(currentDocuments)
      ? currentDocuments
      : documentsStructure;
    const uploadedFiles: { [key: string]: { id: number; type: string } } = {};

    const documentsWithFiles = documentsArray.filter(
      (doc) => doc.file && !doc.id,
    );

    for (const doc of documentsWithFiles) {
      try {
        updateDocumentState(doc.type, "uploading");

        const dataMedia = new FormData();
        dataMedia.append("file", doc.file);

        const response = await new Promise((resolve, reject) => {
          mediaMutate(dataMedia, {
            onSuccess: (response: { data?: { attachmentId?: number } }) => {
              resolve(response);
            },
            onError: (error: Error) => {
              reject(error);
            },
          });
        });

        if (
          response &&
          (response as { data?: { attachmentId?: number } })?.data?.attachmentId
        ) {
          uploadedFiles[doc.type] = {
            id: (response as { data: { attachmentId: number } }).data
              .attachmentId,
            type: doc.type,
          };

          updateDocumentState(doc.type, "success");
        }
      } catch (error) {
        console.error(`Upload error for ${doc.type}:`, error);
        updateDocumentState(doc.type, "error", "Chyba při nahrávání souboru");
        throw error;
      }
    }

    return uploadedFiles;
  };

  // Select handlers
  const handleApplicationTypeChange = (
    e: React.ChangeEvent<HTMLSelectElement>,
  ) => {
    const value = e.target.value;
    if (
      value &&
      (value === "bonitation" ||
        value === "young_evaluation" ||
        value === "extraordinary_bonitation")
    ) {
      setValue("applicationType", value);
    }
  };

  const handleDogSexChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    if (value && (value === "dog" || value === "female_dog")) {
      setValue("dog.sex", value);
    }
  };

  const handleDogResult = (result: Dog) => {
    setCurrentDog(result as DogFormData);
  };

  // Body
  return (
    <>
      {formIsPending || (formIsSuccess && !apiErrorMessage) ? (
        <div className={styles.LoadingStateWrapper}>
          {formIsSuccess && !apiErrorMessage && (
            <>
              <CircleCheckBig color="#059669" size={42} />
              <Text variant="h2" title="Přihláška úspěšně odeslána" />
            </>
          )}
          {formIsPending && (
            <>
              <div className={styles.Loader}>
                <Loader color="#d97706" size={42} />
              </div>
              <Text variant="h2" title="Odesílám..." />
            </>
          )}
          {!formIsPending && formIsSuccess && !apiErrorMessage && (
            <Button
              className={styles.StateButton}
              variant="secondary"
              title="Zpět"
              icon={<ArrowLeft />}
              iconPositon="before"
              onClick={() => {
                setApiErrorMessage(null);
                handleClose();
              }}
            />
          )}
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className={styles.Form}>
          {/* Error message */}
          {apiErrorMessage && (
            <div className={styles.ErrorBox}>
              <CircleX color="#dc2626" size={24} />
              <Text variant="h4" title={apiErrorMessage} />
            </div>
          )}

          {/* Body form */}
          <div className={styles.Box}>
            <Text variant="h3" title="Typ přihlášky" />
            <div className={styles.InputWrapper}>
              <Text
                variant="span"
                title="Vyberte typ vyhodnocení"
                className={styles.Subheading}
              />
            </div>

            <Select
              options={selectOptions}
              value={applicationType || ""}
              onChange={handleApplicationTypeChange}
              className={styles.Select}
              borderRadius="Around"
            />
            {errors.applicationType && (
              <p className={styles.ErrorText}>
                {errors.applicationType.message}
              </p>
            )}
          </div>

          {userId && <BoxUser itemObject={handleDogResult} userId={userId} />}

          <div className={styles.Box}>
            <Text variant="h3" title="Základní údaje" />
            <Text
              variant="span"
              title="Zadejte základní informace o vašem psovi"
              className={styles.Subheading}
            />
            <div className={styles.Cols}>
              <div className={styles.InputWrapper}>
                <Tooltip
                  title="Údaj nelze změnit"
                  style="info"
                  disabled={userId ? false : true}
                >
                  <Input
                    {...register("dog.number")}
                    border="None"
                    label="Zápisové číslo včetně CMKU/IW/"
                    labelWeight="800"
                    labelSize="sm"
                    {...(userId && { disabled: true })}
                  />
                </Tooltip>
                {errors.dog?.number && (
                  <p className={styles.ErrorText}>
                    {errors.dog.number.message}
                  </p>
                )}
              </div>

              <div className={styles.InputWrapper}>
                <Tooltip
                  title="Údaj nelze změnit"
                  style="info"
                  disabled={userId ? false : true}
                >
                  <Input
                    {...register("dog.name")}
                    placeholder=""
                    border="None"
                    label="Jméno"
                    labelSize="sm"
                    labelWeight="800"
                    {...(userId && { disabled: true })}
                  />
                </Tooltip>
                {errors.dog?.name && (
                  <p className={styles.ErrorText}>{errors.dog.name.message}</p>
                )}
              </div>
            </div>

            <div className={styles.Cols}>
              <div className={styles.InputWrapper}>
                <Tooltip
                  title="Údaj nelze změnit"
                  style="info"
                  disabled={userId ? false : true}
                >
                  <Select
                    options={gender}
                    value={dogSex || ""}
                    onChange={handleDogSexChange}
                    className={styles.Select}
                    borderRadius="Around"
                    col={true}
                    label="Pohlaví"
                    labelWeight="800"
                    {...(userId && { disabled: true })}
                  />
                </Tooltip>
                {errors.dog?.sex && (
                  <p className={styles.ErrorText}>{errors.dog?.sex.message}</p>
                )}
              </div>

              <div className={styles.InputWrapper}>
                <Tooltip
                  title="Údaj nelze změnit"
                  style="info"
                  disabled={userId ? false : true}
                >
                  <Input
                    {...register("dog.birthDate")}
                    type="date"
                    border="None"
                    className={styles.Date}
                    label="Datum narození"
                    labelSize="sm"
                    labelWeight="800"
                    {...(userId && { disabled: true })}
                  />
                </Tooltip>
                {errors.dog?.birthDate && (
                  <p className={styles.ErrorText}>
                    {errors.dog.birthDate.message}
                  </p>
                )}
              </div>

              {applicationType === "bonitation" && (
                <div className={styles.InputWrapper}>
                  <Tooltip
                    title="Údaj nelze změnit"
                    style="info"
                    disabled={userId ? false : true}
                  >
                    <Input
                      {...register("dog.youngEvaluationCompleted")}
                      type="checkbox"
                      border="None"
                      className={styles.Date}
                      label="Absolvovaný svod mladých"
                      labelSize="sm"
                      labelWeight="800"
                      direction="Row"
                      onChange={(e) => {
                        setValue(
                          "dog.youngEvaluationCompleted",
                          e.target.checked,
                          { shouldValidate: true },
                        );
                      }}
                      disabled={userId ? true : false}
                    />
                  </Tooltip>
                  {errors.dog?.youngEvaluationCompleted && (
                    <p className={styles.ErrorText}>
                      {errors.dog.youngEvaluationCompleted.message}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className={styles.Box}>
            <Text variant="h3" title="Rodokmen" />
            <Text
              variant="span"
              title="Informace o rodičích"
              className={styles.Subheading}
            />

            <div className={styles.Cols}>
              <div className={styles.InputWrapper}>
                <Tooltip
                  title="Údaj nelze změnit"
                  style="info"
                  disabled={userId ? false : true}
                >
                  <Input
                    {...register("dog.mother")}
                    placeholder=""
                    border="None"
                    label="Matka"
                    labelSize="sm"
                    labelWeight="800"
                    {...(userId && { disabled: true })}
                  />
                </Tooltip>
                {errors.dog?.mother && (
                  <p className={styles.ErrorText}>
                    {errors.dog.mother.message}
                  </p>
                )}
              </div>

              <div className={styles.InputWrapper}>
                <Tooltip
                  title="Údaj nelze změnit"
                  style="info"
                  disabled={userId ? false : true}
                >
                  <Input
                    {...register("dog.father")}
                    placeholder=""
                    border="None"
                    label="Otec"
                    labelSize="sm"
                    labelWeight="800"
                    className={classNames(
                      errors.dog?.father && styles.ErrorInput,
                    )}
                    {...(userId && { disabled: true })}
                  />
                </Tooltip>
                {errors.dog?.father && (
                  <p className={styles.ErrorText}>
                    {errors.dog.father.message}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className={styles.Box}>
            <Text variant="h3" title="Majitel" />
            <div className={styles.InputWrapper}>
              <Text
                variant="span"
                title="Informace o majiteli"
                className={styles.Subheading}
              />
            </div>

            <div className={styles.ColsOne}>
              <div className={styles.InputWrapper}>
                <Tooltip
                  title="Údaj nelze změnit"
                  style="info"
                  disabled={userId ? false : true}
                >
                  <Input
                    {...register("dog.owner")}
                    placeholder=""
                    border="None"
                    label="Majitel včetně adresy"
                    labelSize="sm"
                    labelWeight="800"
                    disabled={userId ? true : false}
                  />
                </Tooltip>
                {errors.dog?.owner && (
                  <p className={styles.ErrorText}>{errors.dog.owner.message}</p>
                )}
              </div>

              <div className={styles.InputWrapper}>
                <Tooltip
                  title="Údaj nelze změnit"
                  style="info"
                  disabled={userId ? false : true}
                >
                  <Input
                    {...register("dog.breeder")}
                    placeholder=""
                    border="None"
                    label="Chovatel"
                    labelSize="sm"
                    labelWeight="800"
                    disabled={userId ? true : false}
                  />
                </Tooltip>
                {errors.dog?.breeder && (
                  <p className={styles.ErrorText}>
                    {errors.dog.breeder.message}
                  </p>
                )}
              </div>

              {userId && (
                <div className={styles.InputWrapper}>
                  <Tooltip
                    title="Údaj nelze změnit"
                    style="info"
                    disabled={userId ? false : true}
                  >
                    <Input
                      {...register("membershipNumber")}
                      placeholder=""
                      border="None"
                      label="Členské číslo"
                      labelSize="sm"
                      labelWeight="800"
                      disabled={userId ? true : false}
                    />
                  </Tooltip>
                  {errors.dog?.owner && (
                    <p className={styles.ErrorText}>
                      {errors.dog.owner.message}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className={styles.Box}>
            <Text variant="h3" title="Kontaktní údaje" />
            <div className={styles.InputWrapper}>
              <Text
                variant="span"
                title="Zadejte své kontakní údaje"
                className={styles.Subheading}
              />
            </div>

            <div className={styles.Cols}>
              <div className={styles.InputWrapper}>
                <Tooltip
                  title="Údaj nelze změnit"
                  style="info"
                  disabled={userId && currentDog?.contactEmail ? false : true}
                >
                  <Input
                    {...register("email")}
                    placeholder=""
                    border="None"
                    label="Email"
                    labelSize="sm"
                    labelWeight="800"
                    disabled={userId && currentDog?.contactEmail ? true : false}
                  />
                </Tooltip>

                {errors.email && (
                  <p className={styles.ErrorText}>{errors.email.message}</p>
                )}
              </div>

              <div className={styles.InputWrapper}>
                <Tooltip
                  title="Údaj nelze změnit"
                  style="info"
                  disabled={userId && currentDog?.contactPhone ? false : true}
                >
                  <Input
                    {...register("phone")}
                    placeholder=""
                    border="None"
                    label="Telefon"
                    labelSize="sm"
                    labelWeight="800"
                    disabled={userId && currentDog?.contactPhone ? true : false}
                  />
                </Tooltip>
                {errors.phone && (
                  <p className={styles.ErrorText}>{errors.phone.message}</p>
                )}
              </div>
            </div>
          </div>

          <div className={styles.Box}>
            <FormDocuments
              currentDog={currentDog}
              errors={errors}
              fileUploadStates={fileUploadStates}
              fileErrorMessages={fileErrorMessages}
              updateDocumentState={updateDocumentState as any}
              setValue={setValue as any}
              getValues={getValues}
              clearErrors={clearErrors as any}
              validateFile={validateFile}
            />
          </div>

          {!userId && (
            <Text
              variant="h4"
              allowHTML={true}
              title={`Odesláním formuláře souhlasíte <a href="/wp-content/plugins/wp-wdk-framework/client/static/Souhlas_se_zpracovanim_osobnich_udaju.pdf" target="_blank" rel="noopener noreferrer" style="color: #000; text-decoration: underline;">se zpracováním osobních údajů</a>.`}
            />
          )}

          <div className={styles.ButtonGroup}>
            <Button variant="primary" title="Odeslat" type="submit" />
          </div>
        </form>
      )}
    </>
  );
};
