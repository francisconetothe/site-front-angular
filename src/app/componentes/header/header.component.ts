import { Component, OnInit } from '@angular/core';
import { ConfiguracaoService } from '../../services/configuracao.service';
import { FormsModule } from '@angular/forms';
import { HeaderService } from '../../services/header.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule], // ou outros módulos necessários
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  logoUrl: string | null = null;

  constructor(private headerService: HeaderService){ }

  ngOnInit(): void {
     this.headerService.getLogo().subscribe({
      next: (data) => this.logoUrl = data.logo_url,
      error: (err) => console.error('Erro ao buscar logo:', err)
    });
  }


  
}
