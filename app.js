"use strict";

// ─────────────────────────────────────────────────────────────────────────
// 1. PUZZLE LIBRARY DATABASE
// ─────────────────────────────────────────────────────────────────────────
const PuzzleLibraryData = {
    4: {
        easy: [
            {
                id: "4_easy_1",
                name: "Mini Starter",
                grid: "1-4-2---3---4-1-"
            },
            {
                id: "4_easy_2",
                name: "Warm Up",
                grid: "-2-41---3---2-1-"
            },
            {
                id: "4_easy_3",
                name: "Quick Steps",
                grid: "---4-12-34-1-2--"
            }
        ],
        medium: [
            {
                id: "4_med_1",
                name: "Quadrants",
                grid: "---12---3---4---"
            },
            {
                id: "4_med_2",
                name: "Corner Trap",
                grid: "1--2----3----4-1"
            }
        ],
        hard: [
            {
                id: "4_hard_1",
                name: "Mini Cross",
                grid: "1-------2---3---"
            },
            {
                id: "4_hard_2",
                name: "Blockade",
                grid: "-3---1-------2--"
            }
        ],
        expert: [
            {
                id: "4_exp_1",
                name: "The Void",
                grid: "----2----3------"
            },
            {
                id: "4_exp_2",
                name: "Extreme Mini",
                grid: "------31----2---"
            }
        ]
    },
    6: {
        easy: [
            {
                id: "6_easy_1",
                name: "Sixer Easy",
                grid: "1-3-5-4--1-32-4--1-61--43-5-12---34-"
            },
            {
                id: "6_easy_2",
                name: "Boxy Fun",
                grid: "---5-3-3--414---5---2-1-51--6-2-6---"
            }
        ],
        medium: [
            {
                id: "6_med_1",
                name: "Bridge",
                grid: "---4--1-5--62--3-1--63--4-2---5---1-"
            },
            {
                id: "6_med_2",
                name: "Hexa Challenge",
                grid: "2--4-6-1---2-5---1-2---4-6---5-4--1-"
            }
        ],
        hard: [
            {
                id: "6_hard_1",
                name: "Tough Six",
                grid: "5-----3-2---1-5---2-1---5-3-----1---"
            },
            {
                id: "6_hard_2",
                name: "Split Box",
                grid: "---21-6-----1-----2-----4-----51-2--"
            }
        ],
        expert: [
            {
                id: "6_exp_1",
                name: "Extreme Six",
                grid: "------1-----2---3-4---5-6-----------"
            },
            {
                id: "6_exp_2",
                name: "Minimalist",
                grid: "----3-----2---1-----4-----5---------"
            }
        ]
    },
    9: {
        easy: [
            {
                id: "9_easy_1",
                name: "Classic Gentle",
                grid: "53--7----6--195----98----6-8---6---34--8-3--17---2---6-6----28----419--5----8--79"
            },
            {
                id: "9_easy_2",
                name: "Nursery Slope",
                grid: "--3-2-6--9--3-5--1--18-64----81-29--7-------8--67-82----26-95--8--2-3--9--5-1-3--"
            },
            {
                id: "9_easy_3",
                name: "Emerald Green",
                grid: "----8----27--9--54-95--3---82--5-4--4--718--9--9-3--28---3--97-76--4--12----2----"
            },
            {
                id: "9_easy_4",
                name: "Sunny Day",
                grid: "3--21-789-5----3-2---3-8-56-1---2-93--3---8--29-8---1-58-1-9---9-2----8-647-83--5"
            }
        ],
        medium: [
            {
                id: "9_med_1",
                name: "Standard Cross",
                grid: "3--6--5-8---8-3-2--8-2-4---2------3-6-3---8-2-1------5---5-9-1--5-4-2---1-7--8--6"
            },
            {
                id: "9_med_2",
                name: "The Gridlock",
                grid: "-2-6-8-3-5---3---7---7-1---2-8-4-6-1---1-5---3-4-9-7-5---2-4---6---8---3-1-3-7-9-"
            },
            {
                id: "9_med_3",
                name: "Muted Mist",
                grid: "----91----27-3----9----71-3---9--8-6-4--8--9-8-6--5---1-27----9----5-41----62----"
            }
        ],
        hard: [
            {
                id: "9_hard_1",
                name: "Backtrack Hill",
                grid: "---8-1-----2---43-5---9---7-6--8---185-----292---5--8-7---3---2-29---1-----5-6---"
            },
            {
                id: "9_hard_2",
                name: "Double Knot",
                grid: "---6-----7------3-8--2-4-9---34--8--2-------6--1--67---9-7-3--8-8------3-----2---"
            },
            {
                id: "9_hard_3",
                name: "Snake Trail",
                grid: "----71-58---5----32-5------8---1-3-2---7-2---3-2-8---5------2-79----3---71-45----"
            }
        ],
        expert: [
            {
                id: "9_exp_1",
                name: "The Gauntlet",
                grid: "-------1-4------2---6---3-9------4-----5-8-6---7---2-8-5---7------6---9-3-2---1---"
            },
            {
                id: "9_exp_2",
                name: "Indie Master",
                grid: "9--2------1-4---6-8---3-----7--1-3--4-------9--6-9--2-----6---4-8---4-1------2--6"
            },
            {
                id: "9_exp_3",
                name: "AI Deadlock",
                grid: "7------8-2---4-6----9--8--2----63--8--5---1--8--21----3--9--8----2-8---9-1------3"
            }
        ]
    },
    12: {
        easy: [
            {
                id: "12_easy_1",
                name: "Mega Easy",
                grid: "1-2-3-4-5-6-7-8-9-A-B-C5-6-7-8-9-A-B-C-1-2-3-49-A-B-C-1-2-3-4-5-6-7-8--------------------------------------------------------------------------------------------------------------------------------"
            },
            {
                id: "12_easy_2",
                name: "Giants Walk",
                grid: "------------------------------------------------------------1-2-3-4-5-6-7-8-9-A-B-C5-6-7-8-9-A-B-C-1-2-3-49-A-B-C-1-2-3-4-5-6-7-8----------------------------------------"
            }
        ],
        medium: [
            {
                id: "12_med_1",
                name: "Mega Medium",
                grid: "A--1-B-2-C-3-4-5-6-7-8-9-1-2-3-4-5-6-7-8-9-A-B-C----------------------------------------------------------------------------------------------------------------------------------------"
            },
            {
                id: "12_med_2",
                name: "Columns Mega",
                grid: "A-B-C-1-2-3-4-5-6-7-8-9--------------------------------------------------9-8-7-6-5-4-3-2-1-C-B-A--------------------------------------------------"
            }
        ],
        hard: [
            {
                id: "12_hard_1",
                name: "Mega Hard",
                grid: "---------------------------------5--6--7--8--9--A--B--C--1--2--3--4--9--A--B--C--1--2--3--4--5--6--7--8------------------------------------------------"
            }
        ],
        expert: [
            {
                id: "12_exp_1",
                name: "Mega Expert",
                grid: "C--A--9--8--7--6--5--4--3--2--1---------------------------------------------------------------------------------------------------------------------------------------------------------"
            }
        ]
    }
};

