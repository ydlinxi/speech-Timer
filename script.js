class ToastmastersTimer {
    constructor() {
        this.totalSeconds = 0;
        this.remainingSeconds = 0;
        this.timerInterval = null;
        this.isRunning = false;
        this.speechType = 'short';
        
        this.greenTime = 0;
        this.yellowTime = 0;
        this.redTime = 0;
        this.bellTime = 0;
        
        this.greenTriggered = false;
        this.yellowTriggered = false;
        this.redTriggered = false;
        this.bellTriggered = false;
        
        this.init();
    }
    
    init() {
        this.setupElements();
        this.setupEventListeners();
        this.updateSignalDetails();
    }
    
    setupElements() {
        this.timeValue = document.getElementById('time-value');
        this.timeLabel = document.getElementById('time-label');
        this.timeCircle = document.getElementById('time-circle');
        this.progressFill = document.getElementById('progress-fill');
        this.statusText = document.getElementById('status-text');
        
        this.greenCard = document.getElementById('green-card');
        this.yellowCard = document.getElementById('yellow-card');
        this.redCard = document.getElementById('red-card');
        
        this.greenDetail = document.getElementById('green-detail');
        this.yellowDetail = document.getElementById('yellow-detail');
        this.redDetail = document.getElementById('red-detail');
        
        this.speechTypeSelect = document.getElementById('speech-type');
        this.durationInput = document.getElementById('duration');
        
        this.startBtn = document.getElementById('start-btn');
        this.pauseBtn = document.getElementById('pause-btn');
        this.resetBtn = document.getElementById('reset-btn');
    }
    
    setupEventListeners() {
        this.startBtn.addEventListener('click', () => this.start());
        this.pauseBtn.addEventListener('click', () => this.pause());
        this.resetBtn.addEventListener('click', () => this.reset());
        
        this.speechTypeSelect.addEventListener('change', () => {
            this.speechType = this.speechTypeSelect.value;
            this.updateSignalDetails();
            if (!this.isRunning) {
                this.reset();
            }
        });
        
        this.durationInput.addEventListener('change', () => {
            if (!this.isRunning) {
                this.reset();
            }
        });
    }
    
    updateSignalDetails() {
        const duration = parseInt(this.durationInput.value);
        
        if (this.speechType === 'short') {
            this.greenTime = 60;
            this.yellowTime = 30;
            this.redTime = 0;
            this.bellTime = -15;
            
            this.greenDetail.textContent = '剩1分钟';
            this.yellowDetail.textContent = '剩30秒';
            this.redDetail.textContent = '结束';
        } else {
            this.greenTime = 120;
            this.yellowTime = 60;
            this.redTime = 0;
            this.bellTime = -30;
            
            this.greenDetail.textContent = '剩2分钟';
            this.yellowDetail.textContent = '剩1分钟';
            this.redDetail.textContent = '结束';
        }
    }
    
    start() {
        if (this.isRunning) return;
        
        if (this.remainingSeconds === 0) {
            this.totalSeconds = parseInt(this.durationInput.value) * 60;
            this.remainingSeconds = this.totalSeconds;
            this.updateSignalDetails();
        }
        
        this.isRunning = true;
        this.timeCircle.classList.add('running');
        this.statusText.textContent = '演讲中...';
        
        this.timerInterval = setInterval(() => {
            this.remainingSeconds--;
            this.updateDisplay();
            this.checkSignals();
            
            if (this.remainingSeconds <= this.bellTime - 10) {
                this.pause();
                this.statusText.textContent = '时间已到！';
            }
        }, 1000);
    }
    
    pause() {
        if (!this.isRunning) return;
        
        this.isRunning = false;
        this.timeCircle.classList.remove('running');
        clearInterval(this.timerInterval);
        
        if (this.remainingSeconds > 0) {
            this.statusText.textContent = '已暂停';
        }
    }
    
    reset() {
        this.isRunning = false;
        clearInterval(this.timerInterval);
        
        this.totalSeconds = parseInt(this.durationInput.value) * 60;
        this.remainingSeconds = this.totalSeconds;
        
        this.greenTriggered = false;
        this.yellowTriggered = false;
        this.redTriggered = false;
        this.bellTriggered = false;
        
        this.timeCircle.classList.remove('running', 'green-light', 'yellow-light', 'red-light');
        this.greenCard.classList.remove('active');
        this.yellowCard.classList.remove('active');
        this.redCard.classList.remove('active');
        
        this.progressFill.className = 'progress-fill';
        
        this.updateDisplay();
        this.statusText.textContent = '就绪';
    }
    
    updateDisplay() {
        const minutes = Math.floor(Math.abs(this.remainingSeconds) / 60);
        const seconds = Math.abs(this.remainingSeconds) % 60;
        
        const displayMinutes = minutes.toString().padStart(2, '0');
        const displaySeconds = seconds.toString().padStart(2, '0');
        
        if (this.remainingSeconds >= 0) {
            this.timeValue.textContent = `${displayMinutes}:${displaySeconds}`;
        } else {
            this.timeValue.textContent = `-${displayMinutes}:${displaySeconds}`;
        }
        
        const progress = ((this.totalSeconds - this.remainingSeconds) / (this.totalSeconds + Math.abs(this.bellTime))) * 100;
        this.progressFill.style.width = `${Math.min(progress, 100)}%`;
    }
    
    checkSignals() {
        if (this.remainingSeconds === this.greenTime && !this.greenTriggered) {
            this.greenTriggered = true;
            this.greenCard.classList.add('active');
            this.timeCircle.classList.add('green-light');
            this.playBellSound();
            this.timeLabel.textContent = '绿牌 - 继续演讲';
        }
        
        if (this.remainingSeconds === this.yellowTime && !this.yellowTriggered) {
            this.yellowTriggered = true;
            this.greenCard.classList.remove('active');
            this.yellowCard.classList.add('active');
            this.timeCircle.classList.remove('green-light');
            this.timeCircle.classList.add('yellow-light');
            this.progressFill.classList.add('yellow');
            this.playBellSound();
            this.timeLabel.textContent = '黄牌 - 准备结束';
        }
        
        if (this.remainingSeconds === this.redTime && !this.redTriggered) {
            this.redTriggered = true;
            this.yellowCard.classList.remove('active');
            this.redCard.classList.add('active');
            this.timeCircle.classList.remove('yellow-light');
            this.timeCircle.classList.add('red-light');
            this.progressFill.classList.remove('yellow');
            this.progressFill.classList.add('red');
            this.playBellSound();
            this.timeLabel.textContent = '红牌 - 请结束';
        }
        
        if (this.remainingSeconds === this.bellTime && !this.bellTriggered) {
            this.bellTriggered = true;
            this.playBellSound();
            this.playBellSound();
            this.timeLabel.textContent = '按铃 - 超时警告';
        }
    }
    
    playBellSound() {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(400, audioContext.currentTime + 0.1);
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.2);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new ToastmastersTimer();
});