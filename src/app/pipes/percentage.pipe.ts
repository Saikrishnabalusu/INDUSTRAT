import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'percentage'
})
export class PercentagePipe implements PipeTransform {

  transform(value: number): string | number {
    if(value) {
      return  value + ' %'
    }
    return value
  }

}
