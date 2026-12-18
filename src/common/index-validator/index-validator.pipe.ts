import { BadRequestException, PipeTransform } from '@nestjs/common';

export class IndexValidatorPipe implements PipeTransform {

  transform(value?: string): number | undefined {

    // 1. Проверяем, что значение вообще передано и не состоит из пробелов
    if (value === undefined || value === null || value.trim() === '') {
      return
    }

    // 2. Преобразуем в число
    const num = Number(value);

    // 3. Проверяем, что это действительно число
    if (Number.isNaN(num)) {
      throw new BadRequestException('Цифру хотя бы введи');
    }

    // 4. Проверяем диапазон
    if (num < 0 || num > 8) {
      throw new BadRequestException('В диапазон попади');
    }

    // 5. Возвращаем именно ЧИСЛО
    return num;
  }
}
