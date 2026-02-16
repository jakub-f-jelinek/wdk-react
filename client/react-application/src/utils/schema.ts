import z from "zod";

export const ACCEPTED_TYPES = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/msword",
];

const MAX_FILE_SIZE = 2 * 1024 * 1024;

const DocumentType = z.enum([
  "pedigree_certificate_copy_pdf",
  "dna_profile",
  "heart_examination",
]);

const documentsItem = z.object({
  type: DocumentType,
  id: z.number().nullable().optional(),
  file: z
    .any()
    .optional()
    .refine((file) => {
      if (!file) return true;
      return file instanceof File && ACCEPTED_TYPES.includes(file.type);
    }, "Povolené jsou pouze PDF, DOC nebo DOCX")
    .refine((file) => {
      if (!file) return true;
      return file instanceof File && file.size <= MAX_FILE_SIZE;
    }, "Soubor nesmí být větší než 2MB"),
});

export const formSchema = z
  .object({
    applicationType: z.enum(["bonitation", "young_evaluation", "extraordinary_bonitation"], {
      message: "Vyberte typ přihlášky",
    }),
    termId: z.number().optional(),
    userId: z.number().optional(),
    phone: z.string().min(1, "Telefon je povinný"),
    email: z
      .string()
      .email("Neplatná emailová adresa")
      .min(1, "Email je povinný"),
    membershipNumber: z.number().optional(),
    dog: z.object({
      youngEvaluationCompleted: z.boolean().optional(),
      id: z.number().nullable().optional(),
      number: z.string().min(1, "Zápisové číslo je povinné"),
      name: z.string().min(1, "Jméno je povinné"),
      sex: z.enum(["dog", "female_dog"], { message: "Pohlaví je povinné" }),
      birthDate: z.string().min(1, "Datum narození je povinné"),
      father: z.string().min(1, "Otec je povinný"),
      mother: z.string().min(1, "Matka je povinná"),
      breeder: z.string().min(1, "Chovatel je povinný"),
      owner: z.string("Majitel je povinný").optional(),
    }),
    documents: z.array(documentsItem),
  })
  .superRefine((data, ctx) => {
    const requiredTypesForBonitation = [
      "pedigree_certificate_copy_pdf",
      "dna_profile",
      "heart_examination",
    ];
    const requiredTypesForYoung = ["pedigree_certificate_copy_pdf"];

    const requiredTypes =
      data.applicationType === "bonitation"
        ? requiredTypesForBonitation
        : requiredTypesForYoung;

    if (!data.documents || data.documents.length === 0) return;

    data.documents.forEach((doc, index) => {
      const isRequired = requiredTypes.includes(doc.type);

      if (isRequired) {
        const hasContent = !!doc.id || doc.file instanceof File;

        if (!hasContent) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Tento dokument je povinný",
            path: ["documents", index, "file"],
          });
        }
      }
    });
  });

export const type = [
  { label: "Vyberte", value: undefined },
  { label: "Vyberte", value: "choose_addition" },
  { label: "Bonitace", value: "bonitation" },
  { label: "Svod mladých", value: "young_evaluation" },
  { label: "Mimořádná bonitace", value: "extraordinary_bonitation" },
];

export const gender = [
  { label: "Vyberte", value: undefined },
  { label: "Pes", value: "dog" },
  { label: "Fena", value: "female_dog" },
];
