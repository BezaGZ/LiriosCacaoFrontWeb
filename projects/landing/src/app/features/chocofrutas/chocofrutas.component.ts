import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';

import { SeoService } from '../../core/seo/seo.service';
import { FotoDirective } from '../../shared/directives/foto.directive';
import { RevelarDirective } from '../../shared/directives/revelar.directive';
import { PortadaPaginaComponent } from '../../shared/components/portada-pagina/portada-pagina.component';
import { TiraDatosComponent } from '../../shared/components/tira-datos/tira-datos.component';
import { CierreComponent } from '../../shared/components/cierre/cierre.component';
import { CHOCOFRUTAS, NEGOCIO } from '../../contenido/sitio';

const RUTA = '/chocofrutas';

/**
 * La página de chocofrutas.
 *
 * El sitio hablaba de flores, eventos y jardín, y la palabra "chocofrutas"
 * solo aparecía dentro de una enumeración en la portada. Para quien busca
 * eso, el sitio no tenía nada que ofrecerle: esta es la primera página cuyo
 * tema es la chocofruta y nada más.
 *
 * No repite el catálogo. El catálogo con carrito vive en la app, y tenerlo
 * en dos lados significaría mantener los precios en dos lados. Aquí va lo
 * que no cambia cada semana: cuánto cuesta una, qué se elige y cómo llega.
 */
@Component({
  selector: 'lc-chocofrutas',
  imports: [
    NgOptimizedImage,
    FotoDirective,
    RevelarDirective,
    PortadaPaginaComponent,
    TiraDatosComponent,
    CierreComponent,
  ],
  templateUrl: './chocofrutas.component.html',
  styleUrl: './chocofrutas.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChocofrutasComponent {
  private readonly seo = inject(SeoService);

  protected readonly c = CHOCOFRUTAS;
  protected readonly app = NEGOCIO.app;

  constructor() {
    this.seo.aplicar({
      titulo: this.c.seo.titulo,
      descripcion: this.c.seo.descripcion,
      ruta: RUTA,
      imagen: this.c.foto.src,
      jsonLd: this.schema(),
    });
  }

  /**
   * El producto, con el precio desde el que arranca.
   *
   * Va como `Product` con `AggregateOffer` y no como una lista de productos
   * sueltos: lo que se publica aquí es el precio de entrada, no el catálogo,
   * que es de la app y cambia sin tocar este sitio.
   */
  private schema(): Record<string, unknown> {
    const d = NEGOCIO.direccion;

    return {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: 'Chocofrutas',
      description: this.c.seo.descripcion,
      image: this.seo.urlAbsoluta(`/${this.c.foto.src}`),
      brand: { '@type': 'Brand', name: NEGOCIO.nombre },
      offers: {
        '@type': 'AggregateOffer',
        lowPrice: 10,
        priceCurrency: 'GTQ',
        availability: 'https://schema.org/InStock',
        url: NEGOCIO.app,
        areaServed: { '@type': 'City', name: d.ciudad },
        seller: { '@type': 'LocalBusiness', name: NEGOCIO.nombre, url: NEGOCIO.sitio },
      },
    };
  }
}
