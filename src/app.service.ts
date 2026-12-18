import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {


  getHello(index: number): string {
    const resultArray = this.getEmojis();
    return resultArray[index];
  }

  public getEmojis() {
    return ['⛄', '🎄', '🔥', '✨', '🛷', '🌲', '🎁', '🦌', '👀'];
  }
}
