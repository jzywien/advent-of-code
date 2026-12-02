import '../../util/polyfills';
import '../../util/math';

export const step1 = (input: string) => [...input
        .lines()
        .map(Number)
        .reduce((freqMap, num) => {
        const count = freqMap.get(num) ?? 0;
        freqMap.set(num, count + 1);
        return freqMap;
    }, new Map<number, number>())
    .entries()
].sort((a: [number, number], b: [number, number]) => b[1] - a[1])
.slice(0, 3)
.map(([num]) => num)
.product();


export const step2 = (input: string) => [...input
        .lines()
        .map(Number)
        .reduce((freqMap, num) => {
        const count = freqMap.get(num) ?? 0;
        freqMap.set(num, count + 1);
        return freqMap;
    }, new Map<number, number>())
    .entries()
].sort((a: [number, number], b: [number, number]) => a[1] - b[1])
.slice(0, 3)
.map(([num]) => num)
.product();
