import type { FormPersonErrors, Person } from "../types/person";

export const validatePersonForm = (formData: Person): FormPersonErrors => {
  const nuevosErrores: FormPersonErrors = {};

  if (!formData.nombres.trim()) {
    nuevosErrores.nombres = "El campo nombres es obligatorio.";
  } else if (formData.nombres.length < 3) {
    nuevosErrores.nombres =
      "El campo nombres debe tener al menos 3 caracteres.";
  }

  if (!formData.nombres.trim()) {
    nuevosErrores.nombres = "El campo nombres es obligatorio.";
  } else if (formData.nombres.length < 2) {
    nuevosErrores.nombres =
      "El campo nombres debe tener al menos 2 caracteres.";
  }
  return nuevosErrores;
};
