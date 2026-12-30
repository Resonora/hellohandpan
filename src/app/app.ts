import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/shared/header/header';
import { BottomMenu } from './components/shared/bottom-menu/bottom-menu';

@Component({
  selector: 'app-root',
  imports: [Header, BottomMenu, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}
