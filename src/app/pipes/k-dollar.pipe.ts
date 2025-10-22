import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'kDollar'
})
export class KDollarPipe implements PipeTransform {

  transform(value: string | null, currencySymbol: string = 'K $'): string {
    if(value) {
      return value + ' K'
    }
    return <string>value
  }

}
