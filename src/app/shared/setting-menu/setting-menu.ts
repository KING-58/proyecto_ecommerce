

import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MaterialeModule } from "../../material/material-module";

@Component({
  selector: 'app-setting-menu',
  standalone: true,
  imports: [MatIconModule, MaterialeModule],  
  templateUrl: './setting-menu.html',
})
export class SettingMenu {}
