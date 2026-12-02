import '../../util/polyfills';
import '../../util/math';

const pattern = 'oygbvr'.split('');

const dist = (program: string[]) => {
    let p = 0, i = 0;
    for(; p < program.length; ++i) {
        if (program[p] === pattern[i % pattern.length]) {
            p++;
        }
    }

    return i;
}

export const step1 = (input: string) => {
    const program = input.split('');

    return dist(program);
}

export const step2 = (input: string) => {
    const program = input.split('');
    const reordered = program.sort((a, b) => pattern.indexOf(b) - pattern.indexOf(a));
    return dist(reordered);
};