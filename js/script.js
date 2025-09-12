// Create floating particles
function createParticles() {
    const particlesContainer = document.getElementById('particles');

    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 8 + 's';
        particle.style.animationDuration = (Math.random() * 4 + 6) + 's';
        particlesContainer.appendChild(particle);
    }
}

// Menu button interactions
document.getElementById('playBtn').addEventListener('click', function () {
    console.log('Play button clicked - no redirect');
});

document.getElementById('characterBtn').addEventListener('click', function () {
    document.getElementById('characterModal').style.display = 'flex';
});

document.getElementById('exitBtn').addEventListener('click', function () {
    document.getElementById('exitModal').style.display = 'flex';
});

// Modal controls
document.getElementById('closeCharacterModal').addEventListener('click', function () {
    document.getElementById('characterModal').style.display = 'none';
});

document.getElementById('cancelExit').addEventListener('click', function () {
    document.getElementById('exitModal').style.display = 'none';
});

document.getElementById('confirmExit').addEventListener('click', function () {
    window.close();
});

// Close modals when clicking outside
document.getElementById('characterModal').addEventListener('click', function (e) {
    if (e.target === this) {
        this.style.display = 'none';
    }
});

document.getElementById('exitModal').addEventListener('click', function (e) {
    if (e.target === this) {
        this.style.display = 'none';
    }
});

// Character system initialization
const characters = [
    { name: 'Ari', avatar: './Characters/ca1.png' },
    { name: 'Eve', avatar: './Characters/ca2.png' },
    { name: 'Archer', avatar: './Characters/ca3.png' },
    { name: 'Rogue', avatar: './Characters/ca4.png' },
    { name: 'Mystic', avatar: './Characters/ca5.png' },
    { name: 'Paladin', avatar: './Characters/ca6.png' }
];

let selectedCharacter = null;

// Load saved character selection
function loadSelectedCharacter() {
    const saved = localStorage.getItem('selectedCharacter');
    if (saved !== null) {
        selectedCharacter = parseInt(saved);
        updateCharacterDisplay();
        updateCharacterSelection();
    }
}

// Save character selection
function saveSelectedCharacter() {
    if (selectedCharacter !== null) {
        localStorage.setItem('selectedCharacter', selectedCharacter.toString());
    }
}

// Update character display on main menu
function updateCharacterDisplay() {
    const display = document.getElementById('selectedCharacterDisplay');
    const avatar = document.getElementById('mainCharacterAvatar');
    const name = document.getElementById('mainCharacterName');

    if (selectedCharacter !== null) {
        avatar.innerHTML = `<img src="${characters[selectedCharacter].avatar}" alt="${characters[selectedCharacter].name}" />`;
        name.textContent = characters[selectedCharacter].name;
        display.style.display = 'flex';
    } else {
        avatar.innerHTML = `<img src="./Characters/default.png" alt="No Character" />`;
        name.textContent = 'No Character';
        display.style.display = 'flex';
    }
}

// Update character selection in modal
function updateCharacterSelection() {
    const slots = document.querySelectorAll('.character-slot');
    slots.forEach((slot, index) => {
        if (index === selectedCharacter) {
            slot.classList.add('selected');
        } else {
            slot.classList.remove('selected');
        }
    });
}

// Build character grid dynamically
function buildCharacterGrid() {
    const grid = document.getElementById('characterGrid');
    grid.innerHTML = '';

    characters.forEach((char, index) => {
        const slot = document.createElement('div');
        slot.className = 'character-slot';
        slot.dataset.character = index;

        slot.innerHTML = `
            <div class="character-avatar">
                <img src="${char.avatar}" alt="${char.name}">
            </div>
            <div class="character-name">${char.name}</div>
        `;

        slot.addEventListener('click', function () {
            selectedCharacter = index;
            updateCharacterSelection();
            updateCharacterDisplay();
            saveSelectedCharacter();
        });

        grid.appendChild(slot);
    });
}

// Initialize
createParticles();
buildCharacterGrid();
setupCharacterSelection();
loadSelectedCharacter();
