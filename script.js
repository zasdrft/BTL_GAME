const canvas = document.getElementById('sandCanvas');
const ctx = canvas.getContext('2d');

// Set canvas size
canvas.width = 800;
canvas.height = 500;

// Sand particle grid
const cellSize = 2;
const cols = Math.floor(canvas.width / cellSize);
const rows = Math.floor(canvas.height / cellSize);
let grid = [];
let nextGrid = [];

// Initialize grids
function initGrids() {
    grid = [];
    nextGrid = [];
    for (let i = 0; i < cols; i++) {
        grid[i] = [];
        nextGrid[i] = [];
        for (let j = 0; j < rows; j++) {
            grid[i][j] = null;
            nextGrid[i][j] = null;
        }
    }
}

initGrids();

// Settings
let brushSize = 5;
let currentColor = '#f4a460';
let gravity = 5;
let isPaused = false;
let isDrawing = false;

// UI Elements
const brushSizeInput = document.getElementById('brushSize');
const brushSizeValue = document.getElementById('brushSizeValue');
const sandColorSelect = document.getElementById('sandColor');
const gravityInput = document.getElementById('gravity');
const gravityValue = document.getElementById('gravityValue');
const clearBtn = document.getElementById('clearBtn');
const pauseBtn = document.getElementById('pauseBtn');

// Event Listeners
brushSizeInput.addEventListener('input', (e) => {
    brushSize = parseInt(e.target.value);
    brushSizeValue.textContent = brushSize;
});

sandColorSelect.addEventListener('change', (e) => {
    currentColor = e.target.value;
});

gravityInput.addEventListener('input', (e) => {
    gravity = parseInt(e.target.value);
    gravityValue.textContent = gravity;
});

clearBtn.addEventListener('click', () => {
    initGrids();
});

pauseBtn.addEventListener('click', () => {
    isPaused = !isPaused;
    pauseBtn.textContent = isPaused ? 'Resume' : 'Pause';
});

// Mouse events
canvas.addEventListener('mousedown', (e) => {
    isDrawing = true;
    addSand(e);
});

canvas.addEventListener('mousemove', (e) => {
    if (isDrawing) {
        addSand(e);
    }
});

canvas.addEventListener('mouseup', () => {
    isDrawing = false;
});

canvas.addEventListener('mouseleave', () => {
    isDrawing = false;
});

// Touch events for mobile
canvas.addEventListener('touchstart', (e) => {
    e.preventDefault();
    isDrawing = true;
    const touch = e.touches[0];
    const rect = canvas.getBoundingClientRect();
    const mouseEvent = new MouseEvent('mousedown', {
        clientX: touch.clientX,
        clientY: touch.clientY
    });
    addSand(mouseEvent);
});

canvas.addEventListener('touchmove', (e) => {
    e.preventDefault();
    if (isDrawing) {
        const touch = e.touches[0];
        const rect = canvas.getBoundingClientRect();
        const mouseEvent = new MouseEvent('mousemove', {
            clientX: touch.clientX,
            clientY: touch.clientY
        });
        addSand(mouseEvent);
    }
});

canvas.addEventListener('touchend', (e) => {
    e.preventDefault();
    isDrawing = false;
});

// Add sand particles
function addSand(e) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = Math.floor((e.clientX - rect.left) * scaleX / cellSize);
    const y = Math.floor((e.clientY - rect.top) * scaleY / cellSize);

    for (let i = -brushSize; i <= brushSize; i++) {
        for (let j = -brushSize; j <= brushSize; j++) {
            if (i * i + j * j <= brushSize * brushSize) {
                const col = x + i;
                const row = y + j;
                if (col >= 0 && col < cols && row >= 0 && row < rows) {
                    if (grid[col][row] === null) {
                        grid[col][row] = currentColor;
                    }
                }
            }
        }
    }
}

// Check if position is valid
function isValid(col, row) {
    return col >= 0 && col < cols && row >= 0 && row < rows;
}

// Update sand physics
function updateSand() {
    if (isPaused) return;

    // Copy current grid to next grid
    for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
            nextGrid[i][j] = null;
        }
    }

    // Process each cell from bottom to top
    for (let j = rows - 1; j >= 0; j--) {
        for (let i = 0; i < cols; i++) {
            if (grid[i][j] !== null) {
                const color = grid[i][j];
                let moved = false;

                // Try to fall down based on gravity
                const fallDistance = Math.min(gravity, rows - j - 1);
                
                for (let fall = fallDistance; fall > 0; fall--) {
                    const below = j + fall;
                    if (isValid(i, below) && grid[i][below] === null && nextGrid[i][below] === null) {
                        nextGrid[i][below] = color;
                        moved = true;
                        break;
                    }
                }

                // If can't fall straight, try diagonal
                if (!moved) {
                    const dir = Math.random() < 0.5 ? -1 : 1;
                    const directions = [dir, -dir];

                    for (let d of directions) {
                        for (let fall = 1; fall <= Math.min(2, rows - j - 1); fall++) {
                            const newCol = i + d;
                            const newRow = j + fall;
                            if (isValid(newCol, newRow) && 
                                grid[newCol][newRow] === null && 
                                nextGrid[newCol][newRow] === null) {
                                nextGrid[newCol][newRow] = color;
                                moved = true;
                                break;
                            }
                        }
                        if (moved) break;
                    }
                }

                // If still can't move, stay in place
                if (!moved) {
                    nextGrid[i][j] = color;
                }
            }
        }
    }

    // Swap grids
    [grid, nextGrid] = [nextGrid, grid];
}

// Draw the sand
function draw() {
    // Clear canvas
    ctx.fillStyle = '#1a1a1a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw sand particles
    for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
            if (grid[i][j] !== null) {
                ctx.fillStyle = grid[i][j];
                ctx.fillRect(i * cellSize, j * cellSize, cellSize, cellSize);
            }
        }
    }
}

// Animation loop
function animate() {
    updateSand();
    draw();
    requestAnimationFrame(animate);
}

// Start animation
animate();
