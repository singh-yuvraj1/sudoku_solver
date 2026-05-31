"use strict";

console.log("Yuvraj Sudoku Solver Initialized");

// =============================================
// GRID CONFIGURATION (mutable per grid size)
// =============================================

let GRID_SIZE  = 9;
let BOX_ROWS   = 3;
let BOX_COLS   = 3;
let TOTAL_CELLS = 81;
let VALID_DIGITS = ['1','2','3','4','5','6','7','8','9'];

function setGridConfig(size) {
    GRID_SIZE   = size;
    TOTAL_CELLS = size * size;
    if (size === 4) { BOX_ROWS = 2; BOX_COLS = 2; }
    else if (size === 6) { BOX_ROWS = 2; BOX_COLS = 3; }
    else             { BOX_ROWS = 3; BOX_COLS = 3; }
    VALID_DIGITS = Array.from({ length: size }, (_, i) => String(i + 1));
}

// =============================================
// SAMPLE 9×9 BOARDS
// =============================================

const EASY_BOARD   = "1-58-2----9--764-52--4--819-19--73-6762-83-9-----61-5---76---3-43--2-5-16--3-89--";
const MEDIUM_BOARD = "-3-5--8-45-42---1---8--9---79-8-61-3-----54---5------78-----7-2---7-46--61-3--5--";
const HARD_BOARD   = "8----------36------7--9-2---5---7-------457-----1---3---1----68--85---1--9----4--";

// =============================================
// SUDOKU SOLVER MODULE
// =============================================

