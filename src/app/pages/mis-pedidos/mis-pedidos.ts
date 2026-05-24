import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Navbar } from '../components/navbar/navbar';
import { Footer } from '../components/footer/footer';

interface DetallePedido {
  id: number;
  producto: number;
  cantidad: number;
  precio_unitario: string;
}

interface Pedido {
  id: number;
  estado: string;
  total: string;
  direccion_entrega: string;
  created_at: string;
  negocio: number;
  detalles: DetallePedido[];
}

@Component({
  selector: 'app-mis-pedidos',
  standalone: true,
  imports: [CommonModule, RouterModule, Navbar, Footer],
  templateUrl: './mis-pedidos.html',
  styleUrl: './mis-pedidos.scss'
})
export class MisPedidos implements OnInit {
  private api = 'http://localhost:8000/api/auth';
  pedidos: Pedido[] = [];
  cargando = true;
  errorMsg = '';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<Pedido[]>(`${this.api}/pedidos/`).subscribe({
      next: (data) => {
        this.pedidos = data;
        this.cargando = false;
      },
      error: () => {
        this.errorMsg = 'No se pudieron cargar los pedidos.';
        this.cargando = false;
      }
    });
  }

  etiquetaEstado(estado: string): string {
    const mapa: Record<string, string> = {
      pendiente:  'Pendiente',
      confirmado: 'Confirmado',
      en_camino:  'En camino',
      entregado:  'Entregado',
      cancelado:  'Cancelado'
    };
    return mapa[estado] ?? estado;
  }

  claseEstado(estado: string): string {
    return `estado-${estado}`;
  }
}