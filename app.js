"use strict";

document.addEventListener('DOMContentLoaded', () => {

    // =========================================================================
    // 1. TABS MANAGEMENT & SHARED UI
    // =========================================================================
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.dataset.tab;
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            btn.classList.add('active');
            document.getElementById(`tab-${targetTab}`).classList.add('active');

            // Boot classic board if returning
            if (targetTab === 'classic') {
                classicController.renderClassicBoard(classicController.classicGridSize);
            } else {
                playController.initPlayTab();
            }
        });
    });

    // Theme Toggle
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
        if (theme === 'dark') {
            themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
        } else {
            themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
        }
    }

    // =========================================================================
    // 2. CLASSIC SOLVER CONTROLLER
    // =========================================================================
    const classicController = (function () {
        let timerInterval = null;
        let secondsElapsed = 0;
        let movesMade = 0;
        let isSolving = false;
        let currentSpeed = 'normal';
        let speedDelays = { slow: 150, normal: 50, fast: 5 };
        let classicGridSize = 9;

        const boardTds = () => Array.from(document.querySelectorAll('#sudoku-board td'));
        const statTime = document.getElementById('stat-time');
        const statMoves = document.getElementById('stat-moves');
        const statCompletion = document.getElementById('stat-completion');
        const statDifficulty = document.getElementById('stat-difficulty');
        const statFilled = document.getElementById('stat-filled');
        const statEmpty = document.getElementById('stat-empty');
        const statusText = document.getElementById('status-text');
        const progressBar = document.getElementById('progress-bar');
        const classicTable = document.getElementById('sudoku-board');

        function renderClassicBoard(size) {
            classicGridSize = size;
            setGridConfig(size);
            classicTable.innerHTML = '';
            classicTable.setAttribute('data-grid-size', size);

            const numColGroups = size / BOX_COLS;
            for (let cg = 0; cg < numColGroups; cg++) {
                const colgroup = document.createElement('colgroup');
                for (let c = 0; c < BOX_COLS; c++) colgroup.appendChild(document.createElement('col'));
                classicTable.appendChild(colgroup);
            }

            const numTbodies = size / BOX_ROWS;
            for (let tb = 0; tb < numTbodies; tb++) {
                const tbody = document.createElement('tbody');
                for (let r = 0; r < BOX_ROWS; r++) {
                    const tr = document.createElement('tr');
                    for (let c = 0; c < size; c++) tr.appendChild(document.createElement('td'));
                    tbody.appendChild(tr);
                }
                classicTable.appendChild(tbody);
            }

            initBoardCells();
            resetBoard();
        }

        function initBoardCells() {
            boardTds().forEach((td, index) => {
                td.setAttribute('contenteditable', 'true');
                td.dataset.index = index;
                td.addEventListener('mouseenter', () => highlightRelated(index));
                td.addEventListener('mouseleave', clearHighlight);
                td.addEventListener('input', handleInput);
                td.addEventListener('focus', () => { if (!isSolving) td.classList.add('active'); });
                td.addEventListener('blur', () => td.classList.remove('active'));
            });
        }

        function handleInput(e) {
            if (isSolving) { e.target.innerText = ''; return; }
            const td = e.target;
            const text = td.innerText;
            const maxDigit = String(GRID_SIZE);

            if (text.length > 0) {
                const char = text[text.length - 1].toUpperCase();
                const validPattern = GRID_SIZE <= 9 
                    ? new RegExp(`^[1-${maxDigit}]$`) 
                    : /^[1-9ABC]$/;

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
            // Caret to end
            const range = document.createRange();
            const sel = window.getSelection();
            if (td.childNodes.length > 0) {
                range.setStart(td.childNodes[0], td.innerText.length);
                range.collapse(true);
                sel.removeAllRanges();
                sel.addRange(range);
            }
        }

        function getBoardString() {
            return boardTds().map(td => td.innerText || '-').join('');
        }

        function checkErrors(td) {
            td.classList.remove('error');
            if (!td.innerText) return;
            const board = getBoardString().split('');
            if (SudokuEngine.getConflictingIndices(board, parseInt(td.dataset.index)).size > 0) {
                td.classList.add('error');
                setTimeout(() => td.classList.remove('error'), 800);
            }
        }

        function highlightRelated(index) {
            if (isSolving) return;
            const row = Math.floor(index / GRID_SIZE);
            const col = index % GRID_SIZE;
            const boxRow = Math.floor(row / BOX_ROWS);
            const boxCol = Math.floor(col / BOX_COLS);

            boardTds().forEach((td, i) => {
                const r = Math.floor(i / GRID_SIZE);
                const c = i % GRID_SIZE;
                const bR = Math.floor(r / BOX_ROWS);
                const bC = Math.floor(c / BOX_COLS);
                if (r === row || c === col || (bR === boxRow && bC === boxCol)) {
                    td.classList.add('highlight');
                }
            });
        }

        function clearHighlight() {
            boardTds().forEach(td => td.classList.remove('highlight', 'active'));
        }

        function updateStats() {
            let filled = boardTds().filter(td => td.innerText !== '').length;
            statFilled.innerText = filled;
            statEmpty.innerText = TOTAL_CELLS - filled;
            const pct = Math.round((filled / TOTAL_CELLS) * 100);
            statCompletion.innerText = pct + '%';
            progressBar.style.width = pct + '%';
            if (filled === TOTAL_CELLS && !isSolving) checkWin();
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

        function stopTimer() { clearInterval(timerInterval); timerInterval = null; }

        function resetTimer() {
            stopTimer();
            secondsElapsed = 0;
            statTime.innerText = '00:00';
            movesMade = 0;
            statMoves.innerText = '0';
        }

        function checkWin() {
            if (SudokuEngine.isBoardValid(getBoardString().split(''))) {
                stopTimer();
                statusText.innerText = 'Solved!';
                showSuccessModal("Classic puzzle complete!");
            }
        }

        function resetBoard() {
            stopTimer();
            boardTds().forEach(td => { td.innerText = ''; td.className = ''; td.setAttribute('contenteditable', 'true'); });
            resetTimer();
            updateStats();
            statusText.innerText = 'Waiting...';
            statDifficulty.innerText = 'Custom';
        }

        // Preset loading
        function loadBoard(boardString, diff) {
            resetBoard();
            statDifficulty.innerText = diff;
            boardString.split('').forEach((ch, i) => {
                if (ch !== '-') {
                    boardTds()[i].innerText = ch;
                    boardTds()[i].classList.add('fixed');
                    boardTds()[i].setAttribute('contenteditable', 'false');
                }
            });
            updateStats();
        }

        // Wire preset buttons
        document.getElementById('btn-easy').addEventListener('click', () => { if (classicGridSize !== 9) renderClassicBoard(9); loadBoard(EASY_BOARD, 'Easy'); });
        document.getElementById('btn-medium').addEventListener('click', () => { if (classicGridSize !== 9) renderClassicBoard(9); loadBoard(MEDIUM_BOARD, 'Medium'); });
        document.getElementById('btn-hard').addEventListener('click', () => { if (classicGridSize !== 9) renderClassicBoard(9); loadBoard(HARD_BOARD, 'Hard'); });
        document.getElementById('btn-random').addEventListener('click', () => {
            if (classicGridSize !== 9) renderClassicBoard(9);
            const presets = [EASY_BOARD, MEDIUM_BOARD, HARD_BOARD];
            const diffs = ['Easy', 'Medium', 'Hard'];
            const r = Math.floor(Math.random() * 3);
            loadBoard(presets[r], diffs[r]);
        });
        document.getElementById('btn-clear').addEventListener('click', resetBoard);

        // Custom board size
        document.querySelectorAll('.custom-size-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.custom-size-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                renderClassicBoard(parseInt(btn.dataset.size));
            });
        });

        // Speed picker
        document.querySelectorAll('.speed-btn').forEach(btn => {
            btn.addEventListener('click', e => {
                document.querySelectorAll('.speed-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentSpeed = btn.dataset.speed;
            });
        });

        // Instantly solve
        document.getElementById('btn-solve-instantly').addEventListener('click', () => {
            if (isSolving) return;
            const solved = SudokuEngine.solveSudoku(getBoardString());
            if (solved) {
                solved.split('').forEach((ch, i) => {
                    if (boardTds()[i].innerText === '') {
                        boardTds()[i].innerText = ch;
                        boardTds()[i].classList.add('success', 'solved-animation');
                    }
                });
                updateStats();
                stopTimer();
                showSuccessModal("Classic board solved instantly!");
            } else {
                alert("Unsolvable or invalid classic board.");
            }
        });

        // Watch solve
        document.getElementById('btn-auto-demo').addEventListener('click', async () => {
            if (isSolving) return;
            const res = SudokuEngine.solveSudokuWithSteps(getBoardString());
            if (!res.solution) { alert("Unsolvable or invalid classic board."); return; }

            isSolving = true;
            stopTimer();
            toggleControls(true);

            statusText.innerText = "Visualizing AI steps...";
            for (let i = 0; i < res.steps.length; i++) {
                if (!isSolving) break;
                const step = res.steps[i];
                const td = boardTds()[step.index];

                boardTds().forEach(t => t.classList.remove('active'));
                td.classList.add('active');
                td.innerText = step.value;

                if (step.value === '') {
                    td.classList.add('error');
                    setTimeout(() => td.classList.remove('error'), speedDelays[currentSpeed]);
                } else {
                    td.classList.remove('error');
                }

                if (i % 5 === 0) updateStats();
                await new Promise(r => setTimeout(r, speedDelays[currentSpeed]));
            }

            boardTds().forEach(t => t.classList.remove('active', 'error'));
            updateStats();
            isSolving = false;
            toggleControls(false);
            showSuccessModal("Classic board visualization complete!");
        });

        function toggleControls(disabled) {
            document.getElementById('btn-auto-demo').disabled = disabled;
            document.getElementById('btn-solve-instantly').disabled = disabled;
            document.getElementById('btn-clear').disabled = disabled;
            document.querySelectorAll('.custom-size-btn').forEach(b => b.disabled = disabled);
        }

        return { renderClassicBoard, classicGridSize };
    })();

    // =========================================================================
    // 3. PLAY OR AI SOLVE PLATFORM CONTROLLER
    // =========================================================================
    const playController = (function () {
        let playSize = 9;
        let playDiff = 'easy';
        let playMode = 'player'; // player | ai | hybrid
        let puzzleStr = '';
        let solutionStr = '';

        // Tracker state
        let timerVal = 0;
        let timerInterval = null;
        let mistakesVal = 0;
        let movesVal = 0;
        let undoStack = [];
        let redoStack = [];
        let hintTokens = 3;
        let isAiSolving = false;
        let aiSolveSpeed = 'normal';
        const aiSpeeds = { slow: 200, normal: 60, fast: 8, instant: 0 };
        let showCandidates = false;

        // Elements
        const playTable = document.getElementById('play-board');
        const playBoardTds = () => Array.from(playTable.querySelectorAll('td'));
        const timerText = document.getElementById('play-time');
        const mistakesText = document.getElementById('play-mistakes');
        const movesText = document.getElementById('play-moves');
        const completionText = document.getElementById('play-completion');
        const progressBar = document.getElementById('play-progress-bar');
        const statusBadge = document.getElementById('play-board-badge');

        const playerControls = document.getElementById('player-controls');
        const aiControls = document.getElementById('ai-controls');
        const hybridControls = document.getElementById('hybrid-controls');

        const livesCard = document.getElementById('lives-card');
        const livesDisplay = document.getElementById('lives-display');
        const reasoningPanel = document.getElementById('reasoning-panel');
        const candidatesToggle = document.getElementById('candidates-toggle');

        const stateBadge = document.getElementById('validation-badge');
        const stateMsg = document.getElementById('validation-msg');

        function initPlayTab() {
            if (!puzzleStr) {
                // Initialize default easy 9x9 puzzle on boot
                generateNewPuzzle();
            }
        }

        // ── Grid size and difficulty click events ─────────────────────────────
        document.querySelectorAll('.size-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                playSize = parseInt(btn.dataset.size);
                generateNewPuzzle();
            });
        });

        document.querySelectorAll('.diff-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.diff-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                playDiff = btn.dataset.diff;
                generateNewPuzzle();
            });
        });

        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                setPlayMode(btn.dataset.mode);
            });
        });

        document.getElementById('btn-generate').addEventListener('click', generateNewPuzzle);

        function setPlayMode(mode) {
            if (isAiSolving) stopAiSolving();
            playMode = mode;

            // Show appropriate controls row
            playerControls.style.display = 'none';
            aiControls.style.display = 'none';
            hybridControls.style.display = 'none';

            if (mode === 'player') {
                playerControls.style.display = 'flex';
                livesCard.style.display = 'block';
            } else if (mode === 'ai') {
                aiControls.style.display = 'flex';
                livesCard.style.display = 'none';
            } else {
                hybridControls.style.display = 'flex';
                livesCard.style.display = 'block';
            }
            resetTrackers();
            renderPlayBoard();
        }

        // ── Board Generation ──
        function generateNewPuzzle() {
            if (isAiSolving) stopAiSolving();
            const indicator = document.getElementById('generating-indicator');
            indicator.style.display = 'flex';

            // Wrap in setTimeout to let DOM paint the spinner
            setTimeout(() => {
                const res = PuzzleGenerator.generate(playSize, playDiff);
                puzzleStr = res.puzzle;
                solutionStr = res.solution;
                indicator.style.display = 'none';

                resetTrackers();
                renderPlayBoard();
                logReasoning("robot", `Generated a new ${playSize}×${playSize} unique Sudoku board! Try solving it.`);
            }, 100);
        }

        function resetTrackers() {
            clearInterval(timerInterval);
            timerInterval = null;
            timerVal = 0;
            timerText.innerText = "00:00";

            mistakesVal = 0;
            mistakesText.innerText = "0";
            updateLivesDisplay();

            movesVal = 0;
            movesText.innerText = "0";

            undoStack = [];
            redoStack = [];
            hintTokens = 3;
            document.getElementById('hint-count').innerText = "3";
            document.getElementById('hybrid-hint-count').innerText = "3";

            updateStats();
        }

        function renderPlayBoard() {
            setGridConfig(playSize);
            playTable.innerHTML = '';
            playTable.setAttribute('data-grid-size', playSize);

            const numColGroups = playSize / BOX_COLS;
            for (let cg = 0; cg < numColGroups; cg++) {
                const colgroup = document.createElement('colgroup');
                for (let c = 0; c < BOX_COLS; c++) colgroup.appendChild(document.createElement('col'));
                playTable.appendChild(colgroup);
            }

            const numTbodies = playSize / BOX_ROWS;
            for (let tb = 0; tb < numTbodies; tb++) {
                const tbody = document.createElement('tbody');
                for (let r = 0; r < BOX_ROWS; r++) {
                    const tr = document.createElement('tr');
                    for (let c = 0; c < playSize; c++) tr.appendChild(document.createElement('td'));
                    tbody.appendChild(tr);
                }
                playTable.appendChild(tbody);
            }

            // Bind values
            const cells = puzzleStr.split('');
            const tds = playBoardTds();
            tds.forEach((td, i) => {
                td.dataset.index = i;
                td.addEventListener('mouseenter', () => highlightPeers(i));
                td.addEventListener('mouseleave', clearPeers);

                if (cells[i] !== '-') {
                    td.innerText = cells[i];
                    td.classList.add('fixed');
                } else {
                    td.setAttribute('contenteditable', 'true');
                    td.addEventListener('input', handleCellInput);
                    td.addEventListener('focus', () => { if (!isAiSolving) td.classList.add('active'); });
                    td.addEventListener('blur', () => td.classList.remove('active'));
                }
            });

            statusBadge.innerText = `${playSize}×${playSize} ${playDiff.toUpperCase()}`;
            updateStats();
        }

        // ── Input Handling & Trackers ──
        function handleCellInput(e) {
            if (isAiSolving) { e.target.innerText = ''; return; }
            const td = e.target;
            const text = td.innerText;
            const index = parseInt(td.dataset.index);

            // Start timer on first input
            if (!timerInterval) startPlayTimer();

            if (text.length > 0) {
                const char = text[text.length - 1].toUpperCase();
                const validPattern = playSize <= 9 
                    ? new RegExp(`^[1-${playSize}]$`) 
                    : /^[1-9ABC]$/;

                if (validPattern.test(char)) {
                    const oldVal = td.innerText.slice(0, -1);
                    td.innerText = char;

                    // Mistakes check: compare with the unique solution generated
                    const targetChar = solutionStr[index];
                    if (char !== targetChar) {
                        mistakesVal++;
                        mistakesText.innerText = mistakesVal;
                        updateLivesDisplay();
                        td.classList.add('error');
                        logReasoning("triangle-exclamation", `Mistake made in cell R${Math.floor(index/playSize)+1}C${(index%playSize)+1}: Entered '${char}' but correct is '${targetChar}'`);
                        
                        if (mistakesVal >= 3) {
                            showGameOverModal();
                            return;
                        }
                    } else {
                        td.classList.remove('error');
                    }

                    // Move stack for undo
                    undoStack.push({ index, prevVal: oldVal, newVal: char });
                    redoStack = []; // Clear redo
                    movesVal++;
                    movesText.innerText = movesVal;

                } else {
                    td.innerText = '';
                }
            } else {
                // Clear value move
                const prev = e.target.getAttribute('data-prev-value') || '';
                undoStack.push({ index, prevVal: prev, newVal: '' });
                redoStack = [];
                movesVal++;
                movesText.innerText = movesVal;
            }

            td.setAttribute('data-prev-value', td.innerText);
            updateStats();

            // Caret to end
            const range = document.createRange();
            const sel = window.getSelection();
            if (td.childNodes.length > 0) {
                range.setStart(td.childNodes[0], td.innerText.length);
                range.collapse(true);
                sel.removeAllRanges();
                sel.addRange(range);
            }
        }

        function getPlayBoardString() {
            return playBoardTds().map(td => td.innerText || '-').join('');
        }

        // Highlight peer lines
        function highlightPeers(idx) {
            if (isAiSolving) return;
            const row = Math.floor(idx / playSize);
            const col = idx % playSize;
            const boxRow = Math.floor(row / BOX_ROWS);
            const boxCol = Math.floor(col / BOX_COLS);

            playBoardTds().forEach((td, i) => {
                const r = Math.floor(i / playSize);
                const c = i % playSize;
                const bR = Math.floor(r / BOX_ROWS);
                const bC = Math.floor(c / BOX_COLS);
                if (r === row || c === col || (bR === boxRow && bC === boxCol)) {
                    td.classList.add('highlight');
                }
            });
        }

        function clearPeers() {
            playBoardTds().forEach(td => td.classList.remove('highlight', 'active'));
        }

        function startPlayTimer() {
            timerVal = 0;
            timerInterval = setInterval(() => {
                timerVal++;
                const m = String(Math.floor(timerVal / 60)).padStart(2, '0');
                const s = String(timerVal % 60).padStart(2, '0');
                timerText.innerText = `${m}:${s}`;
            }, 1000);
        }

        function updateLivesDisplay() {
            const hearts = Array.from(livesDisplay.querySelectorAll('.life-heart'));
            hearts.forEach((h, i) => {
                if (i < mistakesVal) {
                    h.classList.add('lost');
                } else {
                    h.classList.remove('lost');
                }
            });
        }

        function updateStats() {
            const tds = playBoardTds();
            const filled = tds.filter(td => td.innerText !== '').length;
            const pct = Math.round((filled / TOTAL_CELLS) * 100);

            completionText.innerText = pct + '%';
            progressBar.style.width = pct + '%';

            // Candidates handling
            if (showCandidates) renderCandidates();

            // Real-time Validation Badge
            updateValidationState();

            // Win condition check
            if (filled === TOTAL_CELLS && mistakesVal < 3) {
                const isValid = SudokuEngine.isBoardValid(getPlayBoardString().split(''));
                if (isValid) {
                    clearInterval(timerInterval);
                    showSuccessModal(`You solved the ${playSize}×${playSize} board! Time: ${timerText.innerText}, Moves: ${movesVal}`);
                }
            }
        }

        function updateValidationState() {
            const board = getPlayBoardString();
            const conflicts = SudokuEngine.getAllConflicts(board);

            // Remove previous error classes
            playBoardTds().forEach(td => td.classList.remove('error'));

            if (conflicts.size > 0) {
                stateBadge.className = 'validation-badge conflict';
                stateBadge.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i><span>Conflicts</span>';
                stateMsg.innerText = `${conflicts.size} conflicts detected! Click check to locate.`;

                // Highlight conflicting cells dynamically
                conflicts.forEach(idx => {
                    const td = playBoardTds()[idx];
                    if (td && !td.classList.contains('fixed')) td.classList.add('error');
                });
            } else {
                // If it is solvable
                const isSolvable = SudokuEngine.countSolutions(board, 1) > 0;
                if (isSolvable) {
                    stateBadge.className = 'validation-badge valid';
                    stateBadge.innerHTML = '<i class="fa-solid fa-circle-check"></i><span>Valid</span>';
                    stateMsg.innerText = "No conflicts. Board is fully solvable!";
                } else {
                    stateBadge.className = 'validation-badge invalid';
                    stateBadge.innerHTML = '<i class="fa-solid fa-circle-xmark"></i><span>Unsolvable</span>';
                    stateMsg.innerText = "No conflicts, but states lead to grid deadlock.";
                }
            }
        }

        // ── Undo & Redo ──
        function performUndo() {
            if (undoStack.length === 0) return;
            const step = undoStack.pop();
            redoStack.push(step);

            const td = playBoardTds()[step.index];
            td.innerText = step.prevVal;
            td.removeAttribute('data-prev-value');
            if (step.prevVal) td.setAttribute('data-prev-value', step.prevVal);

            updateStats();
        }

        function performRedo() {
            if (redoStack.length === 0) return;
            const step = redoStack.pop();
            undoStack.push(step);

            const td = playBoardTds()[step.index];
            td.innerText = step.newVal;
            td.setAttribute('data-prev-value', step.newVal);

            updateStats();
        }

        // Wire Undo/Redo buttons
        document.getElementById('btn-play-undo').addEventListener('click', performUndo);
        document.getElementById('btn-hybrid-undo').addEventListener('click', performUndo);
        document.getElementById('btn-play-redo').addEventListener('click', performRedo);

        // ── Hints and Hybrid actions ──
        function requestHint(hybrid = false) {
            if (hintTokens <= 0) { alert("Out of hints!"); return; }
            const board = getPlayBoardString();
            const solved = solutionStr;

            const hint = SudokuEngine.getHint(board, solved);
            if (hint) {
                const td = playBoardTds()[hint.index];
                td.innerText = hint.value;
                td.classList.add('success');
                setTimeout(() => td.classList.remove('success'), 1200);

                hintTokens--;
                document.getElementById('hint-count').innerText = hintTokens;
                document.getElementById('hybrid-hint-count').innerText = hintTokens;

                logReasoning("lightbulb", `Hint placed in Row ${Math.floor(hint.index/playSize)+1}C${(hint.index%playSize)+1} with value ${hint.value}.`);
                updateStats();
            }
        }

        document.getElementById('btn-play-hint').addEventListener('click', () => requestHint(false));
        document.getElementById('btn-hybrid-hint').addEventListener('click', () => requestHint(true));

        document.getElementById('btn-hybrid-step').addEventListener('click', () => {
            const board = getPlayBoardString();
            const hint = SudokuEngine.getHint(board, solutionStr);
            if (hint) {
                const td = playBoardTds()[hint.index];
                td.innerText = hint.value;
                td.classList.add('success');
                setTimeout(() => td.classList.remove('success'), 1200);

                const explanation = SudokuEngine.explainMove(board, hint.index, hint.value);
                logReasoning("brain", explanation);
                updateStats();
            }
        });

        document.getElementById('btn-hybrid-complete').addEventListener('click', () => {
            setPlayMode('ai');
            watchAiSolve();
        });

        // ── Clear actions ──
        function clearBoardAction() {
            renderPlayBoard();
            resetTrackers();
        }
        document.getElementById('btn-play-clear').addEventListener('click', clearBoardAction);
        document.getElementById('btn-ai-clear').addEventListener('click', clearBoardAction);
        document.getElementById('btn-hybrid-clear').addEventListener('click', clearBoardAction);

        // ── Check board ──
        document.getElementById('btn-play-check').addEventListener('click', () => {
            updateValidationState();
            const board = getPlayBoardString();
            const conflicts = SudokuEngine.getAllConflicts(board);
            if (conflicts.size > 0) {
                alert(`Check Complete: Found ${conflicts.size} conflicts (highlighted in red).`);
            } else {
                alert("Check Complete: No conflicts! Keep going.");
            }
        });

        // ── AI Engine Solving Visualizer ──
        document.getElementById('btn-ai-instant').addEventListener('click', () => {
            const board = getPlayBoardString();
            const res = SudokuEngine.solveSudoku(board);
            if (res) {
                res.split('').forEach((ch, i) => {
                    const td = playBoardTds()[i];
                    if (!td.classList.contains('fixed')) {
                        td.innerText = ch;
                        td.classList.add('success');
                    }
                });
                updateStats();
                showSuccessModal("AI instantly solved the board!");
            } else {
                alert("This board is unsolvable.");
            }
        });

        // Speed picking
        document.querySelectorAll('.speed-btn-sm').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.speed-btn-sm').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                aiSolveSpeed = btn.dataset.speed;
            });
        });

        document.getElementById('btn-ai-watch').addEventListener('click', watchAiSolve);
        document.getElementById('btn-ai-stop').addEventListener('click', stopAiSolving);

        async function watchAiSolve() {
            if (isAiSolving) return;
            const board = getPlayBoardString();
            const res = SudokuEngine.solveSudokuWithSteps(board);
            if (!res.solution) { alert("This board is unsolvable."); return; }

            isAiSolving = true;
            document.getElementById('btn-ai-watch').style.display = 'none';
            document.getElementById('btn-ai-stop').style.display = 'inline-flex';
            logReasoning("robot", "AI Solving visualizer started...");

            const delay = aiSpeeds[aiSolveSpeed];
            const tds = playBoardTds();

            for (let i = 0; i < res.steps.length; i++) {
                if (!isAiSolving) break;
                const step = res.steps[i];
                const td = tds[step.index];

                tds.forEach(t => t.classList.remove('active'));
                td.classList.add('active');
                td.innerText = step.value;

                if (step.value === '') {
                    td.classList.add('error');
                    setTimeout(() => td.classList.remove('error'), Math.max(delay, 20));
                } else {
                    td.classList.remove('error');
                }

                if (i % 5 === 0) {
                    updateStats();
                    // Generate dynamic reasoning steps for visual clarity
                    const explanation = SudokuEngine.explainMove(board, step.index, step.value);
                    logReasoning("brain", explanation);
                }

                if (delay > 0) await new Promise(r => setTimeout(r, delay));
            }

            tds.forEach(t => t.classList.remove('active', 'error'));
            updateStats();
            stopAiSolving();

            if (isAiSolving === false) {
                showSuccessModal("AI Solve visualizer complete!");
            }
        }

        function stopAiSolving() {
            isAiSolving = false;
            document.getElementById('btn-ai-watch').style.display = 'inline-flex';
            document.getElementById('btn-ai-stop').style.display = 'none';
        }

        // ── Candidate Numbers Layer Rendering ──
        candidatesToggle.addEventListener('change', e => {
            showCandidates = e.target.checked;
            if (showCandidates) {
                renderCandidates();
            } else {
                clearCandidates();
            }
        });

        function renderCandidates() {
            const board = getPlayBoardString();
            const cands = SudokuEngine.getAllCandidates(board.split(''));
            const tds = playBoardTds();

            tds.forEach((td, i) => {
                // Clear existing candidates
                const old = td.querySelector('.candidates-grid');
                if (old) old.remove();

                if (td.innerText === '' && !td.classList.contains('fixed')) {
                    const grid = document.createElement('div');
                    grid.className = 'candidates-grid';

                    const itemCands = cands[i];
                    itemCands.forEach(digit => {
                        const cell = document.createElement('span');
                        cell.className = 'candidate-num';
                        cell.innerText = digit;
                        grid.appendChild(cell);
                    });
                    td.appendChild(grid);
                }
            });
        }

        function clearCandidates() {
            playBoardTds().forEach(td => {
                const grid = td.querySelector('.candidates-grid');
                if (grid) grid.remove();
            });
        }

        // ── Reasoning Panel logging ──
        function logReasoning(icon, msg) {
            const div = document.createElement('div');
            div.className = 'reasoning-step';
            div.innerHTML = `<i class="fa-solid fa-${icon}"></i> <span>${msg}</span>`;
            
            // Remove empty placeholder
            const empty = reasoningPanel.querySelector('.reasoning-empty');
            if (empty) empty.remove();

            reasoningPanel.appendChild(div);
            reasoningPanel.scrollTop = reasoningPanel.scrollHeight;
        }

        return { initPlayTab, generateNewPuzzle };
    })();

    // =========================================================================
    // 4. MODALS AND SHARED SUCCESS / GAMEOVER TRIGGERS
    // =========================================================================
    const successOverlay = document.getElementById('success-overlay');
    const gameOverOverlay = document.getElementById('gameover-overlay');
    const successMsg = document.getElementById('success-msg');

    function showSuccessModal(message) {
        successMsg.innerText = message;
        successOverlay.classList.add('active');
        triggerSharedConfetti();
    }

    function showGameOverModal() {
        gameOverOverlay.classList.add('active');
    }

    document.getElementById('btn-close-modal').addEventListener('click', () => {
        successOverlay.classList.remove('active');
    });

    document.getElementById('btn-close-gameover').addEventListener('click', () => {
        gameOverOverlay.classList.remove('active');
        playController.generateNewPuzzle();
    });

    function triggerSharedConfetti() {
        if (typeof confetti !== 'undefined') {
            const duration = 2.5 * 1000;
            const end = Date.now() + duration;
            const rnd = (min, max) => Math.random() * (max - min) + min;

            const interval = setInterval(() => {
                if (Date.now() > end) return clearInterval(interval);
                confetti({ startVelocity: 30, spread: 360, ticks: 60, zIndex: 1100, particleCount: 40, origin: { x: rnd(0.1, 0.4), y: Math.random() - 0.2 } });
                confetti({ startVelocity: 30, spread: 360, ticks: 60, zIndex: 1100, particleCount: 40, origin: { x: rnd(0.6, 0.9), y: Math.random() - 0.2 } });
            }, 200);
        }
    }

    // Initialize Classic Board on boot
    classicController.renderClassicBoard(9);
});
