import { useState } from "react";
import type { Person } from "../types/person";

const initialFormData: Person = {
  id: 0,
  nombres: "",
  apellidos: "",
  dni: "",
  sexo: "",
  email: "",
};

export const usePersonForm = (): {} => {
  //1. estado principal del formulario
  const [formData, setFormData] = useState<Person>(initialFormData);
  //2. Estado para manejar envio y validación
  const [enviado, setEnviado] = useState(false);
  const [errores, setErrores] = useState<{ [key in keyof Person]?: string }>(
    {},
  );
  //3. Función para manejar cambios en los campos del formulario
  const handleChange = (campo: keyof Person, valor: string | number) => {
    setFormData((prevState) => ({
      ...prevState,
      [campo]: valor,
    }));
    //Limpiar errores del campo cuando el usuario empieza a escribir
    if (errores[campo]) {
      setErrores((prevErrores) => ({ ...prevErrores, [campo]: "" }));
    }
  };

  //4. Función para validar el formulario
  const validarFormulario = (): boolean => {
    const nuevosErrores: { [key: string]: string } = {};

    if (!formData.nombres.trim()) {
      nuevosErrores.nombres = "El campo nombres es obligatorio.";
    } else if (formData.nombres.length < 3) {
      nuevosErrores.nombres =
        "El campo nombres debe tener al menos 3 caracteres.";
    }
    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };
  // 5. Handle para el envío del formulario
  const handleSubmit = (event: SubmitEvent) => {
    event.preventDefault();
    setEnviado(true);
    if (validarFormulario()) {
      // Simular envío exitoso
      console.log("Formulario enviado con éxito:", formData);
      setEnviado(true);
      // Resetear el formulario después del envío
      setTimeout(() => {
        setFormData(initialFormData);
        setEnviado(false);
      }, 3000);
    } else {
      console.log("Errores en el formulario:", errores);
    }
  };

  // 6. Handle para el reset del formulario
  const handleReset = () => {
    setFormData(initialFormData);
    setEnviado(false);
    setErrores({});
  };

  return {
    errores,
    enviado,

    setEnviado,
    handleChange,
    handleSubmit,
    handleReset,
  };
};
