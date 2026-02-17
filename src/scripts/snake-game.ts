// src/scripts/snake-game.ts

export class SnakeGame {
  // Config
  private GRID_COLS = 13;
  private IMG_W = 3840;
  private IMG_H = 2160;
  private IMG_RATIO = this.IMG_W / this.IMG_H;
  private GAME_SPEED = 90;

  // DOM Elements
  private wrapper: HTMLElement;
  private screenArea: HTMLElement;
  private canvasBg: HTMLCanvasElement;
  private ctxBg: CanvasRenderingContext2D;
  private canvasGame: HTMLCanvasElement;
  private ctxGame: CanvasRenderingContext2D;
  private uiScore: HTMLElement;
  private uiIntro: HTMLElement;
  private scoreVal: HTMLElement;

  // State
  private tileSize = 12;
  private cols = 0;
  private rows = 0;
  private snake: { x: number; y: number }[] = [];
  private food = { x: 0, y: 0 };
  private dx = 1;
  private dy = 0;
  private nextDx = 1;
  private nextDy = 0;
  private score = 0;
  private isGameActive = false;
  private lastFrameTime = 0;
  private resizeObserver: ResizeObserver;

  constructor() {
    // 1. Grab Elements
    this.wrapper = document.getElementById('game-wrapper')!;
    this.screenArea = document.getElementById('tv-screen-area')!;
    this.canvasBg = document.getElementById('canvas-bg') as HTMLCanvasElement;
    this.canvasGame = document.getElementById('canvas-game') as HTMLCanvasElement;
    this.uiScore = document.getElementById('game-ui')!;
    this.uiIntro = document.getElementById('intro-text')!;
    this.scoreVal = document.getElementById('score-val')!;

    this.ctxBg = this.canvasBg.getContext('2d', { alpha: false })!; // Optimization: Disable alpha for BG
    this.ctxGame = this.canvasGame.getContext('2d')!;

    // 2. Bind Events
    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(document.body);
    
    this.screenArea.addEventListener('click', (e) => this.toggleGame(e));
    window.addEventListener('keydown', (e) => this.handleInput(e));

    // 3. Initial Setup
    this.handleResize();
  }

  private handleResize() {
    const winW = window.innerWidth;
    const winH = window.innerHeight;
    const winRatio = winW / winH;

    // Calculate wrapper size
    let renderW, renderH;
    if (winRatio > this.IMG_RATIO) {
      renderW = winW;
      renderH = winW / this.IMG_RATIO;
    } else {
      renderH = winH;
      renderW = winH * this.IMG_RATIO;
    }

    this.wrapper.style.width = `${renderW}px`;
    this.wrapper.style.height = `${renderH}px`;

    // Resize Canvases
    const rect = this.screenArea.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    [this.canvasBg, this.canvasGame].forEach(c => {
      c.width = rect.width * dpr;
      c.height = rect.height * dpr;
    });

    this.ctxBg.scale(dpr, dpr);
    this.ctxGame.scale(dpr, dpr);

    // Update Grid logic
    this.tileSize = rect.width / this.GRID_COLS;
    this.cols = this.GRID_COLS;
    this.rows = Math.floor(rect.height / this.tileSize);

    // Font Scaling
    const tvWidth = rect.width;
    document.getElementById('tv-title')!.style.fontSize = (tvWidth * 0.3) + 'px';
    document.getElementById('tv-subtitle')!.style.fontSize = (tvWidth * 0.07) + 'px';
    this.scoreVal.parentElement!.style.fontSize = (tvWidth * 0.07) + 'px';

    // Redraw Static Background immediately
    this.drawBackground();
    if(this.isGameActive) this.drawGame();
  }

  // OPTIMIZATION: Drawn ONLY on resize, not every frame
  private drawBackground() {
    const GROUT = 1;
    this.ctxBg.fillStyle = '#BBB';
    this.ctxBg.fillRect(0, 0, this.canvasBg.width, this.canvasBg.height);

    for (let x = 0; x < this.cols; x++) {
      for (let y = 0; y < this.rows; y++) {
        const isBlue = (x / this.cols) + (y / this.rows) < 1.0;
        const hue = isBlue ? 210 : 45;
        const sat = isBlue ? 50 + Math.random() * 15 : 90 + Math.random() * 10;
        const light = isBlue ? 35 + Math.random() * 10 : 50 + Math.random() * 15;
        
        this.ctxBg.fillStyle = `hsl(${hue}, ${sat}%, ${light}%)`;
        this.ctxBg.fillRect(
          x * this.tileSize + GROUT,
          y * this.tileSize + GROUT,
          this.tileSize - (GROUT * 2),
          this.tileSize - (GROUT * 2)
        );
      }
    }
  }

