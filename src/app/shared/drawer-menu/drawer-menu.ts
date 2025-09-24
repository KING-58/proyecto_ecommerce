import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-drawer-menu',
  standalone: true,
  imports: [MatIconModule, MatListModule, RouterModule],
  templateUrl: './drawer-menu.html',
  styleUrls: ['./drawer-menu.css']  // o .scss si usas ese
})
export class DrawerMenu {}
