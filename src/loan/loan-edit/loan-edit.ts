import { Component, Inject, OnInit } from '@angular/core';
import { Loan } from '../model/loan';
import { MatFormFieldModule } from "@angular/material/form-field";
import { Game } from '../../game/model/game';
import { Client } from '../../client/model/client';
import { LoanService } from '../loan.service';
import { GameService } from '../../game/game.service';
import { ClientService } from '../../client/client.service';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatInputModule } from '@angular/material/input';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { CommonModule } from '@angular/common';
import { MatNativeDateModule } from '@angular/material/core';
import { provideNativeDateAdapter } from '@angular/material/core';

@Component({
  selector: 'app-loan-edit',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSelectModule, MatDatepickerModule, MatDialogModule, MatNativeDateModule],
  providers: [provideNativeDateAdapter()],
  templateUrl: './loan-edit.html',
  styleUrl: './loan-edit.scss',
})
export class LoanEdit implements OnInit {

  loan: Loan;
  games: Game[];
  clients: Client[];

  constructor(
    public dialogRef: MatDialogRef<LoanEdit>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private loanService: LoanService,
    private gameService: GameService,
    private clientService: ClientService
  ) { }

  ngOnInit(): void {
    this.loan = this.data.loan ? Object.assign({}, this.data.loan) : new Loan();

    if (!this.loan.client) {
      this.loan.client = new Client();
    }

    this.gameService.getGames().subscribe((games) => {
      this.games = games;

      if (this.loan.game != null) {
        const gameFilter: Game[] = games.filter(
          (game) => game.id == this.data.loan.game.id
        );
        if (gameFilter != null) {
          this.loan.game = gameFilter[0];
        }
      }
    });

    this.clientService.getClients().subscribe((clients) => {
      this.clients = clients;

      if (this.loan.client != null) {
        const clientFilter: Client[] = clients.filter(
          (client) => client.id == this.data.loan.client.id
        );
        if (clientFilter != null) {
          this.loan.client = clientFilter[0];
        }
      }
    });
  }


  onSave(): void {
    this.loanService.saveLoan(this.loan).subscribe({
      next: () => {
        this.dialogRef.close(true);
      },
      error: (err) => {
        alert(
          'No se ha podido guardar el préstamo.\n' +
          'Puede que las fechas no sean válidas o el juego ya esté prestado.'
        );
        console.error(err);
      }
    });
  }

  onClose() {
    this.dialogRef.close();
  }


  dateClass = (date: Date): string => {
    if (!this.loan?.startDate) {
      return '';
    }

    const start = new Date(this.loan.startDate);
    const end = new Date(start);
    end.setDate(start.getDate() + 14);

    // Normalizamos horas (muy importante)
    start.setHours(0, 0, 0, 0);
    end.setHours(0, 0, 0, 0);

    if (date >= start && date <= end) {
      return 'valid-range';
    }

    return '';
  };


}
