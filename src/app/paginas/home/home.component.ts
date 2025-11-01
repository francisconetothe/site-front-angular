import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { BannerService } from '../../services/banner.service';
import { QuemSomosService } from '../../services/quem-somos/quem-somos.service';
import { Foto, FotosService } from '../../services/quem-somos/fotos.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HttpClientModule,
    CommonModule
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  bannerUrl: string | null = null;
  titulo: string = '';
  texto: string = '';
   fotos: Foto[] = [];

  constructor(
    private bannerService: BannerService,
    private quemSomosService: QuemSomosService,
    private fotosService: FotosService
  ) {}

  ngOnInit(): void {
    this.bannerService.getBanner().subscribe(response => {
      this.bannerUrl = response.imagem_url;
    });

    this.quemSomosService.getInfo().subscribe(data => {
      this.titulo = data.titulo;
      this.texto = data.texto;
    });

    this.fotosService.getFotos().subscribe(data => {
      this.fotos = data.slice(0, 6); // pega os 6 primeiros
    });


  }
}
