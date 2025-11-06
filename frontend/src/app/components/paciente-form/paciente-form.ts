import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { PacienteService } from '../../services/paciente';
import { PacienteCreate } from '../../models/paciente.model';
import { firstValueFrom } from 'rxjs';
import { ObraSocialService } from '../../services/obra-social';
import { ObraSocial } from '../../models/obra-social.model';

@Component({
  selector: 'app-paciente-form',
  standalone: true,
  imports: [ CommonModule, FormsModule, RouterLink ],
  templateUrl: './paciente-form.html',
  styleUrls: ['./paciente-form.css']
})
export class PacienteFormComponent implements OnInit {

  nuevoPaciente: PacienteCreate = {
    apellidos: '',
    nombres: '',
    dni: 0,
    fechaDeNacimiento: '',
    sexo: 'M', 
    obraSocialId: 0,
    credencial: ''
  };

  obrasSociales: ObraSocial[] = [];
  errorMensaje: string | null = null;
  errorCarga: string | null = null;

  constructor(
    private pacienteService: PacienteService,
    private obraSocialService: ObraSocialService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.cargarObrasSociales();
  }

  async cargarObrasSociales(): Promise<void> {
    this.errorCarga = null;
    try {
      this.obrasSociales = await firstValueFrom(
        this.obraSocialService.getObrasSociales()
      );
    } catch (error) {
      this.errorCarga = 'No se pudieron cargar las obras sociales.';
    }
  }

  async guardarPaciente(): Promise<void> {
    this.errorMensaje = null;
    if (this.nuevoPaciente.obraSocialId === 0) {
      this.errorMensaje = 'Por favor, seleccione una Obra Social.';
      return;
    }
    try {
      await firstValueFrom(this.pacienteService.crearPaciente(this.nuevoPaciente));
      this.router.navigate(['/pacientes']);
    } catch (error: any) {
      this.errorMensaje = error.error || 'Error desconocido al guardar.';
    }
  }
}