"use strict";

console.log("Yuvraj Sudoku Solver Initialized");

// Sample Sudoku Boards
const EASY_BOARD =
"1-58-2----9--764-52--4--819-19--73-6762-83-9-----61-5---76---3-43--2-5-16--3-89--";

const MEDIUM_BOARD =
"-3-5--8-45-42---1---8--9---79-8-61-3-----54---5------78-----7-2---7-46--61-3--5--";

const HARD_BOARD =
"8----------36------7--9-2---5---7-------457-----1---3---1----68--85---1--9----4--";

const TEST_MODE = true;

const SudokuSolver = (function (testMode) {

    let solverObject;

    // =========================
    // PUBLIC FUNCTIONS
    // =========================

    function solveSudoku(boardString) {

        const boardArray = boardString.split("");

        if (!isBoardValid(boardArray)) {
            return false;
        }

        return solveRecursively(boardString);
    }

    function solveAndPrint(boardString) {

        const solvedBoard = solveSudoku(boardString);

        if (solvedBoard) {
            console.log(convertBoardToString(solvedBoard.split("")));
        }

        return solvedBoard;
    }

    // =========================
    // CORE BACKTRACKING LOGIC
    // =========================

    function solveRecursively(boardString) {

        let boardArray = boardString.split("");

        if (isBoardSolved(boardArray)) {
            return boardArray.join("");
        }

        const nextCell = getNextEmptyCell(boardArray);

        if (!nextCell) {
            return false;
        }

        const emptyCellIndex = nextCell.index;
        const possibleValues = nextCell.choices;

        for (let i = 0; i < possibleValues.length; i++) {

            boardArray[emptyCellIndex] = possibleValues[i];
            
            if (window.solverSteps) {
                window.solverSteps.push({ index: emptyCellIndex, value: possibleValues[i] });
            }

            let solution = solveRecursively(boardArray.join(""));

            if (solution) {
                return solution;
            }
        }

        if (window.solverSteps) {
            window.solverSteps.push({ index: emptyCellIndex, value: "" });
        }

        return false;
    }

    // =========================
    // VALIDATION FUNCTIONS
    // =========================

    function isBoardSolved(boardArray) {

        for (let i = 0; i < boardArray.length; i++) {

            if (boardArray[i] === "-") {
                return false;
            }
        }

        return true;
    }

    function isBoardValid(boardArray) {

        return (
            validateAllRows(boardArray) &&
            validateAllColumns(boardArray) &&
            validateAllBoxes(boardArray)
        );
    }

    function getNextEmptyCell(boardArray) {

        for (let i = 0; i < boardArray.length; i++) {

            if (boardArray[i] === "-") {

                const usedNumbers = getRelatedValues(boardArray, i);

                const availableChoices =
                    ["1","2","3","4","5","6","7","8","9"]
                    .filter(function(number) {

                        return usedNumbers.indexOf(number) < 0;
                    });

                return {
                    index: i,
                    choices: availableChoices
                };
            }
        }
    }

    // =========================
    // BOARD HELPERS
    // =========================

    function getRelatedValues(boardArray, cellIndex) {

        return getRow(boardArray, cellIndex)
            .concat(getColumn(boardArray, cellIndex))
            .concat(getBox(boardArray, cellIndex));
    }

    function getRow(boardArray, cellIndex) {

        const rowStart = Math.floor(cellIndex / 9) * 9;

        return boardArray.slice(rowStart, rowStart + 9);
    }

    function getColumn(boardArray, cellIndex) {

        const columnStart = cellIndex % 9;

        return [0,1,2,3,4,5,6,7,8].map(function(row) {

            return boardArray[columnStart + row * 9];
        });
    }

    function getBox(boardArray, cellIndex) {

        const boxColumn = Math.floor(cellIndex / 3) % 3;
        const boxRow = Math.floor(cellIndex / 27);

        const startingIndex = boxColumn * 3 + boxRow * 27;

        return [0,1,2,9,10,11,18,19,20].map(function(offset) {

            return boardArray[startingIndex + offset];
        });
    }

    // =========================
    // ROW VALIDATION
    // =========================

    function validateAllRows(boardArray) {

        return [0,9,18,27,36,45,54,63,72]
            .map(function(index) {

                return getRow(boardArray, index);
            })
            .reduce(function(valid,row) {

                return isCollectionValid(row) && valid;
            }, true);
    }

    // =========================
    // COLUMN VALIDATION
    // =========================

    function validateAllColumns(boardArray) {

        return [0,1,2,3,4,5,6,7,8]
            .map(function(index) {

                return getColumn(boardArray, index);
            })
            .reduce(function(valid,column) {

                return isCollectionValid(column) && valid;
            }, true);
    }

    // =========================
    // BOX VALIDATION
    // =========================

    function validateAllBoxes(boardArray) {

        return [0,3,6,27,30,33,54,57,60]
            .map(function(index) {

                return getBox(boardArray, index);
            })
            .reduce(function(valid,box) {

                return isCollectionValid(box) && valid;
            }, true);
    }

    // =========================
    // DUPLICATE CHECK
    // =========================

    function isCollectionValid(collection) {

        const frequencyMap = {};

        for (let i = 0; i < collection.length; i++) {

            if (collection[i] !== "-") {

                if (frequencyMap[collection[i]] === undefined) {

                    frequencyMap[collection[i]] = 1;

                } else {

                    return false;
                }
            }
        }

        return true;
    }

    // =========================
    // PRINT BOARD
    // =========================

    function convertBoardToString(boardArray) {

        return [0,9,18,27,36,45,54,63,72]
            .map(function(index) {

                return getRow(boardArray,index).join(" ");
            })
            .join("\n");
    }

    // =========================
    // EXPOSE METHODS
    // =========================

    if (testMode) {

        solverObject = {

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

    } else {

        solverObject = {

            solveSudoku,
            solveAndPrint
        };
    }

    return solverObject;

})(TEST_MODE);

// =========================
// UI / APP LOGIC
// =========================

document.addEventListener('DOMContentLoaded', () => {

    // --- State Variables ---
    let timerInterval = null;
    let secondsElapsed = 0;
    let movesMade = 0;
    let isSolving = false;
    let currentSpeed = 'normal';
    let speedDelays = { slow: 150, normal: 50, fast: 5 };
    
    // --- DOM Elements ---
    const boardTds = document.querySelectorAll('#sudoku-board td');
    const btnEasy = document.getElementById('btn-easy');
    const btnMedium = document.getElementById('btn-medium');
    const btnHard = document.getElementById('btn-hard');
    const btnRandom = document.getElementById('btn-random');
    const btnSolveInstantly = document.getElementById('btn-solve-instantly');
    const btnAutoDemo = document.getElementById('btn-auto-demo');
    const btnClear = document.getElementById('btn-clear');
    
    const statTime = document.getElementById('stat-time');
    const statMoves = document.getElementById('stat-moves');
    const statCompletion = document.getElementById('stat-completion');
    const statDifficulty = document.getElementById('stat-difficulty');
    const statFilled = document.getElementById('stat-filled');
    const statEmpty = document.getElementById('stat-empty');
    const statusText = document.getElementById('status-text');
    const progressBar = document.getElementById('progress-bar');
    
    const themeToggle = document.getElementById('theme-toggle');
    const successOverlay = document.getElementById('success-overlay');
    const btnCloseModal = document.getElementById('btn-close-modal');
    
    const speedBtns = document.querySelectorAll('.speed-btn');

    // --- Theming ---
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
        if (theme === 'dark') {
            themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
        } else {
            themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
        }
    }

    // --- Board Initialization ---
    boardTds.forEach((td, index) => {
        td.setAttribute('contenteditable', 'true');
        td.dataset.index = index;
        
        // Hover highlighting (row, col, box)
        td.addEventListener('mouseenter', () => highlightRelated(index));
        td.addEventListener('mouseleave', clearHighlight);
        
        // Input handling
        td.addEventListener('input', handleInput);
        td.addEventListener('focus', () => {
            if (!isSolving) td.classList.add('active');
        });
        td.addEventListener('blur', () => {
            td.classList.remove('active');
        });
    });

    function handleInput(e) {
        if (isSolving) {
            e.target.innerText = "";
            return;
        }

        const td = e.target;
        const text = td.innerText;
        
        if (text.length > 0) {
            const char = text[text.length - 1]; // take last char typed
            if (/[1-9]/.test(char)) {
                td.innerText = char;
                movesMade++;
                statMoves.innerText = movesMade;
                startTimer();
                checkErrors(td);
            } else {
                td.innerText = "";
            }
        }
        
        updateStats();
        // Move caret to end
        const range = document.createRange();
        const sel = window.getSelection();
        if(td.childNodes.length > 0) {
            range.setStart(td.childNodes[0], td.innerText.length);
            range.collapse(true);
            sel.removeAllRanges();
            sel.addRange(range);
        }
    }

    function checkErrors(td) {
        td.classList.remove('error');
        const val = td.innerText;
        if (!val) return;
        
        const boardStr = getBoardString();
        const tempArr = boardStr.split('');
        if (!SudokuSolver.isBoardValid(tempArr)) {
            td.classList.add('error');
            setTimeout(() => td.classList.remove('error'), 800);
        }
    }

    function highlightRelated(index) {
        if (isSolving) return;
        const row = Math.floor(index / 9);
        const col = index % 9;
        const boxRow = Math.floor(row / 3);
        const boxCol = Math.floor(col / 3);

        boardTds.forEach((td, i) => {
            const r = Math.floor(i / 9);
            const c = i % 9;
            const bR = Math.floor(r / 3);
            const bC = Math.floor(c / 3);

            if (r === row || c === col || (bR === boxRow && bC === boxCol)) {
                td.classList.add('highlight');
            }
        });
    }

    function clearHighlight() {
        boardTds.forEach(td => td.classList.remove('highlight', 'active'));
    }

    // --- Statistics & Timer ---
    function updateStats() {
        let filled = 0;
        boardTds.forEach(td => {
            if (td.innerText !== "") filled++;
        });
        
        statFilled.innerText = filled;
        statEmpty.innerText = 81 - filled;
        
        const percentage = Math.round((filled / 81) * 100);
        statCompletion.innerText = percentage + '%';
        progressBar.style.width = percentage + '%';

        if (filled === 81 && !isSolving) {
            checkWinCondition();
        }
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

    function stopTimer() {
        clearInterval(timerInterval);
        timerInterval = null;
    }

    function resetTimer() {
        stopTimer();
        secondsElapsed = 0;
        statTime.innerText = "00:00";
        movesMade = 0;
        statMoves.innerText = "0";
    }

    // --- Controls ---
    function loadBoard(boardString, diff) {
        resetBoard();
        statDifficulty.innerText = diff;
        
        const cells = boardString.split("");
        boardTds.forEach((td, i) => {
            if (cells[i] !== "-") {
                td.innerText = cells[i];
                td.classList.add('fixed');
                td.setAttribute('contenteditable', 'false');
            }
        });
        updateStats();
    }

    function resetBoard() {
        stopTimer();
        boardTds.forEach(td => {
            td.innerText = "";
            td.className = "";
            td.setAttribute('contenteditable', 'true');
        });
        resetTimer();
        updateStats();
        statusText.innerText = "Waiting...";
        statDifficulty.innerText = "Custom";
    }

    function getBoardString() {
        let str = "";
        boardTds.forEach(td => {
            const val = td.innerText;
            str += val ? val : "-";
        });
        return str;
    }

    btnEasy.addEventListener('click', () => loadBoard(EASY_BOARD, 'Easy'));
    btnMedium.addEventListener('click', () => loadBoard(MEDIUM_BOARD, 'Medium'));
    btnHard.addEventListener('click', () => loadBoard(HARD_BOARD, 'Hard'));
    btnRandom.addEventListener('click', () => {
        const boards = [EASY_BOARD, MEDIUM_BOARD, HARD_BOARD];
        const diffs = ['Easy', 'Medium', 'Hard'];
        const r = Math.floor(Math.random() * 3);
        loadBoard(boards[r], diffs[r]);
    });
    
    btnClear.addEventListener('click', resetBoard);

    // --- Solving Logic ---
    btnSolveInstantly.addEventListener('click', () => {
        if (isSolving) return;
        const boardStr = getBoardString();
        window.solverSteps = [];
        
        const solution = SudokuSolver.solveSudoku(boardStr);
        if (solution) {
            const cells = solution.split("");
            boardTds.forEach((td, i) => {
                if(td.innerText === "") {
                    td.innerText = cells[i];
                    td.classList.add('success', 'solved-animation');
                }
            });
            updateStats();
            stopTimer();
            showSuccess();
        } else {
            alert("This board is unsolvable or invalid.");
        }
    });

    speedBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            speedBtns.forEach(b => b.classList.remove('active'));
            const target = e.target;
            target.classList.add('active');
            currentSpeed = target.dataset.speed;
        });
    });

    // --- Auto Demo Mode (Visualization) ---
    btnAutoDemo.addEventListener('click', async () => {
        if (isSolving) return;
        
        if (getBoardString() === "-".repeat(81)) {
            btnRandom.click();
        }

        const boardStr = getBoardString();
        window.solverSteps = [];
        
        statusText.innerText = "AI is thinking...";
        const solution = SudokuSolver.solveSudoku(boardStr);
        
        if (!solution) {
            statusText.innerText = "Invalid/Unsolvable Board";
            alert("Cannot solve this board.");
            return;
        }

        isSolving = true;
        stopTimer();
        btnAutoDemo.disabled = true;
        btnSolveInstantly.disabled = true;
        btnClear.disabled = true;

        statusText.innerText = "Visualizing...";

        const steps = window.solverSteps;
        for (let i = 0; i < steps.length; i++) {
            if (!isSolving) break;
            
            const step = steps[i];
            const td = boardTds[step.index];
            
            boardTds.forEach(t => t.classList.remove('active'));
            
            td.classList.add('active');
            td.innerText = step.value;
            
            if (step.value === "") {
                td.classList.add('error');
                setTimeout(() => td.classList.remove('error'), speedDelays[currentSpeed]);
            } else {
                td.classList.remove('error');
            }

            if (i % 5 === 0) {
                updateStats();
            }

            await sleep(speedDelays[currentSpeed]);
        }

        boardTds.forEach(t => t.classList.remove('active', 'error'));
        updateStats();
        
        isSolving = false;
        btnAutoDemo.disabled = false;
        btnSolveInstantly.disabled = false;
        btnClear.disabled = false;
        
        showSuccess();
    });

    function sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    function checkWinCondition() {
        const boardStr = getBoardString();
        if (SudokuSolver.isBoardValid(boardStr.split(""))) {
            showSuccess();
            stopTimer();
        }
    }

    function showSuccess() {
        statusText.innerText = "Solved!";
        successOverlay.classList.add('active');
        triggerConfetti();
    }

    btnCloseModal.addEventListener('click', () => {
        successOverlay.classList.remove('active');
    });

    function triggerConfetti() {
        if(typeof confetti !== 'undefined') {
            var duration = 3 * 1000;
            var animationEnd = Date.now() + duration;
            var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 };

            function randomInRange(min, max) {
                return Math.random() * (max - min) + min;
            }

            var interval = setInterval(function() {
                var timeLeft = animationEnd - Date.now();

                if (timeLeft <= 0) {
                    return clearInterval(interval);
                }

                var particleCount = 50 * (timeLeft / duration);
                confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
                confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
            }, 250);
        }
    }

    console.log("Created & Customized by Yuvraj Singh");
});