import { Component, OnDestroy, OnInit } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';
import { AuthService } from '../services/auth.service';
import { IdleTimeoutService } from '../services/idle-timeout.service';
import { MenuItem } from '../models/user.model';
import { AuthorizeService } from '../services/authorize.service';

@Component({
  selector: 'app-main-template',
  templateUrl: './main-template.component.html',
  styleUrl: './main-template.component.css'
})
export class MainTemplateComponent implements OnInit, OnDestroy {

  readonly menuItems: MenuItem[] = [];
  menuLoadError: string | null = null;

  profileMenuOpen = false;

  expanded = new Set<string>();
  private routeSub?: Subscription;

  constructor(
    private auth: AuthService,
    private idle: IdleTimeoutService,
    private authorize: AuthorizeService,
    private router: Router
  ) {}

  get user() {
    return this.auth.currentUser;
  }

  ngOnInit(): void {
    this.idle.start();
    this.loadMenuItems();

    this.routeSub = this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe(e => this.openActiveGroup(e.urlAfterRedirects));
  }

  ngOnDestroy(): void {
    this.idle.stop();
    this.routeSub?.unsubscribe();
  }

  toggleProfileMenu(): void {
    this.profileMenuOpen = !this.profileMenuOpen;
  }

  logout(): void {
    this.profileMenuOpen = false;
    this.idle.stop();
    this.auth.logout();
  }

  isOpen(menu: MenuItem): boolean {
    return !menu.collapsible || this.expanded.has(menu.label);
  }

  toggleMenu(menu: MenuItem): void {
    if (!menu.collapsible) return;

    if (this.expanded.has(menu.label)) {
      this.expanded.delete(menu.label);
    } else {
      this.expanded.add(menu.label);
    }
  }

  private openActiveGroup(url: string): void {
    for (const item of this.menuItems) {
      if (item.collapsible && item.children?.some(c => c.route && url.startsWith(c.route))) {
        this.expanded.add(item.label);
      }
    }
  }
  private loadMenuItems(): void {
    this.authorize.getMenueItems().subscribe({
      next: menuItems => {
        this.menuItems.splice(0, this.menuItems.length, ...menuItems);
        this.menuLoadError = null;
        this.openActiveGroup(this.router.url);
      },
      error: () => {
        this.menuLoadError = 'Unable to load the navigation menu. Please try again later.';
      }
    });
  }
}
