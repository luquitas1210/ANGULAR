import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';

import { TurnoCreate } from '../../models/turno.model';
import { Paciente } from '../../models/paciente.model';
import { Sucursal } from '../../models/sucursal.model';

import { TurnoService } from '../../services/turno';
import { PacienteService } from '../../services/paciente';
import { SucursalService } from '../../services/sucursal';

@Component({
  selector: 'app-turno-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],
  templateUrl: './turno-form.html',
  styleUrls: ['./turno-form.css']  
})
export class TurnoFormComponent implements OnInit {


  nuevoTurno: TurnoCreate = {
    pacienteId: 0,
    sucursalId: 0,
    horario: ''
  };

  pacientes: Paciente[] = [];
  sucursales: Sucursal[] = [];

  errorMensaje: string | null = null;
  errorCarga: string | null = null;

  constructor(
    private turnoService: TurnoService,
    private pacienteService: PacienteService,
    private sucursalService: SucursalService,
    private router: Router,
    private cd: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.cargarSelects();
  }

  async cargarSelects(): Promise<void> {
    this.errorCarga = null;
    try {
    
      const [pacientesData, sucursalesData] = await Promise.all([
        firstValueFrom(this.pacienteService.getPacientes()),
        firstValueFrom(this.sucursalService.getSucursales())
      ]);

      this.pacientes = pacientesData;
      this.sucursales = sucursalesData;

    } catch (error: any) {
      console.error('Error al cargar datos para el formulario:', error);
      this.errorCarga = `Error al cargar datos: ${error.message || 'Error desconocido'}`;
    } finally {
      this.cd.detectChanges();
    }
  }

  async guardarTurno(): Promise<void> {
    this.errorMensaje = null;

 
    if (this.nuevoTurno.pacienteId === 0 || this.nuevoTurno.sucursalId === 0 || this.nuevoTurno.horario === '') {
      this.errorMensaje = 'Por favor, complete todos los campos.';
      return;
    }

    try {
      const turnoCreado = await firstValueFrom(
        this.turnoService.crearTurno(this.nuevoTurno)
      );
      console.log('Turno creado:', turnoCreado);

      this.router.navigate(['/turnos']);

    } catch (error: any) {
      console.error('Error al crear turno:', error);
      this.errorMensaje = error.error || 'Error desconocido al guardar el turno.';
    } finally {
      this.cd.detectChanges();
    }
  }
}