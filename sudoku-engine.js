"use strict";

// ─── Global Grid Config ───────────────────────────────────────────────────────
let GRID_SIZE    = 9;
let BOX_ROWS     = 3;
let BOX_COLS     = 3;
let TOTAL_CELLS  = 81;
let VALID_DIGITS = ['1','2','3','4','5','6','7','8','9'];

function setGridConfig(size) {
    GRID_SIZE   = size;
    TOTAL_CELLS = size * size;
    if      (size === 4)  { BOX_ROWS = 2; BOX_COLS = 2; }
    else if (size === 6)  { BOX_ROWS = 2; BOX_COLS = 3; }
    else if (size === 9)  { BOX_ROWS = 3; BOX_COLS = 3; }
    else if (size === 12) { BOX_ROWS = 3; BOX_COLS = 4; }
    VALID_DIGITS = size <= 9
        ? Array.from({ length: size }, (_, i) => String(i + 1))
        : ['1','2','3','4','5','6','7','8','9','A','B','C'];
}

// ─── Core Engine ─────────────────────────────────────────────────────────────
const SudokuEngine = (function () {

    // ── Board geometry ────────────────────────────────────────────────────────

    function getRow(board, idx) {
        const s = Math.floor(idx / GRID_SIZE) * GRID_SIZE;
        return board.slice(s, s + GRID_SIZE);
    }

    function getColumn(board, idx) {
        const col = idx % GRID_SIZE;
        return Array.from({ length: GRID_SIZE }, (_, r) => board[col + r * GRID_SIZE]);
    }

    function getBox(board, idx) {
        const col      = idx % GRID_SIZE;
        const row      = Math.floor(idx / GRID_SIZE);
        const startCol = Math.floor(col / BOX_COLS) * BOX_COLS;
        const startRow = Math.floor(row / BOX_ROWS) * BOX_ROWS;
        const cells    = [];
        for (let r = 0; r < BOX_ROWS; r++)
            for (let c = 0; c < BOX_COLS; c++)
                cells.push(board[(startRow + r) * GRID_SIZE + (startCol + c)]);
        return cells;
    }

    function getBoxPeers(board, idx) {
        const col      = idx % GRID_SIZE;
        const row      = Math.floor(idx / GRID_SIZE);
        const startCol = Math.floor(col / BOX_COLS) * BOX_COLS;
        const startRow = Math.floor(row / BOX_ROWS) * BOX_ROWS;
        const peers    = [];
        for (let r = 0; r < BOX_ROWS; r++)
            for (let c = 0; c < BOX_COLS; c++) {
                const i = (startRow + r) * GRID_SIZE + (startCol + c);
                if (i !== idx) peers.push(i);
            }
        return peers;
    }

    // ── Validation ────────────────────────────────────────────────────────────

    function isCollectionValid(col) {
        const seen = {};
        for (const v of col) {
            if (v !== '-') { if (seen[v]) return false; seen[v] = true; }
        }
        return true;
    }

    function isBoardValid(board) {
        const arr = Array.isArray(board) ? board : board.split('');
        for (let i = 0; i < GRID_SIZE; i++) {
            if (!isCollectionValid(getRow(arr, i * GRID_SIZE))) return false;
            if (!isCollectionValid(getColumn(arr, i)))          return false;
        }
        const starts = [];
        for (let br = 0; br < GRID_SIZE / BOX_ROWS; br++)
            for (let bc = 0; bc < GRID_SIZE / BOX_COLS; bc++)
                starts.push(br * BOX_ROWS * GRID_SIZE + bc * BOX_COLS);
        return starts.every(i => isCollectionValid(getBox(arr, i)));
    }

    function isBoardSolved(board) {
        return board.every(c => c !== '-');
    }

    // Returns set of indices that conflict with given index
    function getConflictingIndices(board, idx) {
        const val = board[idx];
        if (!val || val === '-') return new Set();
        const conflicts = new Set();
        const row = Math.floor(idx / GRID_SIZE);
        const col = idx % GRID_SIZE;
        // Row
        for (let c = 0; c < GRID_SIZE; c++) {
            const i = row * GRID_SIZE + c;
            if (i !== idx && board[i] === val) conflicts.add(i);
        }
        // Column
        for (let r = 0; r < GRID_SIZE; r++) {
            const i = r * GRID_SIZE + col;
            if (i !== idx && board[i] === val) conflicts.add(i);
        }
        // Box
        getBoxPeers(board, idx).forEach(i => { if (board[i] === val) conflicts.add(i); });
        return conflicts;
    }

    function getAllConflicts(board) {
        const conflictSet = new Set();
        for (let i = 0; i < board.length; i++) {
            if (board[i] !== '-') {
                getConflictingIndices(board, i).forEach(j => {
                    conflictSet.add(i);
                    conflictSet.add(j);
                });
            }
        }
        return conflictSet;
    }

    // ── Candidates ────────────────────────────────────────────────────────────

    function getCandidates(board, idx) {
        if (board[idx] !== '-') return [];
        const used = new Set([
            ...getRow(board, idx),
            ...getColumn(board, idx),
            ...getBox(board, idx)
        ]);
        return VALID_DIGITS.filter(d => !used.has(d));
    }

    function getAllCandidates(board) {
        return board.map((_, i) => board[i] === '-' ? getCandidates(board, i) : []);
    }

    // ── Solver ────────────────────────────────────────────────────────────────

    // MRV heuristic: pick empty cell with fewest candidates
    function getNextEmptyCell(board) {
        let best = null;
        for (let i = 0; i < board.length; i++) {
            if (board[i] === '-') {
                const choices = getCandidates(board, i);
                if (!best || choices.length < best.choices.length) {
                    best = { index: i, choices };
                    if (choices.length === 0) return best;
                }
            }
        }
        return best;
    }

    function solveRecursively(board, steps) {
        if (isBoardSolved(board)) return true;
        const cell = getNextEmptyCell(board);
        if (!cell || cell.choices.length === 0) return false;

        for (const digit of cell.choices) {
            board[cell.index] = digit;
            if (steps) steps.push({ index: cell.index, value: digit });
            if (solveRecursively(board, steps)) return true;
            board[cell.index] = '-';
            if (steps) steps.push({ index: cell.index, value: '' });
        }
        return false;
    }

    function solveSudoku(boardString) {
        const board = boardString.split('');
        if (!isBoardValid(board)) return false;
        return solveRecursively(board, null) ? board.join('') : false;
    }

    function solveSudokuWithSteps(boardString) {
        const board = boardString.split('');
        if (!isBoardValid(board)) return { solution: false, steps: [] };
        const steps  = [];
        const solved = solveRecursively(board, steps);
        return { solution: solved ? board.join('') : false, steps };
    }

    // Count solutions up to `max` (used for uniqueness check in generator)
    function countSolutions(boardString, max = 2) {
        const board = boardString.split('');
        if (!isBoardValid(board)) return 0;
        let count = 0;

        function solve(b) {
            if (count >= max) return;
            if (isBoardSolved(b)) { count++; return; }
            const cell = getNextEmptyCell(b);
            if (!cell || cell.choices.length === 0) return;
            for (const digit of cell.choices) {
                b[cell.index] = digit;
                solve(b);
                b[cell.index] = '-';
                if (count >= max) return;
            }
        }

        solve(board);
        return count;
    }

    // ── Hint & Explain ────────────────────────────────────────────────────────

    function getHint(boardString, solutionString) {
        const board    = boardString.split('');
        const solution = solutionString.split('');
        // Prioritise naked singles first (easiest hint)
        for (let i = 0; i < board.length; i++) {
            if (board[i] === '-' && getCandidates(board, i).length === 1)
                return { index: i, value: solution[i] };
        }
        // Otherwise give the first empty cell
        for (let i = 0; i < board.length; i++) {
            if (board[i] === '-') return { index: i, value: solution[i] };
        }
        return null;
    }

    function explainMove(boardString, cellIndex, value) {
        const board = boardString.split('');
        const row   = Math.floor(cellIndex / GRID_SIZE);
        const col   = cellIndex % GRID_SIZE;
        const cands = getCandidates(board, cellIndex);
        const R     = `R${row + 1}C${col + 1}`;

        if (cands.length === 1)
            return `<b>${value}</b> is the only candidate for cell ${R}. All other digits appear in its row, column, or box. <em>(Naked Single)</em>`;

        // Hidden single in row
        const rowIdxs = Array.from({ length: GRID_SIZE }, (_, i) => row * GRID_SIZE + i);
        if (rowIdxs.filter(i => i !== cellIndex && board[i] === '-' && getCandidates(board, i).includes(value)).length === 0)
            return `<b>${value}</b> can only fit in ${R} within Row ${row + 1} — no other cell in that row can hold it. <em>(Hidden Single — Row)</em>`;

        // Hidden single in col
        const colIdxs = Array.from({ length: GRID_SIZE }, (_, i) => col + i * GRID_SIZE);
        if (colIdxs.filter(i => i !== cellIndex && board[i] === '-' && getCandidates(board, i).includes(value)).length === 0)
            return `<b>${value}</b> can only fit in ${R} within Column ${col + 1}. <em>(Hidden Single — Column)</em>`;

        // Hidden single in box
        const boxIdxs = getBoxPeers(board, cellIndex);
        if (boxIdxs.filter(i => board[i] === '-' && getCandidates(board, i).includes(value)).length === 0)
            return `<b>${value}</b> can only fit in ${R} within its 3×3 box. <em>(Hidden Single — Box)</em>`;

        return `AI backtracking determined <b>${value}</b> is correct for cell ${R}.`;
    }

    // ── Public API ────────────────────────────────────────────────────────────

    return {
        getRow, getColumn, getBox, getBoxPeers,
        isCollectionValid, isBoardValid, isBoardSolved,
        getConflictingIndices, getAllConflicts,
        getCandidates, getAllCandidates, getNextEmptyCell,
        solveSudoku, solveSudokuWithSteps, countSolutions,
        getHint, explainMove
    };
})();
