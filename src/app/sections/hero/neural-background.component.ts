import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  PLATFORM_ID,
  ViewChild,
  effect,
  inject,
} from '@angular/core';
import { ThemeService } from '../../core/theme/theme.service';

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alt: boolean;
}

/**
 * Fundo animado de "rede neural": nós que se movem e se conectam,
 * reagindo ao cursor. Roda fora da zona do Angular e pausa quando
 * sai da tela ou a aba fica oculta. Respeita prefers-reduced-motion.
 */
@Component({
  selector: 'app-neural-background',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<canvas #canvas aria-hidden="true"></canvas>',
  styles: [
    `
      :host {
        position: absolute;
        inset: 0;
        display: block;
        pointer-events: none;
      }
      canvas {
        width: 100%;
        height: 100%;
        display: block;
        mask-image: radial-gradient(ellipse 90% 80% at 50% 45%, #000 40%, transparent 85%);
        -webkit-mask-image: radial-gradient(ellipse 90% 80% at 50% 45%, #000 40%, transparent 85%);
      }
    `,
  ],
})
export class NeuralBackgroundComponent implements AfterViewInit, OnDestroy {
  @ViewChild('canvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;

  private readonly zone = inject(NgZone);
  private readonly document = inject(DOCUMENT);
  private readonly theme = inject(ThemeService);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  private ctx: CanvasRenderingContext2D | null = null;
  private nodes: Node[] = [];
  private width = 0;
  private height = 0;
  private dpr = 1;
  private rafId = 0;
  private running = false;
  private visible = true;
  private reducedMotion = false;
  private mouse = { x: -9999, y: -9999 };
  private color = '155, 143, 255';
  private altColor = '34, 211, 238';

  private resizeObserver?: ResizeObserver;
  private visibilityObserver?: IntersectionObserver;

  constructor() {
    effect(() => {
      this.theme.theme();
      // Aguarda o atributo data-theme ser aplicado antes de ler as cores.
      if (this.isBrowser) requestAnimationFrame(() => this.readColors());
    });
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;

    const canvas = this.canvasRef.nativeElement;
    this.ctx = canvas.getContext('2d');
    if (!this.ctx) return;

    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.readColors();

    this.zone.runOutsideAngular(() => {
      this.resizeObserver = new ResizeObserver(() => this.resize());
      this.resizeObserver.observe(canvas);

      this.visibilityObserver = new IntersectionObserver(([entry]) => {
        this.visible = entry.isIntersecting;
        this.visible ? this.start() : this.stop();
      });
      this.visibilityObserver.observe(canvas);

      window.addEventListener('pointermove', this.onPointerMove, { passive: true });
      this.document.addEventListener('visibilitychange', this.onVisibilityChange);
    });

    this.resize();
    this.start();
  }

  ngOnDestroy(): void {
    this.stop();
    this.resizeObserver?.disconnect();
    this.visibilityObserver?.disconnect();
    if (this.isBrowser) {
      window.removeEventListener('pointermove', this.onPointerMove);
      this.document.removeEventListener('visibilitychange', this.onVisibilityChange);
    }
  }

  private readonly onPointerMove = (e: PointerEvent) => {
    const rect = this.canvasRef.nativeElement.getBoundingClientRect();
    this.mouse.x = e.clientX - rect.left;
    this.mouse.y = e.clientY - rect.top;
  };

  private readonly onVisibilityChange = () => {
    this.document.hidden ? this.stop() : this.visible && this.start();
  };

  private readColors(): void {
    const styles = getComputedStyle(this.document.documentElement);
    this.color = styles.getPropertyValue('--particle-rgb').trim() || this.color;
    this.altColor = styles.getPropertyValue('--particle-alt-rgb').trim() || this.altColor;
    if (this.reducedMotion) this.draw();
  }

  private resize(): void {
    const canvas = this.canvasRef.nativeElement;
    const rect = canvas.getBoundingClientRect();
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = rect.width;
    this.height = rect.height;
    canvas.width = Math.round(rect.width * this.dpr);
    canvas.height = Math.round(rect.height * this.dpr);
    this.ctx?.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

    const target = Math.min(Math.round((this.width * this.height) / 15000), this.width < 700 ? 42 : 95);
    this.nodes = Array.from({ length: target }, () => this.createNode());
    this.draw();
  }

  private createNode(): Node {
    const speed = 0.25;
    return {
      x: Math.random() * this.width,
      y: Math.random() * this.height,
      vx: (Math.random() - 0.5) * speed,
      vy: (Math.random() - 0.5) * speed,
      r: Math.random() * 1.6 + 0.8,
      alt: Math.random() < 0.28,
    };
  }

  private start(): void {
    if (this.running || this.reducedMotion || !this.ctx) return;
    this.running = true;
    const loop = () => {
      if (!this.running) return;
      this.step();
      this.draw();
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  private stop(): void {
    this.running = false;
    cancelAnimationFrame(this.rafId);
  }

  private step(): void {
    for (const n of this.nodes) {
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > this.width) n.vx *= -1;
      if (n.y < 0 || n.y > this.height) n.vy *= -1;

      // Leve atração para o cursor.
      const dx = this.mouse.x - n.x;
      const dy = this.mouse.y - n.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 200 && dist > 1) {
        n.x += (dx / dist) * 0.25;
        n.y += (dy / dist) * 0.25;
      }
    }
  }

  private draw(): void {
    const ctx = this.ctx;
    if (!ctx) return;

    ctx.clearRect(0, 0, this.width, this.height);
    const maxDist = this.width < 700 ? 110 : 150;

    for (let i = 0; i < this.nodes.length; i++) {
      const a = this.nodes[i];

      for (let j = i + 1; j < this.nodes.length; j++) {
        const b = this.nodes[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < maxDist) {
          ctx.strokeStyle = `rgba(${a.alt ? this.altColor : this.color}, ${(1 - d / maxDist) * 0.28})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      const md = Math.hypot(a.x - this.mouse.x, a.y - this.mouse.y);
      if (md < 200) {
        ctx.strokeStyle = `rgba(${this.altColor}, ${(1 - md / 200) * 0.55})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(this.mouse.x, this.mouse.y);
        ctx.stroke();
      }

      ctx.fillStyle = `rgba(${a.alt ? this.altColor : this.color}, 0.9)`;
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}
