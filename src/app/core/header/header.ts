import { Component, Inject, PLATFORM_ID, OnInit, HostListener, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { SearchServices } from '../../services/search-services';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.html'
})
export class Header implements OnInit {

  // ✅ ajouté
  menuOpen = false;
  isMobile = false;

  // ✅ ajouté
  constructor(
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  // ✅ ajouté
  ngOnInit(): void {
    this.updateScreen();
  }

  // ✅ ajouté
  @HostListener('window:resize')
  onResize() {
    this.updateScreen();
  }

  // ✅ ajouté
  private updateScreen() {
    if (isPlatformBrowser(this.platformId)) {
      this.isMobile = window.innerWidth < 768;
    }
  }
  private searchService = inject(SearchServices);

  onSearch(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.searchService.setKeyword(value);
  }

}