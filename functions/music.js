// Initialize the background music
let backgroundMusic = new Audio("music/ASEAN Music.mp3");
backgroundMusic.loop = true;
backgroundMusic.volume = 0.3;

var backgroundMusicStatus = 0;
var savedPlaybackPosition = 0;

// Retrieve the music state and playback position from sessionStorage if they exist
let musicState = sessionStorage.getItem('backgroundMusicStatus');
if (musicState) {
    backgroundMusicStatus = parseInt(musicState);
}

let playbackPosition = sessionStorage.getItem('playbackPosition');
if (playbackPosition) {
    savedPlaybackPosition = parseFloat(playbackPosition);
}

// Function to save playback position before unloading the page
window.addEventListener('beforeunload', function () {
    sessionStorage.setItem('playbackPosition', backgroundMusic.currentTime);
    sessionStorage.setItem('backgroundMusicStatus', backgroundMusicStatus);
});



// Play or mute background music based on saved state
function playBackgroundMusic() {
    if (backgroundMusicStatus == 0) {
        document.getElementById("mute-btn-img").setAttribute("src", "assets/header/volume.png");
        backgroundMusic.play();
        backgroundMusic.volume = 0.3;
    } else if (backgroundMusicStatus == 1){
        document.getElementById("mute-btn-img").setAttribute("src", "assets/header/mute.png");
        backgroundMusic.pause();
        backgroundMusic.volume = 0;
    }
}

backgroundMusic.currentTime = savedPlaybackPosition - 1;

function muteBackgroundMusic() {
    if (backgroundMusicStatus == 1) {
        document.getElementById("mute-btn-img").setAttribute("src", "assets/header/mute.png");
        backgroundMusic.pause();
        backgroundMusic.volume = 0;
        backgroundMusicStatus = 0;
        sessionStorage.setItem('backgroundMusicStatus', backgroundMusicStatus);
    } else if (backgroundMusicStatus == 0) {
        document.getElementById("mute-btn-img").setAttribute("src", "assets/header/volume.png");
        backgroundMusic.play();
        backgroundMusic.volume = 0.3;
        backgroundMusicStatus = 1;
        sessionStorage.setItem('backgroundMusicStatus', backgroundMusicStatus);
    }
}

// Ensure the play button event listener is set after the DOM is loaded
window.addEventListener("DOMContentLoaded", function () {
    document.body.addEventListener("mouseover", function () {
        playBackgroundMusic();
    });
});

// Add the mute button event listener
document.addEventListener("DOMContentLoaded", function () {
    let muteBtn = document.getElementById("mute-header-btn");
    if (muteBtn) {
        muteBtn.addEventListener("click", muteBackgroundMusic);
    }
});