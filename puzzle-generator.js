"use strict";

// ─── Puzzle Generator ─────────────────────────────────────────────────────────
// Depends on: sudoku-engine.js (SudokuEngine, setGridConfig, GRID_SIZE, etc.)

const PuzzleGenerator = (function () {

    function shuffle(arr) {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }

    // ── Fill a single box with random valid digits ────────────────────────────

    function fillDiagonalBox(board, boxRow, boxCol) {
        const digits = shuffle([...VALID_DIGITS]);
        let di = 0;
        for (let r = 0; r < BOX_ROWS; r++)
            for (let c = 0; c < BOX_COLS; c++)
                board[(boxRow * BOX_ROWS + r) * GRID_SIZE + (boxCol * BOX_COLS + c)] = digits[di++];
    }

    // ── Create a completely filled valid board ────────────────────────────────

    function createCompleteBoard() {
        const board = Array(TOTAL_CELLS).fill('-');

        // Fill diagonal boxes — they don't share rows/cols/boxes with each other
        const diagBoxes = Math.min(Math.floor(GRID_SIZE / BOX_ROWS), Math.floor(GRID_SIZE / BOX_COLS));
        for (let b = 0; b < diagBoxes; b++) fillDiagonalBox(board, b, b);

        // Fill rest with randomised backtracking
        solveRandomised(board);
        return board.join('');
    }

    function solveRandomised(board) {
        const cell = SudokuEngine.getNextEmptyCell(board);
        if (!cell) return true;
        const choices = shuffle([...cell.choices]);
        for (const digit of choices) {
            board[cell.index] = digit;
            if (solveRandomised(board)) return true;
            board[cell.index] = '-';
        }
        return false;
    }

    // ── Remove cells to create the puzzle ────────────────────────────────────

    const REMOVE_RATE = { easy: 0.40, medium: 0.52, hard: 0.62, expert: 0.70 };

    function removeCells(solutionString, difficulty) {
        const board   = solutionString.split('');
        const target  = Math.floor(TOTAL_CELLS * (REMOVE_RATE[difficulty] ?? 0.52));
        const indices = shuffle(Array.from({ length: TOTAL_CELLS }, (_, i) => i));
        let removed   = 0;

        for (const idx of indices) {
            if (removed >= target) break;
            const saved  = board[idx];
            board[idx]   = '-';

            // Ensure puzzle still has a unique solution
            if (SudokuEngine.countSolutions(board.join(''), 2) === 1) {
                removed++;
            } else {
                board[idx] = saved; // restore
            }
        }
        return board.join('');
    }

    // ── Public API ────────────────────────────────────────────────────────────

    /**
     * generate(size, difficulty) → { puzzle: string, solution: string }
     * size: 4 | 6 | 9 | 12
     * difficulty: 'easy' | 'medium' | 'hard' | 'expert'
     */
    function generate(size, difficulty = 'medium') {
        setGridConfig(size);
        const solution = createCompleteBoard();
        const puzzle   = removeCells(solution, difficulty);
        return { puzzle, solution };
    }

    return { generate };
})();
