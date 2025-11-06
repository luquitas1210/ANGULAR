//import { Component, OnInit } from '@angular/core';
//import { PacienteService } from '../../services/paciente';
//import { Paciente } from '../../models/paciente.model';
//import { firstValueFrom } from 'rxjs';
//import { CommonModule } from '@angular/common';
//import { RouterLink } from '@angular/router';
//
//@Component({
//  selector: 'app-lista-pacientes',
//  standalone: true,
//  imports: [CommonModule, RouterLink],
//  templateUrl: './lista-pacientes.html',
//  styleUrls: ['./lista-pacientes.css']
//})
//export class ListaPacientesComponent implements OnInit {
//
//  pacientes: Paciente[] = [];
//  errorMensaje: string | null = null;
//
//  constructor(private pacienteService: PacienteService) { 
//    console.log('Constructor de ListaPacientesComponent ejecutado');
//  }
//
//  ngOnInit(): void {
//    console.log('ngOnInit de ListaPacientesComponent ejecutado');
//    this.cargarPacientes();
//  }
//
//  async cargarPacientes(): Promise<void> {
//    console.log('Iniciando cargarPacientes()...');
//    this.errorMensaje = null;
//    try {
//      const data = await firstValueFrom(this.pacienteService.getPacientes());
//      this.pacientes = data;
//    } catch (error) {
//      this.errorMensaje = 'Error al cargar los pacientes. Intente más tarde.';
//    }
//  }
//
//  async eliminar(id: number): Promise<void> {
//    if (!confirm('¿Está seguro de que desea eliminar este paciente?')) {
//      return;
//    }
//    try {
//      await firstValueFrom(this.pacienteService.eliminarPaciente(id));
//      await this.cargarPacientes();
//      console.log('Pacientes cargados exitosamente:', this.pacientes);
//    } catch (error: any) {
//      if (error.status === 400 && error.error) {
//        alert(error.error);
//      } else {
//        alert('Error al eliminar el paciente.');
//      }
//    }
//  }
//
//  modificar(id: number): void {
//    console.log('Modificar paciente con ID:', id);
//  }
//}

import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { PacienteService } from '../../services/paciente'; 
import { Paciente } from '../../models/paciente.model';
import { firstValueFrom } from 'rxjs';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-lista-pacientes',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './lista-pacientes.html', 
  styleUrls: ['./lista-pacientes.css']
})
export class ListaPacientesComponent implements OnInit {

  pacientes: Paciente[] = [];
  errorMensaje: string | null = null;

  constructor(private pacienteService: PacienteService, private cd: ChangeDetectorRef) { 
    console.log('Constructor de ListaPacientesComponent ejecutado');
  }

  ngOnInit(): void {
    console.log('ngOnInit de ListaPacientesComponent ejecutado');
    this.cargarPacientes();
  }

  async cargarPacientes(): Promise<void> {
    console.log('Iniciando cargarPacientes()...');
    this.errorMensaje = null;
    
    try {
      console.log('DENTRO DEL TRY: Llamando al servicio...');

      const data = await firstValueFrom(this.pacienteService.getPacientes());
      this.pacientes = data;
      console.log('Pacientes cargados exitosamente:', this.pacientes);
      this.cd.detectChanges();

    } catch (error: any) {
  
      console.log('¡ERROR CAPTURADO!:', error);
      this.errorMensaje = `Error al cargar: ${error.message || 'Error desconocido'}`; 
      this.cd.detectChanges();
    }
  }


  async eliminar(id: number): Promise<void> {
    if (!confirm('¿Está seguro de que desea eliminar este paciente?')) {
      return;
    }
    try {
      await firstValueFrom(this.pacienteService.eliminarPaciente(id));
      await this.cargarPacientes();
      console.log('Paciente eliminado');
    } catch (error: any) {
      if (error.status === 400 && error.error) {
        alert(error.error);
      } else {
        alert('Error al eliminar el paciente.');
      }
    }
  }

  modificar(id: number): void {
    console.log('Modificar paciente con ID:', id);
  }
}