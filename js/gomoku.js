/* ============================================
   AI 学习辅助系统 - 五子棋
   Div 网格棋盘 + 启发式 AI 对弈
   ============================================ */

var BOARD_SIZE = 15;
var EMPTY = 0, BLACK = 1, WHITE = 2;

var board = [];
var moveHistory = [];
var gameOver = false;
var playerTurn = true;
var difficulty = 2;
var score = { player: 0, ai: 0, draw: 0 };
var cells = [];

var STARS = [[3,3],[3,7],[3,11],[7,3],[7,7],[7,11],[11,3],[11,7],[11,11]];

/* ========== 初始化 ========== */
window.addEventListener('load', function() {
  buildBoard();
  newGame();
});

function buildBoard() {
  var container = document.getElementById('boardGrid');
  container.innerHTML = '';
  cells = [];

  for (var r = 0; r < BOARD_SIZE; r++) {
    var row = [];
    for (var c = 0; c < BOARD_SIZE; c++) {
      var cell = document.createElement('div');
      cell.className = 'cell';
      cell.dataset.r = r;
      cell.dataset.c = c;

      // 棋子元素（默认隐藏）
      var stone = document.createElement('div');
      stone.className = 'stone';
      cell.appendChild(stone);

      // 星位点
      var isStar = false;
      for (var s = 0; s < STARS.length; s++) {
        if (STARS[s][0] === r && STARS[s][1] === c) { isStar = true; break; }
      }
      if (isStar) cell.classList.add('star');

      cell.addEventListener('click', onCellClick);
      container.appendChild(cell);
      row.push(cell);
    }
    cells.push(row);
  }
}

/* ========== 游戏逻辑 ========== */
function newGame() {
  board = [];
  for (var i = 0; i < BOARD_SIZE; i++) {
    board.push([]);
    for (var j = 0; j < BOARD_SIZE; j++) {
      board[i].push(EMPTY);
    }
  }
  moveHistory = [];
  gameOver = false;
  playerTurn = true;

  // 清除所有棋子
  for (var r = 0; r < BOARD_SIZE; r++) {
    for (var c = 0; c < BOARD_SIZE; c++) {
      var stone = cells[r][c].querySelector('.stone');
      stone.className = 'stone';
    }
  }

  setStatus('请落子', 'ready');
  updateHistory();
}

function onCellClick(e) {
  if (gameOver || !playerTurn) return;
  var target = e.currentTarget;
  var r = parseInt(target.dataset.r);
  var c = parseInt(target.dataset.c);
  if (board[r][c] !== EMPTY) return;

  placeStone(r, c, BLACK);

  if (!gameOver) {
    playerTurn = false;
    setStatus('AI 思考中...', 'thinking');
    setTimeout(doAiMove, 150);
  }
}

function placeStone(r, c, color) {
  board[r][c] = color;
  var cell = cells[r][c];
  var stone = cell.querySelector('.stone');

  stone.className = 'stone';
  stone.classList.add(color === BLACK ? 'black' : 'white');

  // 清除上一手标记
  var prev = document.querySelector('.stone.last');
  if (prev) prev.classList.remove('last');
  stone.classList.add('last');

  moveHistory.push({ r: r, c: c, color: color });

  var wl = checkWin(r, c, color);
  if (wl) {
    gameOver = true;
    for (var i = 0; i < wl.length; i++) {
      cells[wl[i].r][wl[i].c].querySelector('.stone').classList.add('win');
    }
    if (color === BLACK) {
      score.player++;
      setStatus('🎉 你赢了！', 'win');
    } else {
      score.ai++;
      setStatus('😔 AI 赢了', 'win');
    }
    updateScoreUI();
    updateHistory();
    return;
  }

  if (isBoardFull()) {
    gameOver = true;
    score.draw++;
    setStatus('🤝 平局', 'ready');
    updateScoreUI();
    updateHistory();
    return;
  }

  if (color === BLACK) {
    setStatus('AI 思考中...', 'thinking');
  } else {
    setStatus('请落子', 'ready');
  }
  updateHistory();
}

function doAiMove() {
  if (gameOver) return;
  var best = findBestMove();
  if (best) {
    placeStone(best.r, best.c, WHITE);
    if (!gameOver) {
      playerTurn = true;
      setStatus('请落子', 'ready');
    }
  }
}

function undoMove() {
  if (gameOver || moveHistory.length < 2) return;
  for (var i = 0; i < 2; i++) {
    var m = moveHistory.pop();
    board[m.r][m.c] = EMPTY;
    var stone = cells[m.r][m.c].querySelector('.stone');
    stone.className = 'stone';
  }
  // 标记新的最后一手
  var prev = document.querySelectorAll('.stone.last');
  for (var i = 0; i < prev.length; i++) prev[i].classList.remove('last');
  if (moveHistory.length > 0) {
    var last = moveHistory[moveHistory.length - 1];
    cells[last.r][last.c].querySelector('.stone').classList.add('last');
  }
  playerTurn = true;
  setStatus('请落子', 'ready');
  updateHistory();
}

function isBoardFull() {
  for (var r = 0; r < BOARD_SIZE; r++)
    for (var c = 0; c < BOARD_SIZE; c++)
      if (board[r][c] === EMPTY) return false;
  return true;
}

