import { IndexValidatorPipe } from './index-validator.pipe';
import { BadRequestException } from '@nestjs/common';

describe('IndexValidatorPipe', () => {
  
  const pipe = new IndexValidatorPipe()
  
  it('should be defined', () => {
    expect(pipe).toBeDefined();
  });

  it('if no query - returns undefined', () => {
    const result = pipe.transform(undefined);
    expect(result).toBeUndefined();
  });

  it('if index = string, throws an exception', () => {
    expect(()=>pipe.transform('hello')).toThrow(BadRequestException);
  });

  it('if index is Ok, returns a number', () => {
    const result = pipe.transform('5');
    expect(result).toEqual(5);
  });
  
});
