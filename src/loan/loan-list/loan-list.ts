
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDialog } from '@angular/material/dialog';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';

import { Game } from '../../game/model/game';
import { Client } from '../../client/model/client';
import { GameService } from '../../game/game.service';
import { ClientService } from '../../client/client.service';
import { Loan } from '../model/loan';
import { LoanService } from '../loan.service';
import { LoanEdit } from '../loan-edit/loan-edit';
import { MatPaginatorModule } from '@angular/material/paginator';

@Component({
  selector: 'app-loan-list',
  standalone: true,
  imports: [
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatPaginatorModule,
  ],
  templateUrl: './Loan-list.html',
  styleUrl: './Loan-list.scss',
})
export class LoanList implements OnInit {

  dataSource = new MatTableDataSource<Loan>();

  displayedColumns: string[] = [
    'id',
    'game',
    'client',
    'startDate',
    'endDate',
    'action'
  ];

  games: Game[] = [];
  clients: Client[] = [];

  // Filtros
  filterTitle: Game | null = null;
  filterClient: Client | null = null;
  filterDate: Date | null = null;

  // PAGINACIÓN
  pageNumber = 0;
  pageSize = 5;
  totalElements = 0;

  constructor(
    private gameService: GameService,
    private clientService: ClientService,
    private loanService: LoanService,
    public dialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.gameService.getGames().subscribe(games => {
      this.games = games;
    });

    this.clientService.getClients().subscribe(clients => {
      this.clients = clients;
    });

    this.loadLoans();
  }

  // MÉTODO paginado + filtros
  loadLoans(): void {

    const search = {
      gameId: this.filterTitle?.id ?? null,
      clientId: this.filterClient?.id ?? null,
      date: this.filterDate,
      pageable: {
        pageNumber: this.pageNumber,
        pageSize: this.pageSize
      }
    };

    this.loanService.findPage(search).subscribe(page => {
      this.dataSource.data = page.content;
      this.totalElements = page.totalElements;
    });
  }

  onCleanFilter(): void {
    this.filterTitle = null;
    this.filterClient = null;
    this.filterDate = null;
    this.pageNumber = 0;
    this.loadLoans();
  }

  onSearch(): void {
    this.pageNumber = 0;
    this.loadLoans();
  }

  // MANEJO DE PAGINACIÓN (mat-paginator)
  loadPage(event: any): void {
    this.pageNumber = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadLoans();
  }

  createLoan(): void {
    const dialogRef = this.dialog.open(LoanEdit, {
      data: {}
    });

    dialogRef.afterClosed().subscribe(() => {
      this.loadLoans();
    });
  }

  editLoan(loan: Loan): void {
    const dialogRef = this.dialog.open(LoanEdit, {
      data: { loan }
    });

    dialogRef.afterClosed().subscribe(() => {
      this.loadLoans();
    });
  }

  deleteLoan(loan: Loan): void {
    this.loanService.deleteLoan(loan.id).subscribe(() => {
      this.loadLoans();
    });
  }
}