  private toggleGame(e: Event) {
    e.stopPropagation();
    this.isGameActive ? this.gameOver() : this.startGame();
  }

  private startGame() {
    this.isGameActive = true;
    this.uiIntro.classList.add('opacity-0');
    this.uiScore.classList.remove('hidden');
    this.canvasGame.classList.remove('hidden');

    const startX = Math.floor(this.cols / 2);
    const startY = Math.floor(this.rows / 2);
    this.snake = [{ x: startX, y: startY }, { x: startX - 1, y: startY }, { x: startX - 2, y: startY }];
    this.dx = 1; this.dy = 0;
    this.nextDx = 1; this.nextDy = 0;
    this.score = 0;
    this.scoreVal.innerText = '0';
    this.placeFood();

    this.lastFrameTime = performance.now();
    requestAnimationFrame((t) => this.gameLoop(t));
  }

  private gameLoop(timestamp: number) {
    if (!this.isGameActive) return;

    // Throttle speed (simulating setInterval but with rAF)
    if (timestamp - this.lastFrameTime > this.GAME_SPEED) {
      this.updatePhysics();
      this.drawGame();
      this.lastFrameTime = timestamp;
    }

    requestAnimationFrame((t) => this.gameLoop(t));
  }

  private updatePhysics() {
    this.dx = this.nextDx; this.dy = this.nextDy;
    let newX = this.snake[0].x + this.dx;
    let newY = this.snake[0].y + this.dy;

    if (newX < 0) newX = this.cols - 1;
    if (newX >= this.cols) newX = 0;
    if (newY < 0) newY = this.rows - 1;
    if (newY >= this.rows) newY = 0;

    // Self collision
    if (this.snake.some(s => s.x === newX && s.y === newY)) {
      this.gameOver();
      return;
    }

    const head = { x: newX, y: newY };
    this.snake.unshift(head);

    if (head.x === this.food.x && head.y === this.food.y) {
      this.score += 10;
      this.scoreVal.innerText = this.score.toString();
      this.placeFood();
    } else {
      this.snake.pop();
    }
  }

  private drawGame() {
    // Clear only the game layer! Background stays intact.
    this.ctxGame.clearRect(0, 0, this.canvasGame.width, this.canvasGame.height);

    // Dimming Effect (Draw semi-transparent black on top of game layer)
    // This dims the background effectively because Game Layer is on top of BG Layer
    this.ctxGame.fillStyle = 'rgba(0, 0, 0, 0.45)';
    this.ctxGame.fillRect(0, 0, this.canvasGame.width, this.canvasGame.height);

    // Food
    this.ctxGame.fillStyle = '#DC2626';
    this.ctxGame.fillRect(
      this.food.x * this.tileSize + 2,
      this.food.y * this.tileSize + 2,
      this.tileSize - 4,
      this.tileSize - 4
    );

    // Snake
    this.snake.forEach((segment, i) => {
      this.ctxGame.fillStyle = i === 0 ? '#E0E0E0' : '#FFFFFF';
      this.ctxGame.fillRect(
        segment.x * this.tileSize + 1,
        segment.y * this.tileSize + 1,
        this.tileSize - 2,
        this.tileSize - 2
      );
    });
  }

  private placeFood() {
    let valid = false;
    while (!valid) {
      this.food = { x: Math.floor(Math.random() * this.cols), y: Math.floor(Math.random() * this.rows) };
      valid = !this.snake.some(s => s.x === this.food.x && s.y === this.food.y);
    }
  }

  private gameOver() {
    this.isGameActive = false;
    this.uiIntro.classList.remove('opacity-0');
    this.uiScore.classList.add('hidden');
    // Hide game layer so the bright background shows through undimmed
    this.canvasGame.classList.add('hidden'); 
  }

  private handleInput(e: KeyboardEvent) {
    if (!this.isGameActive) return;
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) e.preventDefault();
    if (e.key === 'Escape') { this.gameOver(); return; }

    const key = e.key.toLowerCase();
    if ((key === 'arrowup' || key === 'w') && this.dy !== 1) { this.nextDx = 0; this.nextDy = -1; }
    if ((key === 'arrowdown' || key === 's') && this.dy !== -1) { this.nextDx = 0; this.nextDy = 1; }
    if ((key === 'arrowleft' || key === 'a') && this.dx !== 1) { this.nextDx = -1; this.nextDy = 0; }
    if ((key === 'arrowright' || key === 'd') && this.dx !== -1) { this.nextDx = 1; this.nextDy = 0; }
  }
}