// ─────────────────────────────────────────────────────────────────────────
// 2. GLOBAL GRID CONFIG & SUDOKU ENGINE
// ─────────────────────────────────────────────────────────────────────────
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

const SudokuEngine = (function () {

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

    function getConflictingIndices(board, idx) {
        const val = board[idx];
        if (!val || val === '-') return new Set();
        const conflicts = new Set();
        const row = Math.floor(idx / GRID_SIZE);
        const col = idx % GRID_SIZE;
        for (let c = 0; c < GRID_SIZE; c++) {
            const i = row * GRID_SIZE + c;
            if (i !== idx && board[i] === val) conflicts.add(i);
        }
        for (let r = 0; r < GRID_SIZE; r++) {
            const i = r * GRID_SIZE + col;
            if (i !== idx && board[i] === val) conflicts.add(i);
        }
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

    let solverStepsCount = 0;

    function solveRecursively(board, steps) {
        solverStepsCount++;
        if (solverStepsCount > 15000) return false;

        if (isBoardSolved(board)) return true;
        const cell = getNextEmptyCell(board);
        if (!cell) return true;

        if (cell.choices.length === 0) {
            if (steps) {
                steps.push({
                    type: 'no-choices',
                    index: cell.index,
                    value: '',
                    choices: []
                });
            }
            return false;
        }

        for (const digit of cell.choices) {
            board[cell.index] = digit;
            if (steps) {
                steps.push({
                    type: 'try',
                    index: cell.index,
                    value: digit,
                    choices: [...cell.choices]
                });
            }
            if (solveRecursively(board, steps)) return true;
            board[cell.index] = '-';
            if (steps) {
                steps.push({
                    type: 'backtrack',
                    index: cell.index,
                    value: '',
                    choices: [...cell.choices]
                });
            }
        }
        return false;
    }

    function solveSudoku(boardString) {
        const board = boardString.split('');
        if (!isBoardValid(board)) return false;
        solverStepsCount = 0;
        return solveRecursively(board, null) ? board.join('') : false;
    }

    function solveSudokuWithSteps(boardString) {
        const board = boardString.split('');
        if (!isBoardValid(board)) return { solution: false, steps: [] };
        const steps  = [];
        solverStepsCount = 0;
        const solved = solveRecursively(board, steps);
        return { solution: solved ? board.join('') : false, steps };
    }

    function countSolutions(boardString, max = 2) {
        const board = boardString.split('');
        if (!isBoardValid(board)) return 0;
        let count = 0;
        let checks = 0;

        function solve(b) {
            checks++;
            if (checks > 10000 || count >= max) return;
            if (isBoardSolved(b)) { count++; return; }
            const cell = getNextEmptyCell(b);
            if (!cell || cell.choices.length === 0) return;
            for (const digit of cell.choices) {
                b[cell.index] = digit;
                solve(b);
                b[cell.index] = '-';
                if (checks > 10000 || count >= max) return;
            }
        }

        solve(board);
        return count;
    }

    function getHint(boardString, solutionString) {
        const board    = boardString.split('');
        const solution = solutionString.split('');
        for (let i = 0; i < board.length; i++) {
            if (board[i] === '-' && getCandidates(board, i).length === 1)
                return { index: i, value: solution[i] };
        }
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
            return `<b>${value}</b> is the only candidate for cell ${R}. All other digits appear in its row, column, or box. (Naked Single)`;

        const rowIdxs = Array.from({ length: GRID_SIZE }, (_, i) => row * GRID_SIZE + i);
        if (rowIdxs.filter(i => i !== cellIndex && board[i] === '-' && getCandidates(board, i).includes(value)).length === 0)
            return `<b>${value}</b> can only fit in ${R} within Row ${row + 1} — no other cell in that row can hold it. (Hidden Single — Row)`;

        const colIdxs = Array.from({ length: GRID_SIZE }, (_, i) => col + i * GRID_SIZE);
        if (colIdxs.filter(i => i !== cellIndex && board[i] === '-' && getCandidates(board, i).includes(value)).length === 0)
            return `<b>${value}</b> can only fit in ${R} within Column ${col + 1}. (Hidden Single — Column)`;

        const boxIdxs = getBoxPeers(board, cellIndex);
        if (boxIdxs.filter(i => board[i] === '-' && getCandidates(board, i).includes(value)).length === 0)
            return `<b>${value}</b> can only fit in ${R} within its sub-box. (Hidden Single — Box)`;

        return `AI backtracking determined <b>${value}</b> is correct for cell ${R}.`;
    }

    return {
        getRow, getColumn, getBox, getBoxPeers,
        isCollectionValid, isBoardValid, isBoardSolved,
        getConflictingIndices, getAllConflicts,
        getCandidates, getAllCandidates, getNextEmptyCell,
        solveSudoku, solveSudokuWithSteps, countSolutions,
        getHint, explainMove
    };
})();

// ─────────────────────────────────────────────────────────────────────────
// 3. MAIN USER INTERFACE CONTROLLERS & STEPS VISUALIZER
// ─────────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {

    const AI_stepper = {
        steps: [],
        currentIndex: 0,
        isPlaying: false,
        delay: 60,
        timerId: null,
        onStep: null,
        onComplete: null,

        init(steps, onStep, onComplete) {
            this.steps = steps;
            this.currentIndex = 0;
            this.isPlaying = false;
            this.onStep = onStep;
            this.onComplete = onComplete;
            if (this.timerId) {
                clearTimeout(this.timerId);
                this.timerId = null;
            }
        },

        play() {
            if (this.isPlaying) return;
            this.isPlaying = true;
            this.run();
        },

        pause() {
            this.isPlaying = false;
            if (this.timerId) {
                clearTimeout(this.timerId);
                this.timerId = null;
            }
        },

        setSpeed(delay) {
            this.delay = delay;
        },

        run() {
            if (!this.isPlaying) return;
            if (this.currentIndex >= this.steps.length) {
                this.isPlaying = false;
                if (this.onComplete) this.onComplete();
                return;
            }

            const step = this.steps[this.currentIndex];
            if (this.onStep) this.onStep(step, this.currentIndex);
            this.currentIndex++;

            if (this.delay === 0) {
                while (this.currentIndex < this.steps.length) {
                    const nextStep = this.steps[this.currentIndex];
                    if (this.onStep) this.onStep(nextStep, this.currentIndex);
                    this.currentIndex++;
                }
                this.isPlaying = false;
                if (this.onComplete) this.onComplete();
            } else {
                this.timerId = setTimeout(() => this.run(), this.delay);
            }
        }
    };

    const themeToggle = document.getElementById('theme-toggle');
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });

    function updateThemeIcon(theme) {
        themeToggle.innerHTML = theme === 'dark' 
            ? '<i class="fa-solid fa-sun"></i>' 
            : '<i class="fa-solid fa-moon"></i>';
    }

    const tabBtns = document.querySelectorAll('.nav-tab');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.dataset.tab;
            tabBtns.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            tabContents.forEach(c => c.classList.remove('active'));

            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');
            document.getElementById(`tab-${targetTab}`).classList.add('active');

            CustomSandbox.stopAI();
            PuzzleLibrary.stopAI();

            if (targetTab === 'custom') {
                CustomSandbox.init();
            } else if (targetTab === 'library') {
                PuzzleLibrary.init();
            }
        });
    });

    function getBoxConfig(size) {
        if (size === 4)  return { rows: 2, cols: 2 };
        if (size === 6)  return { rows: 2, cols: 3 };
        if (size === 9)  return { rows: 3, cols: 3 };
        if (size === 12) return { rows: 3, cols: 4 };
        return { rows: 3, cols: 3 };
    }

    function logReasoning(consoleEl, type, message) {
        const placeholder = consoleEl.querySelector('.console-placeholder');
        if (placeholder) placeholder.remove();

        const logLine = document.createElement('div');
        logLine.className = `console-log-line ${type}`;
        logLine.innerHTML = message;
        consoleEl.appendChild(logLine);

        consoleEl.scrollTop = consoleEl.scrollHeight;
    }

    function clearReasoning(consoleEl, placeholderText) {
        consoleEl.innerHTML = `
            <div class="console-placeholder">
                <i class="fa-solid fa-robot"></i>
                <p>${placeholderText}</p>
            </div>
        `;
    }

    function bindCellHighlight(td, table, size) {
        td.addEventListener('focus', () => {
            clearCellHighlights(table);
            const index = parseInt(td.dataset.index);
            const r = Math.floor(index / size);
            const c = index % size;
            const config = getBoxConfig(size);
            const boxRow = Math.floor(r / config.rows);
            const boxCol = Math.floor(c / config.cols);

            const tds = Array.from(table.querySelectorAll('td'));
            
            tds.forEach((cell, idx) => {
                const cellR = Math.floor(idx / size);
                const cellC = idx % size;
                const cellBoxR = Math.floor(cellR / config.rows);
                const cellBoxC = Math.floor(cellC / config.cols);

                if (cellR === r || cellC === c || (cellBoxR === boxRow && cellBoxC === boxCol)) {
                    cell.classList.add('cell-highlight');
                }

                if (td.innerText && cell.innerText === td.innerText && idx !== index) {
                    cell.classList.add('cell-match');
                }
            });

            td.classList.add('cell-selected');
        });

        td.addEventListener('blur', () => {
            clearCellHighlights(table);
        });
    }

    function clearCellHighlights(table) {
        table.querySelectorAll('td').forEach(cell => {
            cell.classList.remove('cell-highlight', 'cell-selected', 'cell-match');
        });
    }

    function bindArrowNavigation(td, table, size) {
        td.addEventListener('keydown', (e) => {
            const index = parseInt(td.dataset.index);
            let targetIdx = -1;

            if (e.key === 'ArrowUp') {
                if (index >= size) targetIdx = index - size;
                e.preventDefault();
            } else if (e.key === 'ArrowDown') {
                if (index < size * (size - 1)) targetIdx = index + size;
                e.preventDefault();
            } else if (e.key === 'ArrowLeft') {
                if (index % size > 0) targetIdx = index - 1;
                e.preventDefault();
            } else if (e.key === 'ArrowRight') {
                if (index % size < size - 1) targetIdx = index + 1;
                e.preventDefault();
            }

            if (targetIdx !== -1) {
                const cells = Array.from(table.querySelectorAll('td'));
                cells[targetIdx].focus();
            }
        });
    }

    // ─────────────────────────────────────────────────────────────────────────
    // CUSTOM PLAY MODE CONTROLLER
    // ─────────────────────────────────────────────────────────────────────────
    const CustomSandbox = (function () {
        let size = 9;
        let mistakes = 0;
        let isAiSolving = false;
        let aiSpeed = 'normal';
        const speedDelays = { slow: 800, normal: 300, fast: 80, instant: 0 };
        let showCandidates = false;

        const table = document.getElementById('custom-board');
        const mistakesLabel = document.getElementById('custom-mistakes');
        const completionLabel = document.getElementById('custom-completion');
        const progressBar = document.getElementById('custom-progress-bar');
        const validationBadge = document.getElementById('custom-validation-badge');
        const consoleLog = document.getElementById('custom-reasoning-log');
        const candidatesToggle = document.getElementById('custom-candidates-toggle');

        const btnAIWatch = document.getElementById('btn-custom-ai-watch');
        const aiRunControls = document.getElementById('custom-ai-run-controls');
        const btnAIPause = document.getElementById('btn-custom-ai-pause');
        const btnAIResume = document.getElementById('btn-custom-ai-resume');
        const btnAIInstant = document.getElementById('btn-custom-ai-instant');
        const btnClear = document.getElementById('btn-custom-clear');

        function init() {
            size = parseInt(document.querySelector('.size-select-btn.active')?.dataset.size || 9);
            mistakes = 0;
            isAiSolving = false;
            updateStatsUI();
            buildBoard();
            clearReasoning(consoleLog, "Write some numbers or run the AI solver to observe logical decisions.");
            resetControlButtons();
        }

        document.querySelectorAll('.size-select-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                if (isAiSolving) stopAI();
                document.querySelectorAll('.size-select-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                size = parseInt(btn.dataset.size);
                init();
            });
        });

        document.querySelectorAll('.speed-select-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.speed-select-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                aiSpeed = btn.dataset.speed;
                AI_stepper.setSpeed(speedDelays[aiSpeed]);
            });
        });

        candidatesToggle.addEventListener('change', (e) => {
            showCandidates = e.target.checked;
            renderCandidates();
        });

        function buildBoard() {
            setGridConfig(size);
            table.innerHTML = '';
            table.setAttribute('data-grid-size', size);

            const config = getBoxConfig(size);

            for (let r = 0; r < size; r++) {
                const tr = document.createElement('tr');
                for (let c = 0; c < size; c++) {
                    const td = document.createElement('td');
                    const index = r * size + c;
                    td.dataset.index = index;
                    td.setAttribute('contenteditable', 'true');

                    if (r > 0 && r % config.rows === 0) {
                        td.classList.add('border-top-thick');
                    }
                    if (c > 0 && c % config.cols === 0) {
                        td.classList.add('border-left-thick');
                    }

                    bindCellHighlight(td, table, size);
                    bindArrowNavigation(td, table, size);
                    td.addEventListener('input', handleCellInput);

                    tr.appendChild(td);
                }
                table.appendChild(tr);
            }
            renderCandidates();
        }

        function getBoardString() {
            return Array.from(table.querySelectorAll('td')).map(td => td.innerText || '-').join('');
        }

        function handleCellInput(e) {
            if (isAiSolving) {
                e.target.innerText = '';
                return;
            }

            const td = e.target;
            const text = td.innerText;
            const index = parseInt(td.dataset.index);
            const row = Math.floor(index / size) + 1;
            const col = (index % size) + 1;

            td.classList.remove('error', 'success');

            if (text.length > 0) {
                const char = text[text.length - 1].toUpperCase();
                const validPattern = size <= 9 
                    ? new RegExp(`^[1-${size}]$`) 
                    : /^[1-9ABC]$/;

                if (validPattern.test(char)) {
                    td.innerText = char;

                    const board = getBoardString().split('');
                    const conflicts = SudokuEngine.getConflictingIndices(board, index);

                    if (conflicts.size > 0) {
                        registerMistake(td, `Duplicate number entered at Row ${row} Col ${col}.`);
                    } else {
                        const boardStr = board.join('');
                        const hasSolution = SudokuEngine.countSolutions(boardStr, 1) > 0;
                        if (!hasSolution) {
                            registerMistake(td, `Solvability Alert: '${char}' at Row ${row} Col ${col} creates a dead-end impossible grid state.`);
                        } else {
                            logReasoning(consoleLog, "try", `[User Move] Placed '${char}' in Row ${row} Col ${col}. Grid is solvable.`);
                        }
                    }
                } else {
                    td.innerText = '';
                }
            } else {
                logReasoning(consoleLog, "backtrack", `[User Move] Cleared cell at Row ${row} Col ${col}.`);
            }

            updateStatsUI();

            const range = document.createRange();
            const sel = window.getSelection();
            if (td.childNodes.length > 0) {
                range.setStart(td.childNodes[0], td.innerText.length);
                range.collapse(true);
                sel.removeAllRanges();
                sel.addRange(range);
            }
        }

        function registerMistake(td, consoleMessage) {
            mistakes++;
            td.classList.add('error');
            logReasoning(consoleLog, "no-choices", `[Mistake #${mistakes}] ${consoleMessage}`);
            updateStatsUI();

            if (mistakes >= 5) {
                triggerGameOver();
            }
        }

        function updateStatsUI() {
            const tds = Array.from(table.querySelectorAll('td'));
            const filled = tds.filter(td => td.innerText !== '').length;
            const total = size * size;
            const percentage = Math.round((filled / total) * 100);

            mistakesLabel.innerText = `${mistakes} / 5`;
            completionLabel.innerText = `${percentage}%`;
            progressBar.style.width = `${percentage}%`;

            const board = getBoardString();
            const conflicts = SudokuEngine.getAllConflicts(board);

            if (conflicts.size > 0) {
                validationBadge.className = 'status-badge state-conflict';
                validationBadge.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> Conflicts';
            } else {
                setGridConfig(size);
                const hasSolution = SudokuEngine.countSolutions(board, 1) > 0;
                if (hasSolution) {
                    validationBadge.className = 'status-badge state-solvable';
                    validationBadge.innerHTML = '<i class="fa-solid fa-circle-check"></i> Solvable';
                    
                    if (filled === total && mistakes < 5) {
                        showSuccess("Sandbox puzzle completed successfully!");
                    }
                } else {
                    validationBadge.className = 'status-badge state-unsolvable';
                    validationBadge.innerHTML = '<i class="fa-solid fa-circle-xmark"></i> Unsolvable';
                }
            }

            renderCandidates();
        }

        function renderCandidates() {
            table.querySelectorAll('.candidates-grid').forEach(g => g.remove());
            if (!showCandidates) return;

            setGridConfig(size);
            const board = getBoardString().split('');
            const candidates = SudokuEngine.getAllCandidates(board);
            const tds = table.querySelectorAll('td');

            tds.forEach((td, i) => {
                if (td.innerText === '') {
                    const grid = document.createElement('div');
                    grid.className = 'candidates-grid';

                    const itemCands = candidates[i];
                    itemCands.forEach(digit => {
                        const span = document.createElement('span');
                        span.className = 'candidate-num';
                        span.innerText = digit;
                        grid.appendChild(span);
                    });
                    td.appendChild(grid);
                }
            });
        }

        function triggerGameOver() {
            table.querySelectorAll('td').forEach(td => td.setAttribute('contenteditable', 'false'));
            document.getElementById('modal-gameover').classList.add('active');
        }

        btnAIWatch.addEventListener('click', () => {
            const boardStr = getBoardString();
            setGridConfig(size);
            const res = SudokuEngine.solveSudokuWithSteps(boardStr);

            if (!res.solution) {
                alert("Unsolvable grid. Adjust numbers to resolve conflicts before running the AI solver.");
                return;
            }

            isAiSolving = true;
            disableGridInputs();
            btnAIWatch.style.display = 'none';
            aiRunControls.style.display = 'flex';
            btnAIPause.style.display = 'inline-flex';
            btnAIResume.style.display = 'none';
            btnAIInstant.disabled = true;
            btnClear.disabled = true;

            logReasoning(consoleLog, "success", `Starting backtracking visualization (${res.steps.length} steps computed).`);

            const tds = Array.from(table.querySelectorAll('td'));

            AI_stepper.init(res.steps, 
                (step, idx) => {
                    const cellTd = tds[step.index];
                    tds.forEach(t => t.classList.remove('cell-selected'));
                    cellTd.classList.add('cell-selected');

                    const r = Math.floor(step.index / size) + 1;
                    const c = (step.index % size) + 1;

                    if (step.type === 'try') {
                        cellTd.innerText = step.value;
                        cellTd.className = cellTd.className.replace(/\b(error|trying|success)\b/g, '');
                        cellTd.classList.add('trying');
                        logReasoning(consoleLog, "try", `[Step ${idx + 1}] Trying '${step.value}' at Row ${r} Col ${c}. Candidates: [${step.choices.join(', ')}]`);
                    } else if (step.type === 'backtrack') {
                        cellTd.innerText = '';
                        cellTd.className = cellTd.className.replace(/\b(error|trying|success)\b/g, '');
                        cellTd.classList.add('error');
                        logReasoning(consoleLog, "backtrack", `[Step ${idx + 1}] Backtracking at Row ${r} Col ${c}. Cleared digit.`);
                    } else if (step.type === 'no-choices') {
                        cellTd.className = cellTd.className.replace(/\b(error|trying|success)\b/g, '');
                        cellTd.classList.add('error');
                        logReasoning(consoleLog, "no-choices", `[Step ${idx + 1}] Conflict state at Row ${r} Col ${c}: No candidates fit.`);
                    }

                    updateStatsUI();
                },
                () => {
                    tds.forEach(t => {
                        t.classList.remove('cell-selected', 'trying', 'error');
                        if (t.innerText !== '') t.classList.add('success');
                    });
                    updateStatsUI();
                    stopAI();
                    showSuccess("AI Sandbox backtracking visualization completed successfully!");
                }
            );

            AI_stepper.setSpeed(speedDelays[aiSpeed]);
            AI_stepper.play();
        });

        btnAIPause.addEventListener('click', () => {
            AI_stepper.pause();
            btnAIPause.style.display = 'none';
            btnAIResume.style.display = 'inline-flex';
            logReasoning(consoleLog, "no-choices", "AI Solving paused by user.");
        });

        btnAIResume.addEventListener('click', () => {
            btnAIResume.style.display = 'none';
            btnAIPause.style.display = 'inline-flex';
            logReasoning(consoleLog, "success", "AI Solving resumed.");
            AI_stepper.play();
        });

        btnAIInstant.addEventListener('click', () => {
            const boardStr = getBoardString();
            setGridConfig(size);
            const solution = SudokuEngine.solveSudoku(boardStr);

            if (solution) {
                const tds = Array.from(table.querySelectorAll('td'));
                solution.split('').forEach((char, i) => {
                    if (tds[i].innerText === '') {
                        tds[i].innerText = char;
                        tds[i].classList.add('success');
                    }
                });
                updateStatsUI();
                logReasoning(consoleLog, "success", "AI solved the grid instantly.");
                showSuccess("Custom grid solved instantly by the AI engine!");
            } else {
                alert("Unsolvable grid. Adjust custom values before solving.");
            }
        });

        btnClear.addEventListener('click', () => {
            init();
        });

        function disableGridInputs() {
            table.querySelectorAll('td').forEach(td => td.setAttribute('contenteditable', 'false'));
        }

        function stopAI() {
            AI_stepper.pause();
            isAiSolving = false;
            resetControlButtons();
            table.querySelectorAll('td').forEach(td => {
                if (!td.classList.contains('fixed')) td.setAttribute('contenteditable', 'true');
            });
        }

        function resetControlButtons() {
            btnAIWatch.style.display = 'inline-flex';
            aiRunControls.style.display = 'none';
            btnAIInstant.disabled = false;
            btnClear.disabled = false;
        }

        return { init, stopAI };
    })();

    // ─────────────────────────────────────────────────────────────────────────
    // PUZZLE LIBRARY MODE CONTROLLER
    // ─────────────────────────────────────────────────────────────────────────
    const PuzzleLibrary = (function () {
        let activeDifficulty = 'easy';
        let currentPuzzle = null;
        let size = 9;

        let mistakes = 0;
        let secondsElapsed = 0;
        let timerId = null;
        let undoStack = [];
        let redoStack = [];
        let hintCount = 3;
        let showCandidates = false;

        let isAiSolving = false;
        let aiSpeed = 'normal';
        const speedDelays = { slow: 800, normal: 300, fast: 80, instant: 0 };

        const table = document.getElementById('library-board');
        const timerText = document.getElementById('library-timer');
        const mistakesLabel = document.getElementById('library-mistakes');
        const completionLabel = document.getElementById('library-completion');
        const infoBadge = document.getElementById('library-info-badge');
        const progressBar = document.getElementById('library-progress-bar');
        const catalogList = document.getElementById('library-puzzle-list');
        const consoleLog = document.getElementById('library-reasoning-log');
        const candidatesToggle = document.getElementById('library-candidates-toggle');

        const btnUndo = document.getElementById('btn-library-undo');
        const btnRedo = document.getElementById('btn-library-redo');
        const btnHint = document.getElementById('btn-library-hint');
        const labelHintBadge = document.getElementById('library-hint-count');
        const btnValidate = document.getElementById('btn-library-validate');
        const btnReset = document.getElementById('btn-library-reset');

        const btnAIWatch = document.getElementById('btn-library-ai-watch');
        const aiRunControls = document.getElementById('library-ai-run-controls');
        const btnAIPause = document.getElementById('btn-library-ai-pause');
        const btnAIResume = document.getElementById('btn-library-ai-resume');
        const btnAIInstant = document.getElementById('btn-library-ai-instant');

        function init() {
            activeDifficulty = document.querySelector('.diff-picker-btn.active')?.dataset.diff || 'easy';
            size = parseInt(document.querySelector('.lib-size-btn.active')?.dataset.size || 9);
            isAiSolving = false;
            stopTimer();
            resetControlButtons();
            populateCatalogList();
            clearReasoning(consoleLog, "Select a puzzle and start the AI solver to view the engine's backtracking steps.");
            
            const firstCard = catalogList.querySelector('.puzzle-list-card');
            if (firstCard) firstCard.click();
        }

        document.querySelectorAll('.lib-size-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                if (isAiSolving) stopAI();
                document.querySelectorAll('.lib-size-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                size = parseInt(btn.dataset.size);
                init();
            });
        });

        document.querySelectorAll('.diff-picker-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                if (isAiSolving) stopAI();
                document.querySelectorAll('.diff-picker-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                activeDifficulty = btn.dataset.diff;
                init();
            });
        });

        document.querySelectorAll('.speed-select-btn-lib').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.speed-select-btn-lib').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                aiSpeed = btn.dataset.speed;
                AI_stepper.setSpeed(speedDelays[aiSpeed]);
            });
        });

        candidatesToggle.addEventListener('change', (e) => {
            showCandidates = e.target.checked;
            renderCandidates();
        });

        function populateCatalogList() {
            catalogList.innerHTML = '';
            const listData = (PuzzleLibraryData[size] && PuzzleLibraryData[size][activeDifficulty]) || [];

            listData.forEach(p => {
                const card = document.createElement('div');
                card.className = 'puzzle-list-card';
                card.dataset.id = p.id;

                const solvedKey = `puzzle_${p.id}_completed`;
                const isCompleted = localStorage.getItem(solvedKey) === 'true';
                if (isCompleted) card.classList.add('completed');

                card.innerHTML = `
                    <div class="puzzle-card-info">
                        <h4>${p.name}</h4>
                        <span>${size}×${size} Grid</span>
                    </div>
                    <div class="puzzle-card-status">
                        ${isCompleted ? '<i class="fa-solid fa-circle-check"></i> Solved' : '<i class="fa-regular fa-circle"></i> Play'}
                    </div>
                `;

                card.addEventListener('click', () => {
                    if (isAiSolving) stopAI();
                    catalogList.querySelectorAll('.puzzle-list-card').forEach(c => c.classList.remove('active'));
                    card.classList.add('active');
                    loadPuzzle(p);
                });

                catalogList.appendChild(card);
            });
        }

        function loadPuzzle(puzzle) {
            currentPuzzle = puzzle;
            size = Math.sqrt(puzzle.grid.length);
            mistakes = 0;
            undoStack = [];
            redoStack = [];
            hintCount = 3;

            setGridConfig(size);
            infoBadge.innerText = `${puzzle.name} (${activeDifficulty.toUpperCase()})`;
            labelHintBadge.innerText = hintCount;
            
            table.innerHTML = '';
            table.setAttribute('data-grid-size', size);
            const config = getBoxConfig(size);

            const cells = puzzle.grid.split('');
            for (let r = 0; r < size; r++) {
                const tr = document.createElement('tr');
                for (let c = 0; c < size; c++) {
                    const td = document.createElement('td');
                    const index = r * size + c;
                    td.dataset.index = index;

                    if (r > 0 && r % config.rows === 0) td.classList.add('border-top-thick');
                    if (c > 0 && c % config.cols === 0) td.classList.add('border-left-thick');

                    if (cells[index] !== '-') {
                        td.innerText = cells[index];
                        td.classList.add('fixed');
                    } else {
                        td.setAttribute('contenteditable', 'true');
                        td.addEventListener('input', handleCellInput);
                    }

                    bindCellHighlight(td, table, size);
                    bindArrowNavigation(td, table, size);

                    tr.appendChild(td);
                }
                table.appendChild(tr);
            }

            clearReasoning(consoleLog, "Select a puzzle and start the AI solver to view the engine's backtracking steps.");
            resetTimer();
            startTimer();
            updateStatsUI();
            resetControlButtons();
        }

        function getBoardString() {
            return Array.from(table.querySelectorAll('td')).map(td => td.innerText || '-').join('');
        }

        function handleCellInput(e) {
            if (isAiSolving) {
                e.target.innerText = '';
                return;
            }

            const td = e.target;
            const text = td.innerText;
            const index = parseInt(td.dataset.index);
            const row = Math.floor(index / size) + 1;
            const col = (index % size) + 1;

            td.classList.remove('error', 'success');
            const oldVal = td.getAttribute('data-prev-value') || '';

            if (text.length > 0) {
                const char = text[text.length - 1].toUpperCase();
                const validPattern = /^[1-9]$/;

                if (validPattern.test(char)) {
                    td.innerText = char;

                    setGridConfig(size);
                    const solvedBoard = SudokuEngine.solveSudoku(currentPuzzle.grid);

                    if (solvedBoard) {
                        const correctVal = solvedBoard[index];
                        if (char !== correctVal) {
                            mistakes++;
                            td.classList.add('error');
                            logReasoning(consoleLog, "no-choices", `[Mistake #${mistakes}] Cell Row ${row} Col ${col}: Entered '${char}' but correct is '${correctVal}'`);
                        } else {
                            td.classList.remove('error');
                            logReasoning(consoleLog, "try", `[Correct Move] Cell Row ${row} Col ${col} is '${char}'.`);
                        }
                    }

                    undoStack.push({ index, prevVal: oldVal, newVal: char });
                    redoStack = [];
                } else {
                    td.innerText = '';
                }
            } else {
                undoStack.push({ index, prevVal: oldVal, newVal: '' });
                redoStack = [];
                logReasoning(consoleLog, "backtrack", `Cleared cell at Row ${row} Col ${col}.`);
            }

            td.setAttribute('data-prev-value', td.innerText);
            updateStatsUI();

            const range = document.createRange();
            const sel = window.getSelection();
            if (td.childNodes.length > 0) {
                range.setStart(td.childNodes[0], td.innerText.length);
                range.collapse(true);
                sel.removeAllRanges();
                sel.addRange(range);
            }
        }

        function updateStatsUI() {
            const tds = Array.from(table.querySelectorAll('td'));
            const filled = tds.filter(td => td.innerText !== '').length;
            const total = size * size;
            const percentage = Math.round((filled / total) * 100);

            mistakesLabel.innerText = mistakes;
            completionLabel.innerText = `${percentage}%`;
            progressBar.style.width = `${percentage}%`;

            renderCandidates();

            if (filled === total && mistakes === 0) {
                setGridConfig(size);
                const solvedBoard = SudokuEngine.solveSudoku(currentPuzzle.grid);
                if (getBoardString() === solvedBoard) {
                    stopTimer();
                    const key = `puzzle_${currentPuzzle.id}_completed`;
                    localStorage.setItem(key, "true");
                    
                    const activeCard = catalogList.querySelector('.puzzle-list-card.active');
                    if (activeCard) {
                        activeCard.classList.add('completed');
                        const statusCol = activeCard.querySelector('.puzzle-card-status');
                        if (statusCol) statusCol.innerHTML = '<i class="fa-solid fa-circle-check"></i> Solved';
                    }

                    showSuccess(`You successfully completed "${currentPuzzle.name}"! Time: ${timerText.innerText}, Mistakes: ${mistakes}`);
                }
            }
        }

        function renderCandidates() {
            table.querySelectorAll('.candidates-grid').forEach(g => g.remove());
            if (!showCandidates) return;

            setGridConfig(size);
            const board = getBoardString().split('');
            const candidates = SudokuEngine.getAllCandidates(board);
            const tds = table.querySelectorAll('td');

            tds.forEach((td, i) => {
                if (td.innerText === '' && !td.classList.contains('fixed')) {
                    const grid = document.createElement('div');
                    grid.className = 'candidates-grid';

                    const itemCands = candidates[i];
                    itemCands.forEach(digit => {
                        const span = document.createElement('span');
                        span.className = 'candidate-num';
                        span.innerText = digit;
                        grid.appendChild(span);
                    });
                    td.appendChild(grid);
                }
            });
        }

        function startTimer() {
            timerId = setInterval(() => {
                secondsElapsed++;
                const m = String(Math.floor(secondsElapsed / 60)).padStart(2, '0');
                const s = String(secondsElapsed % 60).padStart(2, '0');
                timerText.innerText = `${m}:${s}`;
            }, 1000);
        }

        function stopTimer() {
            if (timerId) {
                clearInterval(timerId);
                timerId = null;
            }
        }

        function resetTimer() {
            stopTimer();
            secondsElapsed = 0;
            timerText.innerText = '00:00';
        }

        btnUndo.addEventListener('click', () => {
            if (undoStack.length === 0 || isAiSolving) return;
            const step = undoStack.pop();
            redoStack.push(step);

            const td = table.querySelector(`td[data-index="${step.index}"]`);
            td.innerText = step.prevVal;
            td.classList.remove('error');
            td.removeAttribute('data-prev-value');
            if (step.prevVal) td.setAttribute('data-prev-value', step.prevVal);

            updateStatsUI();
        });

        btnRedo.addEventListener('click', () => {
            if (redoStack.length === 0 || isAiSolving) return;
            const step = redoStack.pop();
            undoStack.push(step);

            const td = table.querySelector(`td[data-index="${step.index}"]`);
            td.innerText = step.newVal;
            td.setAttribute('data-prev-value', step.newVal);

            updateStatsUI();
        });

        btnHint.addEventListener('click', () => {
            if (hintCount <= 0 || isAiSolving || !currentPuzzle) return;

            setGridConfig(size);
            const solvedBoard = SudokuEngine.solveSudoku(currentPuzzle.grid);
            if (!solvedBoard) return;

            const boardStr = getBoardString();
            const hint = SudokuEngine.getHint(boardStr, solvedBoard);

            if (hint) {
                const td = table.querySelector(`td[data-index="${hint.index}"]`);
                td.innerText = hint.value;
                td.classList.add('success');
                td.setAttribute('data-prev-value', hint.value);
                setTimeout(() => td.classList.remove('success'), 1200);

                hintCount--;
                labelHintBadge.innerText = hintCount;
                logReasoning(consoleLog, "success", `[Hint Used] Placed correct value '${hint.value}' in Row ${Math.floor(hint.index/size)+1} Col ${(hint.index%size)+1}`);
                
                undoStack.push({ index: hint.index, prevVal: boardStr[hint.index] === '-' ? '' : boardStr[hint.index], newVal: hint.value });
                updateStatsUI();
            }
        });

        btnValidate.addEventListener('click', () => {
            if (isAiSolving || !currentPuzzle) return;
            const board = getBoardString();
            const conflicts = SudokuEngine.getAllConflicts(board);

            if (conflicts.size > 0) {
                alert(`Validity Check: Found ${conflicts.size} conflicting tiles highlighted on the board.`);
            } else {
                setGridConfig(size);
                const hasSolution = SudokuEngine.countSolutions(board, 1) > 0;
                if (hasSolution) {
                    alert("Validity Check: Grid is fully valid and solvable!");
                } else {
                    alert("Validity Check: No conflicting numbers, but grid state leads to a deadlock. Use undo to retry.");
                }
            }
        });

        btnReset.addEventListener('click', () => {
            if (currentPuzzle) loadPuzzle(currentPuzzle);
        });

        btnAIWatch.addEventListener('click', () => {
            if (!currentPuzzle) return;
            const boardStr = getBoardString();
            setGridConfig(size);
            const res = SudokuEngine.solveSudokuWithSteps(boardStr);

            if (!res.solution) {
                alert("Unsolvable grid. Adjust moves to resolve conflicts before running the AI solver.");
                return;
            }

            isAiSolving = true;
            stopTimer();
            disableGridInputs();
            btnAIWatch.style.display = 'none';
            aiRunControls.style.display = 'flex';
            btnAIPause.style.display = 'inline-flex';
            btnAIResume.style.display = 'none';
            btnAIInstant.disabled = true;

            logReasoning(consoleLog, "success", `Starting library solver visualization (${res.steps.length} steps computed).`);

            const tds = Array.from(table.querySelectorAll('td'));

            AI_stepper.init(res.steps,
                (step, idx) => {
                    const cellTd = tds[step.index];
                    tds.forEach(t => t.classList.remove('cell-selected'));
                    cellTd.classList.add('cell-selected');

                    const r = Math.floor(step.index / size) + 1;
                    const c = (step.index % size) + 1;

                    if (step.type === 'try') {
                        cellTd.innerText = step.value;
                        cellTd.className = cellTd.className.replace(/\b(error|trying|success)\b/g, '');
                        cellTd.classList.add('trying');
                        logReasoning(consoleLog, "try", `[Step ${idx + 1}] Trying '${step.value}' at Row ${r} Col ${c}. Candidates: [${step.choices.join(', ')}]`);
                    } else if (step.type === 'backtrack') {
                        cellTd.innerText = '';
                        cellTd.className = cellTd.className.replace(/\b(error|trying|success)\b/g, '');
                        cellTd.classList.add('error');
                        logReasoning(consoleLog, "backtrack", `[Step ${idx + 1}] Backtracking at Row ${r} Col ${c}. Cleared digit.`);
                    } else if (step.type === 'no-choices') {
                        cellTd.className = cellTd.className.replace(/\b(error|trying|success)\b/g, '');
                        cellTd.classList.add('error');
                        logReasoning(consoleLog, "no-choices", `[Step ${idx + 1}] Conflict state at Row ${r} Col ${c}: No candidates fit.`);
                    }

                    updateStatsUI();
                },
                () => {
                    tds.forEach(t => {
                        t.classList.remove('cell-selected', 'trying', 'error');
                        if (t.innerText !== '' && !t.classList.contains('fixed')) t.classList.add('success');
                    });
                    updateStatsUI();
                    stopAI();
                    showSuccess(`AI Solver successfully resolved "${currentPuzzle.name}"!`);
                }
            );

            AI_stepper.setSpeed(speedDelays[aiSpeed]);
            AI_stepper.play();
        });

        btnAIPause.addEventListener('click', () => {
            AI_stepper.pause();
            btnAIPause.style.display = 'none';
            btnAIResume.style.display = 'inline-flex';
            logReasoning(consoleLog, "no-choices", "AI Solving paused by user.");
        });

        btnAIResume.addEventListener('click', () => {
            btnAIResume.style.display = 'none';
            btnAIPause.style.display = 'inline-flex';
            logReasoning(consoleLog, "success", "AI Solving resumed.");
            AI_stepper.play();
        });

        btnAIInstant.addEventListener('click', () => {
            if (!currentPuzzle) return;
            const boardStr = getBoardString();
            setGridConfig(size);
            const solution = SudokuEngine.solveSudoku(boardStr);

            if (solution) {
                const tds = Array.from(table.querySelectorAll('td'));
                solution.split('').forEach((char, i) => {
                    if (tds[i].innerText === '') {
                        tds[i].innerText = char;
                        tds[i].classList.add('success');
                    }
                });
                updateStatsUI();
                logReasoning(consoleLog, "success", "AI solved the grid instantly.");
                showSuccess(`AI solved "${currentPuzzle.name}" instantly!`);
            } else {
                alert("Unsolvable grid. Adjust board state before solving.");
            }
        });

        function disableGridInputs() {
            table.querySelectorAll('td').forEach(td => td.setAttribute('contenteditable', 'false'));
        }

        function stopAI() {
            AI_stepper.pause();
            isAiSolving = false;
            resetControlButtons();
            table.querySelectorAll('td').forEach(td => {
                if (!td.classList.contains('fixed')) td.setAttribute('contenteditable', 'true');
            });
            startTimer();
        }

        function resetControlButtons() {
            btnAIWatch.style.display = 'inline-flex';
            aiRunControls.style.display = 'none';
            btnAIInstant.disabled = false;
        }

        return { init, stopAI };
    })();

    // ─────────────────────────────────────────────────────────────────────────
    // GLOBAL SUCCESS & GAME OVER POPUPS
    // ─────────────────────────────────────────────────────────────────────────
    const modalSuccess = document.getElementById('modal-success');
    const labelSuccessMsg = document.getElementById('modal-success-message');
    const labelSuccessStats = document.getElementById('modal-success-stats');

    function showSuccess(message) {
        labelSuccessMsg.innerText = message;
        
        const activeTab = document.querySelector('.nav-tab.active')?.dataset.tab;
        if (activeTab === 'library') {
            const timerVal = document.getElementById('library-timer').innerText;
            const mistakeVal = document.getElementById('library-mistakes').innerText;
            labelSuccessStats.style.display = 'grid';
            labelSuccessStats.innerHTML = `
                <div style="display:flex; flex-direction:column; padding: 4px;">
                    <span style="font-size:0.6rem; color:var(--text-muted); text-transform:uppercase;">Time Taken</span>
                    <span style="font-family:var(--font-heading); font-size:1.1rem; font-weight:700; color:var(--text-primary);">${timerVal}</span>
                </div>
                <div style="display:flex; flex-direction:column; padding: 4px;">
                    <span style="font-size:0.6rem; color:var(--text-muted); text-transform:uppercase;">Mistakes Made</span>
                    <span style="font-family:var(--font-heading); font-size:1.1rem; font-weight:700; color:var(--text-primary);">${mistakeVal}</span>
                </div>
            `;
        } else {
            labelSuccessStats.style.display = 'none';
        }

        modalSuccess.classList.add('active');
        triggerCelebrationConfetti();
    }

    document.getElementById('btn-modal-success-close').addEventListener('click', () => {
        modalSuccess.classList.remove('active');
    });

    document.getElementById('btn-modal-gameover-restart').addEventListener('click', () => {
        document.getElementById('modal-gameover').classList.remove('active');
        CustomSandbox.init();
    });

    document.getElementById('btn-modal-gameover-solve').addEventListener('click', () => {
        document.getElementById('modal-gameover').classList.remove('active');
        document.getElementById('btn-custom-ai-watch').click();
    });

    function triggerCelebrationConfetti() {
        if (typeof confetti !== 'undefined') {
            const duration = 2.5 * 1000;
            const end = Date.now() + duration;
            const rnd = (min, max) => Math.random() * (max - min) + min;

            const interval = setInterval(() => {
                if (Date.now() > end) return clearInterval(interval);
                confetti({ startVelocity: 30, spread: 360, ticks: 60, zIndex: 1100, particleCount: 30, origin: { x: rnd(0.1, 0.4), y: Math.random() - 0.2 } });
                confetti({ startVelocity: 30, spread: 360, ticks: 60, zIndex: 1100, particleCount: 30, origin: { x: rnd(0.6, 0.9), y: Math.random() - 0.2 } });
            }, 200);
        }
    }

    CustomSandbox.init();
});
