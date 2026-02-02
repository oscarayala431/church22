import { z } from "zod";

export const SchemaMassForm = z.object({
  name: z.string().min(1, "El nombre es requerido."),
  intention: z.string().min(1, "Debe colocar la intencion."),
  tipointencion: z.string().min(1, "Debe seleccionar una opcion."),
  message: z.string().or(z.literal("", "Mensaje no valido.")),
});

export type FormInputsSchemaMass = z.infer<typeof SchemaMassForm>;

export const defaultValues: FormInputsSchemaMass = {
  name: "",
  intention: "",
  tipointencion: "",
  message: "",
};
