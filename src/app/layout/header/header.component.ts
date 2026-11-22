import { DOCUMENT } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  ViewChild,
  effect,
  inject,
  signal,
} from '@angular/core';
import { DL_EVENTS } from '../../core/analytics/analytics.events';
import { DataLayerService } from '../../core/analytics/data-layer.service';
import { TrackClickDirective } from '../../core/analytics/track-click.directive';
import { NAV_LINKS } from '../../core/content/site-content';
import { NavigationStateService } from '../../core/navigation/navigation-state.service';
import { SmoothScrollService } from '../../core/navigation/smooth-scroll.service';
import { ThemeService } from '../../core/theme/theme.service';
import { IconComponent } from '../../shared/icon/icon.component';
import { LogoComponent } from '../../shared/logo/logo.component';
import { MagneticDirective } from '../../shared/magnetic.directive';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [IconComponent, LogoComponent, MagneticDirective, TrackClickDirective],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent implements AfterViewInit, OnDestroy {
  private readonly document = inject(DOCUMENT);
  private readonly zone = inject(NgZone);
  private readonly dataLayer = inject(DataLayerService);
  private readonly smoothScroll = inject(SmoothScrollService);
  readonly nav = inject(NavigationStateService);
  readonly themeService = inject(ThemeService);

  @ViewChild('progress') progressRef?: ElementRef<HTMLElement>;

  readonly links = NAV_LINKS;
  readonly scrolled = signal(false);
  readonly menuOpen = signal(false);

  private readonly onScroll = () => {
    const win = this.document.defaultView!;
    const max = this.document.documentElement.scrollHeight - win.innerHeight;
    const progress = max > 0 ? win.scrollY / max : 0;
    if (this.progressRef) {
      this.progressRef.nativeElement.style.transform = `scaleX(${progress})`;
    }

    const isScrolled = win.scrollY > 24;
    if (isScrolled !== this.scrolled()) {
      this.zone.run(() => this.scrolled.set(isScrolled));
    }
  };

  constructor() {
    // Trava a rolagem do body com o menu mobile aberto.
    effect(() => {
      const open = this.menuOpen();
      this.document.body.style.overflow = open ? 'hidden' : '';
      open ? this.smoothScroll.stop() : this.smoothScroll.start();
    });
  }

  ngAfterViewInit(): void {
    this.zone.runOutsideAngular(() => {
      this.document.defaultView?.addEventListener('scroll', this.onScroll, { passive: true });
    });
    this.onScroll();
  }

  ngOnDestroy(): void {
    this.document.defaultView?.removeEventListener('scroll', this.onScroll);
  }

  go(event: Event, id: string, label: string, menuType: 'desktop' | 'mobile' | 'logo'): void {
    event.preventDefault();
    this.menuOpen.set(false);
    this.nav.scrollTo(id);
    this.dataLayer.push(DL_EVENTS.NAV_CLICK, { link_text: label, link_target: id, menu_type: menuType });
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }
}
