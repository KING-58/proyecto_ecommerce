import { Component, ViewChild, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MaterialeModule } from '../../material/material-module';
import { DrawerMenu } from '../drawer-menu/drawer-menu';
import { MatDrawer } from '@angular/material/sidenav';
import { ScreemSize } from '../../services/screem-size';
import { SettingMenu } from "../setting-menu/setting-menu";

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterOutlet, MaterialeModule, DrawerMenu, SettingMenu],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss']  
})
export class Dashboard {
  @ViewChild('drawer') drawer!: MatDrawer; 

  private readonly screenSizeService = inject(ScreemSize);

  isMobile = this.screenSizeService.isMobile;

  onNavigation() {
    if (this.isMobile()) {
      this.drawer.close();  
    }
  }
}
