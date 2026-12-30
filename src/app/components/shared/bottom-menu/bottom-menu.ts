import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-bottom-menu',
  styleUrl: './bottom-menu.scss',
  templateUrl: './bottom-menu.html',
})
export class BottomMenu {}
