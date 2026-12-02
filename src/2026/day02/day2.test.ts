import { getInput } from '../../util/file';
import { step1, step2 } from './day2';

describe('day 2', () => {
   let [input, sample, sample2] = ['', '', ''];
   beforeEach(async () => {
      sample = await getInput(__dirname, 'sample');
      sample2 = await getInput(__dirname, 'sample2');
      input = await getInput(__dirname, 'input');
   });

   describe('step 1', () => {
      test('sample', () => {
         const result = step1(sample);
         expect(result).toEqual(16);
      });
      test('input', () => {
         const result = step1(input);
         expect(result).toEqual(3492);
      });
   });

   describe('step 2', () => {
      test('sample', () => {
         const result = step2(sample2);
         expect(result).toEqual(55);
      });
      test('input', () => {
         const result = step2(input);
         expect(result).toEqual(5749);
      });
   });
});
