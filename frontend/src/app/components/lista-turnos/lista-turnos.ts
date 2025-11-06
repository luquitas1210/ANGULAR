import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Turno } from '../../models/turno.model';
import { TurnoService } from '../../services/turno';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-lista-turnos',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './lista-turnos.html', 
  styleUrls: ['./lista-turnos.css']  
})
export class ListaTurnosComponent implements OnInit {

  turnos: Turno[] = [];
  errorMensaje: string | null = null;

  constructor(
    private turnoService: TurnoService,
    private cd: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.cargarTurnos();
  }

  async cargarTurnos(): Promise<void> {
    this.errorMensaje = null;
    try {
      const data = await firstValueFrom(this.turnoService.getTurnos());
      this.turnos = data;
      console.log('Turnos cargados:', this.turnos);
    } catch (error: any) {
      console.error('Error al cargar turnos:', error);
      this.errorMensaje = `Error al cargar turnos: ${error.message || 'Error desconocido'}`;
    } finally {
      this.cd.detectChanges(); 
    }
  }

  async eliminar(id: number): Promise<void> {
    if (!confirm('¿Está seguro de que desea cancelar este turno?')) {
      return;
    }
    try {
      await firstValueFrom(this.turnoService.eliminarTurno(id));
      await this.cargarTurnos(); 
    } catch (error: any) {
      console.error('Error al eliminar turno:', error);
      alert(error.error || 'Error al eliminar el turno.');
    }
  }
}