const SudokuSolver = (function () {

    // ---------- Public API ----------

    function solveSudoku(boardString) {
        const boardArray = boardString.split('');
        if (!isBoardValid(boardArray)) return false;
        return solveRecursively(boardString);
    }

    function solveAndPrint(boardString) {
        const solved = solveSudoku(boardString);
        if (solved) console.log(convertBoardToString(solved.split('')));
        return solved;
    }

    // ---------- Core Backtracking ----------

    function solveRecursively(boardString) {
        const boardArray = boardString.split('');
        if (isBoardSolved(boardArray)) return boardArray.join('');

        const nextCell = getNextEmptyCell(boardArray);
        if (!nextCell) return false;

        const { index: emptyCellIndex, choices: possibleValues } = nextCell;

        for (let i = 0; i < possibleValues.length; i++) {
            boardArray[emptyCellIndex] = possibleValues[i];

            if (window.solverSteps) {
                window.solverSteps.push({ index: emptyCellIndex, value: possibleValues[i] });
            }

            const solution = solveRecursively(boardArray.join(''));
            if (solution) return solution;
        }

        boardArray[emptyCellIndex] = '-';
        if (window.solverSteps) {
            window.solverSteps.push({ index: emptyCellIndex, value: '' });
        }

        return false;
    }

    // ---------- Validation ----------

    function isBoardSolved(boardArray) {
        return boardArray.every(cell => cell !== '-');
    }

    function isBoardValid(boardArray) {
        return validateAllRows(boardArray) &&
               validateAllColumns(boardArray) &&
               validateAllBoxes(boardArray);
    }

    function getNextEmptyCell(boardArray) {
        for (let i = 0; i < boardArray.length; i++) {
            if (boardArray[i] === '-') {
                const used = getRelatedValues(boardArray, i);
                const choices = VALID_DIGITS.filter(d => !used.includes(d));
                return { index: i, choices };
            }
        }
    }

    // ---------- Board Helpers ----------

    function getRelatedValues(boardArray, cellIndex) {
        return getRow(boardArray, cellIndex)
            .concat(getColumn(boardArray, cellIndex))
            .concat(getBox(boardArray, cellIndex));
    }

    function getRow(boardArray, cellIndex) {
        const rowStart = Math.floor(cellIndex / GRID_SIZE) * GRID_SIZE;
        return boardArray.slice(rowStart, rowStart + GRID_SIZE);
    }

    function getColumn(boardArray, cellIndex) {
        const colStart = cellIndex % GRID_SIZE;
        return Array.from({ length: GRID_SIZE }, (_, i) => boardArray[colStart + i * GRID_SIZE]);
    }

    function getBox(boardArray, cellIndex) {
        const col    = cellIndex % GRID_SIZE;
        const row    = Math.floor(cellIndex / GRID_SIZE);
        const startCol = Math.floor(col / BOX_COLS) * BOX_COLS;
        const startRow = Math.floor(row / BOX_ROWS) * BOX_ROWS;

        const cells = [];
        for (let r = 0; r < BOX_ROWS; r++) {
            for (let c = 0; c < BOX_COLS; c++) {
                cells.push(boardArray[(startRow + r) * GRID_SIZE + (startCol + c)]);
            }
        }
        return cells;
    }

    // ---------- Row / Column / Box Validation ----------

    function validateAllRows(boardArray) {
        return Array.from({ length: GRID_SIZE }, (_, i) => i * GRID_SIZE)
            .every(idx => isCollectionValid(getRow(boardArray, idx)));
    }

    function validateAllColumns(boardArray) {
        return Array.from({ length: GRID_SIZE }, (_, i) => i)
            .every(idx => isCollectionValid(getColumn(boardArray, idx)));
    }

    function validateAllBoxes(boardArray) {
        const startIndices = [];
        for (let br = 0; br < GRID_SIZE / BOX_ROWS; br++) {
            for (let bc = 0; bc < GRID_SIZE / BOX_COLS; bc++) {
                startIndices.push(br * BOX_ROWS * GRID_SIZE + bc * BOX_COLS);
            }
        }
        return startIndices.every(idx => isCollectionValid(getBox(boardArray, idx)));
    }

    function isCollectionValid(collection) {
        const seen = {};
        for (const cell of collection) {
            if (cell !== '-') {
                if (seen[cell]) return false;
                seen[cell] = true;
            }
        }
        return true;
    }

    function convertBoardToString(boardArray) {
        return Array.from({ length: GRID_SIZE }, (_, i) => getRow(boardArray, i * GRID_SIZE).join(' ')).join('\n');
    }

    return {
        solveSudoku,
        solveAndPrint,
        solveRecursively,
        isBoardSolved,
        isBoardValid,
        getNextEmptyCell,
        getRelatedValues,
        validateAllRows,
        validateAllColumns,
        validateAllBoxes,
        getRow,
        getColumn,
        getBox,
        isCollectionValid,
        convertBoardToString
    };
})();

// =============================================
// UI / APP LOGIC
// =============================================

