import { Pipe, PipeTransform } from '@angular/core';
import { environment } from 'src/environments/environment.development';

const baseUrl = environment.baseUrl;

@Pipe({
  name: 'productImage',
})
export class ProductImagePipe implements PipeTransform {
  transform(value: null | string | string[]): any {
    if (value === null) {
      return 'assets/images/image.png';
    }

    if (typeof value === 'string' && value.startsWith('blob:')) {
      return value;
    }

    if (typeof value === 'string') {
      return value.length > 0
        ? `${baseUrl}/files/product/${value}`
        : 'assets/images/image.png';
    }

    const image = value.at(0);

    if (!image) return 'assets/images/image.png';

    return `${baseUrl}/files/product/${image}`;

    // OTRA FORMA DE IMPLEMENTAR
    // if (Array.isArray(value)) {
    //   return value.length > 0
    //     ? `${baseUrl}/files/product/${value[0]}`
    //     : 'assets/images/image.png';
    // }
  }
}
