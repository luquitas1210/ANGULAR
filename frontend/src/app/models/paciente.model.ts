import { ObraSocial } from "./obra-social.model";

// GET
export interface Paciente {
  pacienteId: number;
  apellidos: string;
  nombres: string;
  dni: number;
  fechaDeNacimiento: string;
  sexo: string;
  obraSocial: ObraSocial;
  credencial: string;
  esUsuario: boolean;
}

// POST
export interface PacienteCreate {
  apellidos: string;
  nombres: string;
  dni: number;
  fechaDeNacimiento: string;
  sexo: string;
  obraSocialId: number;
  credencial: string;
}