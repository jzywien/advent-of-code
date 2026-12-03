import { getInput } from '../../util/file';
import { step1, step2 } from './solution';

describe('day 3', () => {
   let [input, sample] = ['', ''];
   beforeEach(async () => {
      sample = await getInput(__dirname, 'sample');
      input = await getInput(__dirname, 'input');
   });

   describe('step 1', () => {
      test('sample', () => {
         const result = step1(sample);
         expect(result).toEqual(2);
      });
      test('input', () => {
         const result = step1(input);
         expect(result).toEqual(267);
      });
   });

   describe('step 2', () => {
      test('sample', () => {
         const result = step2(sample);
         expect(result).toEqual(193050);
      });
      test('input', () => {
         const result = step2(input);
         expect(result).toEqual(62025920);
      });
   });
});
