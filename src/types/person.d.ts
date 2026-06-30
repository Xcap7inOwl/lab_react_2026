export interface Person {
  id: number;
  nombres: string;
  apellidos: string;
  dni: string;
  sexo: string;
  email: string;
}

export interface FormPersonErrors {
  id?: number;
  nombres?: string;
  apellidos?: string;
  dni?: string;
  sexo?: string;
  email?: string;
  [key: string]: string | number | undefined;
}

export interface UsePersonFormReturn {
  //estados
  errores: { [key in keyof Person]?: string };
  enviado: boolean;
  //funciones
  setEnviado: (valor: boolean) => void;
  handleChange: (campo: keyof Person, valor: string | number) => void;
  handleSubmit: (event: SubmitEvent) => void;
  handleReset: () => void;
}
