import { Routes } from '@angular/router';
import { ListaPacientesComponent } from './components/lista-pacientes/lista-pacientes';
import { PacienteFormComponent } from './components/paciente-form/paciente-form';
import { ListaTurnosComponent } from './components/lista-turnos/lista-turnos';
import { TurnoFormComponent } from './components/turno-form/turno-form';

export const routes: Routes = [
  { path: 'pacientes', component: ListaPacientesComponent },
  { path: 'pacientes/nuevo', component: PacienteFormComponent },
  { path: 'turnos', component: ListaTurnosComponent },
  { path: 'turnos/nuevo', component: TurnoFormComponent },
  { path: '', redirectTo: '/pacientes', pathMatch: 'full' },
  { path: '**', redirectTo: '/pacientes' }
];