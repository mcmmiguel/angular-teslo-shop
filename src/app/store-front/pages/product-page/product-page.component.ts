import { Component, inject, linkedSignal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '@products/services/products.service';

@Component({
  selector: 'app-product-page',
  imports: [],
  templateUrl: './product-page.component.html',
})
export class ProductPageComponent {
  productsService = inject(ProductsService);
  activatedRoute = inject(ActivatedRoute);

  productIdSlug = this.activatedRoute.snapshot.paramMap.get('idSlug') ?? '';

  // Eliminar la siguiente línea, puede no ser necesaria.
  param = linkedSignal<string>(() => this.productIdSlug);

  productResource = rxResource({
    params: () => ({ idSlug: this.param() }),
    stream: ({ params }) => {
      return this.productsService.getProductByIdSlug(params.idSlug);
    },
  });
}