/* ========== 胜负检测 ========== */
function checkWin(r, c, color) {
  var dirs = [[0,1],[1,0],[1,1],[1,-1]];
  for (var d = 0; d < dirs.length; d++) {
    var dr = dirs[d][0], dc = dirs[d][1];
    var line = [{r:r, c:c}];
    for (var i = 1; i < 5; i++) {
      var nr = r + dr * i, nc = c + dc * i;
      if (nr < 0 || nr >= BOARD_SIZE || nc < 0 || nc >= BOARD_SIZE) break;
      if (board[nr][nc] !== color) break;
      line.push({r: nr, c: nc});
    }
    for (var i = 1; i < 5; i++) {
      var nr = r - dr * i, nc = c - dc * i;
      if (nr < 0 || nr >= BOARD_SIZE || nc < 0 || nc >= BOARD_SIZE) break;
      if (board[nr][nc] !== color) break;
      line.unshift({r: nr, c: nc});
    }
    if (line.length >= 5) return line.slice(0, 5);
  }
  return null;
}

/* ========== AI（启发式评分） ========== */
function findBestMove() {
  var candidates = getCandidates();
  if (candidates.length === 0) return { r: 7, c: 7 };

  var scored = [];
  for (var i = 0; i < candidates.length; i++) {
    var pos = candidates[i];
    var attack = evalPos(pos.r, pos.c, WHITE);
    var defense = evalPos(pos.r, pos.c, BLACK);
    var total = attack * 1.1 + defense;
    if (difficulty === 1) total += (Math.random() - 0.5) * 5000;
    else if (difficulty === 2) total += (Math.random() - 0.5) * 1000;
    scored.push({ r: pos.r, c: pos.c, score: total });
  }
  scored.sort(function(a, b) { return b.score - a.score; });
  return scored[0];
}

function getCandidates() {
  var set = {};
  for (var r = 0; r < BOARD_SIZE; r++) {
    for (var c = 0; c < BOARD_SIZE; c++) {
      if (board[r][c] !== EMPTY) {
        for (var dr = -2; dr <= 2; dr++) {
          for (var dc = -2; dc <= 2; dc++) {
            var nr = r + dr, nc = c + dc;
            if (nr >= 0 && nr < BOARD_SIZE && nc >= 0 && nc < BOARD_SIZE && board[nr][nc] === EMPTY) {
              set[nr * BOARD_SIZE + nc] = { r: nr, c: nc };
            }
          }
        }
      }
    }
  }
  var arr = [];
  for (var k in set) arr.push(set[k]);
  return arr;
}

function evalPos(r, c, color) {
  var dirs = [[0,1],[1,0],[1,1],[1,-1]];
  var total = 0;
  for (var d = 0; d < dirs.length; d++) {
    total += evalLine(r, c, dirs[d][0], dirs[d][1], color);
  }
  return total;
}

function evalLine(r, c, dr, dc, color) {
  var count = 1, openEnds = 0;
  var i = 1;
  while (true) {
    var nr = r + dr * i, nc = c + dc * i;
    if (nr < 0 || nr >= BOARD_SIZE || nc < 0 || nc >= BOARD_SIZE) break;
    if (board[nr][nc] === color) { count++; i++; }
    else { if (board[nr][nc] === EMPTY) openEnds++; break; }
  }
  i = 1;
  while (true) {
    var nr = r - dr * i, nc = c - dc * i;
    if (nr < 0 || nr >= BOARD_SIZE || nc < 0 || nc >= BOARD_SIZE) break;
    if (board[nr][nc] === color) { count++; i++; }
    else { if (board[nr][nc] === EMPTY) openEnds++; break; }
  }
  return patScore(count, openEnds);
}

function patScore(count, openEnds) {
  if (count >= 5) return 1000000;
  if (openEnds === 0) return 0;
  if (count === 4) return openEnds === 2 ? 100000 : 10000;
  if (count === 3) return openEnds === 2 ? 5000 : 800;
  if (count === 2) return openEnds === 2 ? 400 : 80;
  if (count === 1) return openEnds === 2 ? 20 : 5;
  return 0;
}

/* ========== 难度 ========== */
function setDifficulty(level) {
  difficulty = level;
  var btns = document.querySelectorAll('.diff-btn');
  for (var i = 0; i < btns.length; i++) {
    btns[i].classList.toggle('active', parseInt(btns[i].dataset.level) === level);
  }
}

/* ========== UI ========== */
function setStatus(text, type) {
  document.getElementById('statusText').textContent = text;
  var ind = document.getElementById('statusIndicator');
  ind.className = 'status-indicator';
  if (type) ind.classList.add(type);
}

function updateScoreUI() {
  document.getElementById('playerWins').textContent = score.player;
  document.getElementById('aiWins').textContent = score.ai;
  document.getElementById('drawCount').textContent = score.draw;
}

function updateHistory() {
  var list = document.getElementById('historyList');
  if (moveHistory.length === 0) {
    list.innerHTML = '<span class="history-empty">暂无记录</span>';
    return;
  }
  var html = '';
  for (var i = moveHistory.length - 1; i >= 0; i--) {
    var m = moveHistory[i];
    var icon = m.color === BLACK ? '●' : '○';
    var who = m.color === BLACK ? '你' : 'AI';
    var col = String.fromCharCode(65 + m.c);
    var row = BOARD_SIZE - m.r;
    html += '<div class="history-item"><span class="history-num">' + (i+1) + '</span>' +
            '<span class="history-stone ' + (m.color === BLACK ? 'black' : 'white') + '">' + icon + '</span>' +
            '<span class="history-text">' + who + ' ' + col + row + '</span></div>';
  }
  list.innerHTML = html;
}
