// VoxSync - AI Voice Generator Landing Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Audio Player Functionality
    const audioPlayer = {
        currentAudio: null,
        isPlaying: false,
        currentVoice: 'narrator',
        
        // Sample audio URLs (in a real app, these would be actual audio files)
        audioFiles: {
            narrator: 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIG2m98OScTgwOUarm7blmGgU7k9n1unEiBC13yO/eizEIHWq+8+OWT',
            young: 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIG2m98OScTgwOUarm7blmGgU7k9n1unEiBC13yO/eizEIHWq+8+OWT',
            elderly: 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIG2m98OScTgwOUarm7blmGgU7k9n1unEiBC13yO/eizEIHWq+8+OWT'
        },
        
        init: function() {
            this.setupEventListeners();
            this.createAudioElement();
        },
        
        setupEventListeners: function() {
            const voiceOptions = document.querySelectorAll('.voice-option');
            const playButtons = document.querySelectorAll('.play-btn');
            
            voiceOptions.forEach(option => {
                option.addEventListener('click', (e) => {
                    const voice = option.dataset.voice;
                    this.selectVoice(voice);
                });
            });
            
            playButtons.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const voice = btn.dataset.audio;
                    this.togglePlay(voice);
                });
            });
        },
        
        createAudioElement: function() {
            this.audioElement = new Audio();
            this.audioElement.addEventListener('timeupdate', () => this.updateProgress());
            this.audioElement.addEventListener('ended', () => this.onAudioEnded());
            this.audioElement.addEventListener('loadstart', () => this.onLoadStart());
            this.audioElement.addEventListener('canplay', () => this.onCanPlay());
        },
        
        selectVoice: function(voice) {
            // Remove active class from all options
            document.querySelectorAll('.voice-option').forEach(option => {
                option.classList.remove('active');
            });
            
            // Add active class to selected option
            document.querySelector(`[data-voice="${voice}"]`).classList.add('active');
            
            this.currentVoice = voice;
            
            // If audio is playing, switch to new voice
            if (this.isPlaying) {
                this.stopAudio();
                setTimeout(() => this.playAudio(), 100);
            }
        },
        
        togglePlay: function(voice) {
            if (this.isPlaying && this.currentVoice === voice) {
                this.pauseAudio();
            } else {
                this.selectVoice(voice);
                this.playAudio();
            }
        },
        
        playAudio: function() {
            if (!this.audioElement) return;
            
            // Set audio source
            this.audioElement.src = this.audioFiles[this.currentVoice];
            
            // Play audio
            this.audioElement.play().then(() => {
                this.isPlaying = true;
                this.updatePlayButton();
                this.startProgressAnimation();
            }).catch(error => {
                console.log('Audio play failed:', error);
                this.showDemoMessage();
            });
        },
        
        pauseAudio: function() {
            if (this.audioElement) {
                this.audioElement.pause();
                this.isPlaying = false;
                this.updatePlayButton();
            }
        },
        
        stopAudio: function() {
            if (this.audioElement) {
                this.audioElement.pause();
                this.audioElement.currentTime = 0;
                this.isPlaying = false;
                this.updatePlayButton();
                this.updateProgress();
            }
        },
        
        updatePlayButton: function() {
            const playBtn = document.querySelector(`[data-audio="${this.currentVoice}"]`);
            if (playBtn) {
                const icon = playBtn.querySelector('i');
                if (this.isPlaying) {
                    icon.className = 'fas fa-pause';
                    playBtn.classList.add('playing');
                } else {
                    icon.className = 'fas fa-play';
                    playBtn.classList.remove('playing');
                }
            }
        },
        
        updateProgress: function() {
            if (!this.audioElement) return;
            
            const progress = (this.audioElement.currentTime / this.audioElement.duration) * 100;
            const progressFill = document.querySelector('.progress-fill');
            const currentTimeEl = document.querySelector('.current-time');
            const totalTimeEl = document.querySelector('.total-time');
            
            if (progressFill) {
                progressFill.style.width = `${progress || 0}%`;
            }
            
            if (currentTimeEl) {
                currentTimeEl.textContent = this.formatTime(this.audioElement.currentTime);
            }
            
            if (totalTimeEl) {
                totalTimeEl.textContent = this.formatTime(this.audioElement.duration);
            }
        },
        
        startProgressAnimation: function() {
            // Simulate progress for demo purposes
            let progress = 0;
            const interval = setInterval(() => {
                if (!this.isPlaying) {
                    clearInterval(interval);
                    return;
                }
                
                progress += 2;
                const progressFill = document.querySelector('.progress-fill');
                if (progressFill) {
                    progressFill.style.width = `${Math.min(progress, 100)}%`;
                }
                
                if (progress >= 100) {
                    clearInterval(interval);
                    this.onAudioEnded();
                }
            }, 100);
        },
        
        formatTime: function(seconds) {
            if (!seconds || isNaN(seconds)) return '0:00';
            
            const mins = Math.floor(seconds / 60);
            const secs = Math.floor(seconds % 60);
            return `${mins}:${secs.toString().padStart(2, '0')}`;
        },
        
        onAudioEnded: function() {
            this.isPlaying = false;
            this.updatePlayButton();
            this.updateProgress();
        },
        
        onLoadStart: function() {
            console.log('Loading audio...');
        },
        
        onCanPlay: function() {
            console.log('Audio ready to play');
        },
        
        showDemoMessage: function() {
            // Show a demo message since we don't have real audio files
            const messages = [
                "🎵 Demo: Narrator voice - Professional, clear delivery",
                "🎵 Demo: Young Adult voice - Energetic and engaging", 
                "🎵 Demo: Elderly voice - Warm and experienced"
            ];
            
            const message = messages[this.currentVoice === 'narrator' ? 0 : this.currentVoice === 'young' ? 1 : 2];
            
            // Create a temporary notification
            const notification = document.createElement('div');
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: var(--accent-color);
                color: var(--primary-bg);
                padding: 15px 20px;
                border-radius: 10px;
                font-weight: 600;
                z-index: 1000;
                animation: slideIn 0.3s ease;
            `;
            notification.textContent = message;
            
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.style.animation = 'slideOut 0.3s ease';
                setTimeout(() => {
                    document.body.removeChild(notification);
                }, 300);
            }, 3000);
        }
    };
    
    // Smooth scrolling for navigation links
    function initSmoothScrolling() {
        const navLinks = document.querySelectorAll('a[href^="#"]');
        
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const topBarHeight = document.querySelector('.top-bar').offsetHeight;
                    const offsetTop = targetSection.offsetTop - headerHeight - topBarHeight - 20;
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
    
    // Add scroll effect to header
    function initHeaderScrollEffect() {
        const header = document.querySelector('.header');
        let lastScrollTop = 0;
        
        window.addEventListener('scroll', function() {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            if (scrollTop > 100) {
                header.style.background = 'rgba(45, 27, 105, 0.95)';
                header.style.backdropFilter = 'blur(10px)';
            } else {
                header.style.background = 'var(--primary-bg)';
                header.style.backdropFilter = 'none';
            }
            
            lastScrollTop = scrollTop;
        });
    }
    
    // Add animation on scroll
    function initScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);
        
        // Observe elements for animation
        const animatedElements = document.querySelectorAll('.use-case-card, .feature-item, .pricing-card, .accordion-item');
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }
    
    // Add CSS animations
    function addCSSAnimations() {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
            
            @keyframes pulse {
                0% {
                    box-shadow: 0 0 0 0 rgba(0, 238, 255, 0.7);
                }
                70% {
                    box-shadow: 0 0 0 10px rgba(0, 238, 255, 0);
                }
                100% {
                    box-shadow: 0 0 0 0 rgba(0, 238, 255, 0);
                }
            }
            
            .play-btn.playing {
                animation: pulse 2s infinite;
            }
        `;
        document.head.appendChild(style);
    }
    
    // Initialize all functionality
    function init() {
        audioPlayer.init();
        initSmoothScrolling();
        initHeaderScrollEffect();
        initScrollAnimations();
        addCSSAnimations();
        
        // Add loading animation
        document.body.style.opacity = '0';
        setTimeout(() => {
            document.body.style.transition = 'opacity 0.5s ease';
            document.body.style.opacity = '1';
        }, 100);
    }
    
    // Start the application
    init();
    
    // Add some interactive effects
    document.addEventListener('mousemove', function(e) {
        const cursor = document.querySelector('.cursor');
        if (!cursor) {
            const newCursor = document.createElement('div');
            newCursor.className = 'cursor';
            newCursor.style.cssText = `
                position: fixed;
                width: 20px;
                height: 20px;
                background: var(--accent-color);
                border-radius: 50%;
                pointer-events: none;
                z-index: 9999;
                opacity: 0.7;
                transition: transform 0.1s ease;
            `;
            document.body.appendChild(newCursor);
        }
        
        const cursorEl = document.querySelector('.cursor');
        cursorEl.style.left = e.clientX - 10 + 'px';
        cursorEl.style.top = e.clientY - 10 + 'px';
    });
    
    // Add hover effects to interactive elements
    const interactiveElements = document.querySelectorAll('button, .voice-option, .use-case-card, .pricing-card');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', function() {
            const cursor = document.querySelector('.cursor');
            if (cursor) {
                cursor.style.transform = 'scale(1.5)';
                cursor.style.background = 'var(--accent-hover)';
            }
        });
        
        el.addEventListener('mouseleave', function() {
            const cursor = document.querySelector('.cursor');
            if (cursor) {
                cursor.style.transform = 'scale(1)';
                cursor.style.background = 'var(--accent-color)';
            }
        });
    });
});
