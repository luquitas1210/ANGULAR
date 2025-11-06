export interface Turno {
  turnoId: number;
  sucursalId: number;
  pacienteId: number;
  horario: string;
}

export interface TurnoCreate {
  sucursalId: number;
  pacienteId: number;
  horario: string;
}