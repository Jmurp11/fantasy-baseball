import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';

interface NavItem {
  label: string;
  route: string;
  icon: string;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, MatListModule, MatIconModule],
  template: `
    <mat-nav-list>
      <a
        mat-list-item
        *ngFor="let item of navItems"
        [routerLink]="item.route"
        routerLinkActive="active-link"
      >
        <mat-icon matListItemIcon>{{ item.icon }}</mat-icon>
        <span matListItemTitle>{{ item.label }}</span>
      </a>
    </mat-nav-list>
  `,
  styles: [`
    .active-link {
      background-color: rgba(0, 0, 0, 0.04);
      border-right: 3px solid;
    }
    mat-nav-list {
      padding-top: 8px;
    }
  `],
})
export class SidebarComponent {
  navItems: NavItem[] = [
    { label: 'Dashboard', route: '/dashboard', icon: 'dashboard' },
    { label: 'Draft Assistant', route: '/draft', icon: 'how_to_reg' },
    { label: 'Matchup Analysis', route: '/matchup', icon: 'compare_arrows' },
    { label: 'Waiver Center', route: '/waivers', icon: 'swap_horiz' },
    { label: 'Trade Lab', route: '/trades', icon: 'sync_alt' },
    { label: 'Keeper Planner', route: '/keepers', icon: 'bookmark' },
  ];
}