document.addEventListener('DOMContentLoaded', () => {

    // --- State ---
    let timerInterval  = null;
    let secondsElapsed = 0;
    let movesMade      = 0;
    let isSolving      = false;
    let currentSpeed   = 'normal';
    const speedDelays  = { slow: 150, normal: 50, fast: 5 };

    // --- DOM refs that never change ---
    const statTime       = document.getElementById('stat-time');
    const statMoves      = document.getElementById('stat-moves');
    const statCompletion = document.getElementById('stat-completion');
    const statDifficulty = document.getElementById('stat-difficulty');
    const statFilled     = document.getElementById('stat-filled');
    const statEmpty      = document.getElementById('stat-empty');
    const statusText     = document.getElementById('status-text');
    const progressBar    = document.getElementById('progress-bar');
    const themeToggle    = document.getElementById('theme-toggle');
    const successOverlay = document.getElementById('success-overlay');
    const btnCloseModal  = document.getElementById('btn-close-modal');
    const speedBtns      = document.querySelectorAll('.speed-btn');
    const sudokuTable    = document.getElementById('sudoku-board');

    // Board-cell NodeList — rebuilt whenever the board is regenerated
    let boardTds = [];

    // =========================================
    // BOARD RENDERING
    // =========================================

    function renderBoard(size) {
        setGridConfig(size);
        sudokuTable.innerHTML = '';
        sudokuTable.setAttribute('data-grid-size', size);

        // Colgroups — one per box-column band
        const numColGroups = GRID_SIZE / BOX_COLS;
        for (let cg = 0; cg < numColGroups; cg++) {
            const colgroup = document.createElement('colgroup');
            for (let c = 0; c < BOX_COLS; c++) colgroup.appendChild(document.createElement('col'));
            sudokuTable.appendChild(colgroup);
        }

        // Tbodies — one per box-row band
        const numTbodies = GRID_SIZE / BOX_ROWS;
        for (let tb = 0; tb < numTbodies; tb++) {
            const tbody = document.createElement('tbody');
            for (let r = 0; r < BOX_ROWS; r++) {
                const tr = document.createElement('tr');
                for (let c = 0; c < GRID_SIZE; c++) tr.appendChild(document.createElement('td'));
                tbody.appendChild(tr);
            }
            sudokuTable.appendChild(tbody);
        }

        // Refresh live NodeList
        boardTds = Array.from(sudokuTable.querySelectorAll('td'));
        initBoardCells();
    }

    // =========================================
    // CELL INITIALISATION
    // =========================================

    function initBoardCells() {
        boardTds.forEach((td, index) => {
            td.setAttribute('contenteditable', 'true');
            td.dataset.index = index;
            td.addEventListener('mouseenter', () => highlightRelated(index));
            td.addEventListener('mouseleave', clearHighlight);
            td.addEventListener('input', handleInput);
            td.addEventListener('focus', () => { if (!isSolving) td.classList.add('active'); });
            td.addEventListener('blur',  () => td.classList.remove('active'));
        });
    }

    // =========================================
    // INPUT HANDLING
    // =========================================

    function handleInput(e) {
        if (isSolving) { e.target.innerText = ''; return; }

        const td   = e.target;
        const text = td.innerText;
        const maxDigit = String(GRID_SIZE);

        if (text.length > 0) {
            const char = text[text.length - 1];
            const validPattern = new RegExp(`^[1-${maxDigit}]$`);
            if (validPattern.test(char)) {
                td.innerText = char;
                movesMade++;
                statMoves.innerText = movesMade;
                startTimer();
                checkErrors(td);
            } else {
                td.innerText = '';
            }
        }

        updateStats();
        // Restore caret to end
        const range = document.createRange();
        const sel   = window.getSelection();
        if (td.childNodes.length > 0) {
            range.setStart(td.childNodes[0], td.innerText.length);
            range.collapse(true);
            sel.removeAllRanges();
            sel.addRange(range);
        }
    }

    function checkErrors(td) {
        td.classList.remove('error');
        if (!td.innerText) return;
        if (!SudokuSolver.isBoardValid(getBoardString().split(''))) {
            td.classList.add('error');
            setTimeout(() => td.classList.remove('error'), 800);
        }
    }

    // =========================================
    // HIGHLIGHTING
    // =========================================

    function highlightRelated(index) {
        if (isSolving) return;
        const row    = Math.floor(index / GRID_SIZE);
        const col    = index % GRID_SIZE;
        const boxRow = Math.floor(row / BOX_ROWS);
        const boxCol = Math.floor(col / BOX_COLS);

        boardTds.forEach((td, i) => {
            const r  = Math.floor(i / GRID_SIZE);
            const c  = i % GRID_SIZE;
            const bR = Math.floor(r / BOX_ROWS);
            const bC = Math.floor(c / BOX_COLS);
            if (r === row || c === col || (bR === boxRow && bC === boxCol)) {
                td.classList.add('highlight');
            }
        });
    }

    function clearHighlight() {
        boardTds.forEach(td => td.classList.remove('highlight', 'active'));
    }

    // =========================================
    // STATS & TIMER
    // =========================================

    function updateStats() {
        let filled = boardTds.filter(td => td.innerText !== '').length;

        statFilled.innerText = filled;
        statEmpty.innerText  = TOTAL_CELLS - filled;

        const pct = Math.round((filled / TOTAL_CELLS) * 100);
        statCompletion.innerText  = pct + '%';
        progressBar.style.width   = pct + '%';

        if (filled === TOTAL_CELLS && !isSolving) checkWinCondition();
    }

    function startTimer() {
        if (!timerInterval && !isSolving) {
            timerInterval = setInterval(() => {
                secondsElapsed++;
                const m = String(Math.floor(secondsElapsed / 60)).padStart(2, '0');
                const s = String(secondsElapsed % 60).padStart(2, '0');
                statTime.innerText = `${m}:${s}`;
            }, 1000);
        }
    }

    function stopTimer()  { clearInterval(timerInterval); timerInterval = null; }

    function resetTimer() {
        stopTimer();
        secondsElapsed = 0;
        statTime.innerText  = '00:00';
        movesMade = 0;
        statMoves.innerText = '0';
    }

    // =========================================
    // BOARD CONTROLS
    // =========================================

    function loadBoard(boardString, diff) {
        resetBoard();
        statDifficulty.innerText = diff;
        boardString.split('').forEach((ch, i) => {
            if (ch !== '-') {
                boardTds[i].innerText = ch;
                boardTds[i].classList.add('fixed');
                boardTds[i].setAttribute('contenteditable', 'false');
            }
        });
        updateStats();
    }

    function resetBoard() {
        stopTimer();
        boardTds.forEach(td => {
            td.innerText = '';
            td.className = '';
            td.setAttribute('contenteditable', 'true');
        });
        resetTimer();
        updateStats();
        statusText.innerText     = 'Waiting...';
        statDifficulty.innerText = 'Custom';
    }

    function getBoardString() {
        return boardTds.map(td => td.innerText || '-').join('');
    }

    // =========================================
    // PRESET BUTTONS (9×9 only)
    // =========================================

    document.getElementById('btn-easy').addEventListener('click', () => {
        if (GRID_SIZE !== 9) { renderBoard(9); resetBoard(); }
        loadBoard(EASY_BOARD, 'Easy');
    });
    document.getElementById('btn-medium').addEventListener('click', () => {
        if (GRID_SIZE !== 9) { renderBoard(9); resetBoard(); }
        loadBoard(MEDIUM_BOARD, 'Medium');
    });
    document.getElementById('btn-hard').addEventListener('click', () => {
        if (GRID_SIZE !== 9) { renderBoard(9); resetBoard(); }
        loadBoard(HARD_BOARD, 'Hard');
    });
    document.getElementById('btn-random').addEventListener('click', () => {
        if (GRID_SIZE !== 9) { renderBoard(9); resetBoard(); }
        const boards = [EASY_BOARD, MEDIUM_BOARD, HARD_BOARD];
        const diffs  = ['Easy', 'Medium', 'Hard'];
        const r = Math.floor(Math.random() * 3);
        loadBoard(boards[r], diffs[r]);
    });

    document.getElementById('btn-clear').addEventListener('click', resetBoard);

    // =========================================
    // CUSTOM BOARD SIZE BUTTONS
    // =========================================

    document.querySelectorAll('.custom-size-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.custom-size-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const size = parseInt(btn.dataset.size);
            renderBoard(size);
            resetBoard();
            statusText.innerText     = `${size}×${size} board ready — fill it in!`;
            statDifficulty.innerText = `${size}×${size} Custom`;
        });
    });

    // =========================================
    // SOLVING
    // =========================================

    document.getElementById('btn-solve-instantly').addEventListener('click', () => {
        if (isSolving) return;
        window.solverSteps = [];
        const solution = SudokuSolver.solveSudoku(getBoardString());
        if (solution) {
            solution.split('').forEach((ch, i) => {
                if (boardTds[i].innerText === '') {
                    boardTds[i].innerText = ch;
                    boardTds[i].classList.add('success', 'solved-animation');
                }
            });
            updateStats();
            stopTimer();
            showSuccess();
        } else {
            alert('This board is unsolvable or invalid.');
        }
    });

    speedBtns.forEach(btn => {
        btn.addEventListener('click', e => {
            speedBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentSpeed = e.target.dataset.speed;
        });
    });

    document.getElementById('btn-auto-demo').addEventListener('click', async () => {
        if (isSolving) return;

        if (getBoardString() === '-'.repeat(TOTAL_CELLS)) {
            if (GRID_SIZE === 9) document.getElementById('btn-random').click();
            else { alert('Please fill in at least some cells first.'); return; }
        }

        window.solverSteps = [];
        statusText.innerText = 'AI is thinking...';
        const solution = SudokuSolver.solveSudoku(getBoardString());

        if (!solution) {
            statusText.innerText = 'Invalid/Unsolvable Board';
            alert('Cannot solve this board.');
            return;
        }

        isSolving = true;
        stopTimer();
        document.getElementById('btn-auto-demo').disabled        = true;
        document.getElementById('btn-solve-instantly').disabled   = true;
        document.getElementById('btn-clear').disabled             = true;
        statusText.innerText = 'Visualizing...';

        const steps = window.solverSteps;
        for (let i = 0; i < steps.length; i++) {
            if (!isSolving) break;
            const step = steps[i];
            const td   = boardTds[step.index];

            boardTds.forEach(t => t.classList.remove('active'));
            td.classList.add('active');
            td.innerText = step.value;

            if (step.value === '') {
                td.classList.add('error');
                setTimeout(() => td.classList.remove('error'), speedDelays[currentSpeed]);
            } else {
                td.classList.remove('error');
            }

            if (i % 5 === 0) updateStats();
            await sleep(speedDelays[currentSpeed]);
        }

        boardTds.forEach(t => t.classList.remove('active', 'error'));
        updateStats();
        isSolving = false;
        document.getElementById('btn-auto-demo').disabled        = false;
        document.getElementById('btn-solve-instantly').disabled   = false;
        document.getElementById('btn-clear').disabled             = false;
        showSuccess();
    });

    function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

    function checkWinCondition() {
        if (SudokuSolver.isBoardValid(getBoardString().split(''))) {
            showSuccess();
            stopTimer();
        }
    }

    function showSuccess() {
        statusText.innerText = 'Solved!';
        successOverlay.classList.add('active');
        triggerConfetti();
    }

    btnCloseModal.addEventListener('click', () => successOverlay.classList.remove('active'));

    function triggerConfetti() {
        if (typeof confetti === 'undefined') return;
        const duration   = 3000;
        const animEnd    = Date.now() + duration;
        const defaults   = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 };
        const rnd        = (min, max) => Math.random() * (max - min) + min;
        const iv = setInterval(() => {
            const left = animEnd - Date.now();
            if (left <= 0) return clearInterval(iv);
            const cnt = 50 * (left / duration);
            confetti({ ...defaults, particleCount: cnt, origin: { x: rnd(0.1, 0.3), y: Math.random() - 0.2 } });
            confetti({ ...defaults, particleCount: cnt, origin: { x: rnd(0.7, 0.9), y: Math.random() - 0.2 } });
        }, 250);
    }

    // =========================================
    // THEMING
    // =========================================

    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    themeToggle.addEventListener('click', () => {
        const cur      = document.documentElement.getAttribute('data-theme');
        const newTheme = cur === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });

    function updateThemeIcon(theme) {
        themeToggle.innerHTML = theme === 'dark'
            ? '<i class="fa-solid fa-sun"></i>'
            : '<i class="fa-solid fa-moon"></i>';
    }

    // =========================================
    // BOOT — render the default 9×9 board
    // =========================================

    renderBoard(9);
    updateStats();
    console.log("Created & Customized by Yuvraj Singh");
});