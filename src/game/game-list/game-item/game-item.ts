import { Component, OnInit, Input } from '@angular/core';
import {MatCardModule} from '@angular/material/card';
import { Game } from '../../model/game';

@Component({
    selector: 'app-game-item',
    standalone: true,
    imports: [MatCardModule],
    templateUrl: './game-item.html',
    styleUrl: './game-item.scss'
})
export class GameItem {
    @Input() game: Game;
}
