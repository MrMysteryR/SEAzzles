var rows = 5;
var columns = 5;
var currTile;
var otherTile;
var score = 0;

// To track the correct positions
var initialPositions = [];
var puzzle;

window.onload = function() {
    // Extract the puzzle parameter from the URL
    const urlParams = new URLSearchParams(window.location.search);
    puzzle = urlParams.get('puzzle') || "1"; // Default to 1 if no parameter is provided

    initializeBoard();
    document.getElementById("resetButton").addEventListener("click", function() {
        resetGame();
    });
}

function initializeBoard() {
    if (localStorage.getItem(`puzzleCompleted_${puzzle}`) === 'true') {
        // Puzzle already completed, show completed image and fact
        alert("Congratulations, You have completed the puzzle! Claim your prize at your last stop, just contact your handler for more details.");
        displayCompletedImage("board");
        displayCompletedImage("complete");
        displayPuzzleFact();
        return;
    }

    let pieces = [];
    initialPositions = [];
    
    for (let i = 1; i <= rows * columns; i++) {
        pieces.push(i.toString()); // Generate puzzle piece names
    }

    initialPositions = [...pieces]; // Store the initial correct positions
    pieces.reverse();

    for (let i = 0; i < pieces.length; i++) {
        let j = Math.floor(Math.random() * pieces.length);
        // Swap
        let tmp = pieces[i];
        pieces[i] = pieces[j];
        pieces[j] = tmp;
    }

    let board = document.getElementById("board");
    board.innerHTML = ""; // Clear the board

    for (let i = 0; i < pieces.length; i++) {
        let tile = document.createElement("img");
        tile.src = `images/${puzzle}/${pieces[i]}.jpg`; // Adjust path if necessary

        // DRAG FUNCTIONALITY
        tile.addEventListener("dragstart", dragStart); // click on image to drag
        tile.addEventListener("dragover", dragOver);   // drag an image
        tile.addEventListener("dragenter", dragEnter); // dragging an image into another one
        tile.addEventListener("dragleave", dragLeave); // dragging an image away from another one
        tile.addEventListener("drop", dragDrop);       // drop an image onto another one
        tile.addEventListener("dragend", dragEnd);     // after you completed dragDrop

        board.append(tile);
    }

    // Initialize score based on correct positions
    updateScore();
    displayCompletedImage("complete");
}

function resetGame() {
    localStorage.removeItem(`puzzleCompleted_${puzzle}`);
    initializeBoard();
    let factContainer = document.getElementById("fact-container");
    factContainer.innerHTML = ""; // Clear previous facts
}

function updateScore() {
    let tiles = document.getElementById("board").getElementsByTagName("img");
    score = 0;
    for (let i = 0; i < tiles.length; i++) {
        let imgName = tiles[i].src.split('/').pop(); // Get the image name
        let number = getNumberFromFilename(imgName); // Get the number from the image name

        if (getNumberFromFilename(initialPositions[i]) === number) {
            score++;
        }
    }
    document.getElementById("turns").innerText = score;
}

// DRAG TILES
function dragStart() {
    currTile = this;
}

function dragOver(e) {
    e.preventDefault();
}

function dragEnter(e) {
    e.preventDefault();
}

function dragLeave() {}

function dragDrop() {
    if (currTile != null)
        otherTile = this;
}

function dragEnd() {
    if (currTile.src.includes("blank")) {
        return;
    }
    let currImg = currTile.src;
    let otherImg = otherTile.src;
    currTile.src = otherImg;
    otherTile.src = currImg;

    // Extract filename from URL
    let currImgName = currTile.src.split('/').pop(); 
    let otherImgName = otherTile.src.split('/').pop(); 

    // Get the numerical part from the filename
    let currNumber = getNumberFromFilename(currImgName);
    let otherNumber = getNumberFromFilename(otherImgName);

    // Find the index of the tiles in the DOM
    let tiles = document.getElementById("board").getElementsByTagName("img");
    let currIndex = Array.prototype.indexOf.call(tiles, currTile);
    let otherIndex = Array.prototype.indexOf.call(tiles, otherTile);

    // Check if the tiles are in the correct position
    let currCorrectBefore = getNumberFromFilename(initialPositions[currIndex]) == currNumber;
    let otherCorrectBefore = getNumberFromFilename(initialPositions[otherIndex]) == otherNumber;

    let currCorrectAfter = getNumberFromFilename(initialPositions[currIndex]) == otherNumber;
    let otherCorrectAfter = getNumberFromFilename(initialPositions[otherIndex]) == currNumber;

    if (currCorrectBefore && !currCorrectAfter) {
        score++;
    } else if (!currCorrectBefore && currCorrectAfter) {
        score--;
    }

    if (otherCorrectBefore && !otherCorrectAfter) {
        score++;
    } else if (!otherCorrectBefore && otherCorrectAfter) {
        score--;
    }

    document.getElementById("turns").innerText = score;

    currTile = null;
    otherTile = null;

    checkCompletion();
}

// Function to extract number from filename
function getNumberFromFilename(filename) {
    let matches = filename.match(/\d+/);
    return matches ? parseInt(matches[0]) : null;
}

function checkCompletion() {
    let tiles = document.getElementById("board").getElementsByTagName("img");
    let completed = true;

    for (let i = 0; i < tiles.length; i++) {
        let imgName = tiles[i].src.split('/').pop(); // Get the image name
        let number = getNumberFromFilename(imgName); // Get the number from the image name

        if (getNumberFromFilename(initialPositions[i]) !== number) {
            completed = false;
            break;
        }
    }

    if (completed) {
        localStorage.setItem(`puzzleCompleted_${puzzle}`, 'true'); 
        displayCompletedImage("board");
        displayPuzzleFact();
        alert("Congratulations, You have completed the puzzle! Claim your prize at your last stop, just contact your handler for more details.");
    }
}

function displayCompletedImage(containerId) {
    let container = document.getElementById(containerId);
    container.innerHTML = "";

    let completedImage = document.createElement("img");
    completedImage.src = `images/${puzzle}/26.jpg`;
    completedImage.style.width = "99.7%"; 
    completedImage.style.height = "auto";

    container.appendChild(completedImage);
}

const puzzleFacts = {
    "Brunei": "Sultan Omar Ali Saifuddien Mosque features golden domes and an artificial lagoon.",
    "Cambodia": "Angkor Wat is one of the largest monuments in the world.",
    "Indonesia": "Borobudur Temple is the world's largest buddhist temple.",
    "Laos": "Pha That Luang is a national symbol of laos.",
    "Malaysia": "Petronas Twin Towers is a symbol of modern Malaysia and is the largest twin towers in the world.",
    "Myanmar": "Bagan is an ancient city known for buddhist temples, pagodas, and stupas.",
    "Philippines": "Chocolate Hills is considered as one of the 7 wonders of the world.",
    "Singapore": "Marina Bay Sands is known for its 3 towers topped with a sky park.",
    "Thailand": "Grand Palace is a complex of buildings at the heart of bangkok.",
    "Vietnam": "Ha Long Bay is known for its emerald waters and thousands of towering limestone islands.",
};

function displayPuzzleFact() {
    let factContainer = document.getElementById("fact-container");
    let fact = puzzleFacts[puzzle] || "No fact available for this puzzle.";
    factContainer.innerHTML = ""; // Clear previous facts

    let factElement = document.createElement("p");
    factElement.textContent = fact;
    factContainer.appendChild(factElement);
}