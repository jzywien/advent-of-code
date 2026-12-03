import '@util/polyfills';
import { iterateGrid } from '@util/grid';


const possibleWidths = (grid: string[][], r: number, c: number) => {
    // find remaining '#' in a given row starting from column c and store the distance from the current column
    let widths = [];
    let dx = 1
    while (c + dx < grid[0].length) {
        if (grid[r][c + dx] === '#') {
            widths.push(dx);
        }
        dx++;
    }
    return widths;
};


const findSquares = (grid: string[][], r: number, c: number, widths: number[]) => {
    let squares = 0;
    const [gw, gh] = [grid[0].length, grid.length];
    for(let w of widths) {
        if (c + w < gw && r + w < gh &&
            grid[r][c + w] === '#' &&
            grid[r + w][c] === '#' &&
            grid[r + w][c + w] === '#'
        ) squares++;
    }
    return squares;
};

export const step1 = (input: string) => {
    let squares = 0;
    const grid = input.toMatrix<string>();
    for (let [val, r, c] of iterateGrid(grid)) {
        if (val !== '#') continue;
        const widths = possibleWidths(grid, r, c);
        const squaresFound = findSquares(grid, r, c, widths);
        squares += squaresFound;
    }

    return squares;
};

export const step2 = (input: string) => -1;

