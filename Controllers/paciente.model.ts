export interface Paciente {
  pacienteId: number;
  apellidos: string;
  nombres: string;
  dni: number;
  fechaDeNacimiento: Date;
  sexo: string; // char se convierte en string
  obraSocial: any; // Changed to 'any' as ObraSocial is not a module
  credencial: string;
  esUsuario: boolean;
}