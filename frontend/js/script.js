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
        document.getElementById('playBtn').addEventListener('click', function() {
            // No action - just button press effect
            console.log('Play button clicked - no redirect');
        });
        
        document.getElementById('characterBtn').addEventListener('click', function() {
            document.getElementById('characterModal').style.display = 'flex';
        });
        
        document.getElementById('exitBtn').addEventListener('click', function() {
            document.getElementById('exitModal').style.display = 'flex';
        });
        
        // Modal controls
        document.getElementById('closeCharacterModal').addEventListener('click', function() {
            document.getElementById('characterModal').style.display = 'none';
        });

        document.getElementById('cancelExit').addEventListener('click', function() {
            document.getElementById('exitModal').style.display = 'none';
        });
        
        document.getElementById('confirmExit').addEventListener('click', function() {
            window.close();
        });
        
        
        function updateButtonFocus() {
            buttons.forEach((btn, index) => {
                if (index === currentButton) {
                    btn.style.boxShadow = '0 0 20px rgba(139,0,0,0.8), 0 8px 16px rgba(0,0,0,0.8)';
                    btn.style.background = 'linear-gradient(145deg, #7D3A2A, #5D2A1F)';
                    btn.style.transform = 'translateY(-2px)';
                    btn.style.color = '#F5E6D3';
                } else {
                    btn.style.boxShadow = '0 6px 12px rgba(0,0,0,0.6)';
                    btn.style.background = 'linear-gradient(145deg, #5D2A1A, #3D1A0F)';
                    btn.style.transform = 'translateY(0)';
                    btn.style.color = '#E8D5B7';
                }
            });
        }
        
        // Close modals when clicking outside
        document.getElementById('characterModal').addEventListener('click', function(e) {
            if (e.target === this) {
                this.style.display = 'none';
            }
        });
        
        document.getElementById('exitModal').addEventListener('click', function(e) {
            if (e.target === this) {
                this.style.display = 'none';
            }
        });
        
        // Character system initialization
        const characters = [
            { name: 'Wizard', avatar: '🧙‍♂️' },
            { name: 'Knight', avatar: '⚔️' },
            { name: 'Archer', avatar: '🏹' },
            { name: 'Rogue', avatar: '🗡️' },
            { name: 'Mystic', avatar: '🔮' },
            { name: 'Paladin', avatar: '🛡️' }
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
                avatar.textContent = characters[selectedCharacter].avatar;
                name.textContent = characters[selectedCharacter].name;
                display.style.display = 'block';
            } else {
                display.style.display = 'none';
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

        // Character selection event listeners
        function setupCharacterSelection() {
            const slots = document.querySelectorAll('.character-slot');
            slots.forEach((slot, index) => {
                slot.addEventListener('click', function() {
                    selectedCharacter = index;
                    updateCharacterSelection();
                    updateCharacterDisplay();
                    saveSelectedCharacter();
                });
            });
        }
        
        // Initialize
        createParticles();
        updateButtonFocus();
        setupCharacterSelection();
        loadSelectedCharacter();