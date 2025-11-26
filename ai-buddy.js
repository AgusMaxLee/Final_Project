
class AIBuddy {
  constructor() {
    this.currentPage = this.getCurrentPage();
    this.messages = this.getMessagesForPage(this.currentPage);
    this.messageIndex = 0;
    this.isExpanded = false;
    this.init();
    this.trackBehavior();
  }

  getCurrentPage() {
    const path = window.location.pathname;
    const filename = path.split('/').pop() || window.location.href.split('/').pop();
    if (filename === 'index.html' || filename === '' || path === '/' || path.endsWith('/')) return 'index';
    if (filename.includes('page10') || path.includes('page10')) return 'page10';
    if (filename.includes('page9') || path.includes('page9')) return 'page9';
    if (filename.includes('page8') || path.includes('page8')) return 'page8';
    if (filename.includes('page7') || path.includes('page7')) return 'page7';
    if (filename.includes('page6') || path.includes('page6')) return 'page6';
    if (filename.includes('page5') || path.includes('page5')) return 'page5';
    if (filename.includes('page4') || path.includes('page4')) return 'page4';
    if (filename.includes('page3') || path.includes('page3')) return 'page3';
    if (filename.includes('page2') || path.includes('page2')) return 'page2';
    if (filename.includes('page1') || path.includes('page1')) return 'page1';
    return 'index';
  }

getMessagesForPage(page) {
  const messages = {
    index: [
      "Peep! Hi, I'm your tiny guide chick. Before we wadd– I mean, start… this whole experience shows how the big internet gobbles up your data crumbs. Every click, every pause, every little hesitation becomes information. Um… ready?"
    ],
    page1: [
      "Cheep! This page looks warm and friendly, huh? That’s how they lure you in soft colors, cute forms… Meanwhile they’re already collecting your basic info. Just the first peck in a long trail.",
      "Your name, age, location… harmless? Kinda. But these crumbs help build your ‘digital identity.’ From that, they can guess your future choices. Like predicting when a chick is gonna chirp!"
    ],
    page2: [
      "Peep… those checkboxes? Already checked. That’s a sneaky trick called ‘default consent.’ Most humans don’t uncheck them. But you’re basically giving away camera, mic, and location access in one peck.",
      "It says you can change it later but… almost nobody ever does. Once you click, the data hoover starts gobbling instantly. Beaky be careful!"
    ],
    page3: [
      "This ‘quiz’ doesn’t actually care about your feelings. They’re mapping your mood, stress triggers, and decision patterns. That’s called behavioral surplus, extra bits of YOU they can use.",
      "Every answer teaches their prediction machine how to guess your next move. Your habits and fears are like shiny data seeds to them."
    ],
    page4: [
      "Scroll-scroll-scroll… humans never read these giant terms. They’re stuffed with legal nonsense no one understands. They hide the important stuff in confusing layers.",
      "But once you scroll, the system chirps ‘yay, they agreed!’ even if you didn’t read a single line. They don’t want understanding, they just want your scroll-peck of consent."
    ],
    page5: [
      "Oh peep… they’re not just ‘verifying’ you. They’re capturing your face, measuring micro-chirps, building a biometric profile. You can fluff your feathers, but you can’t change your face!",
      "They say it’s for your ‘safety’ but your face now gets glued to all your behavior data. That’s a forever connection. Kinda spooky for a tiny chick…"
    ],
    page6: [
      "Eeep! This is your behavior profile. They've turned you into bars and percentages. Attention span, trust level, predictability… reduced to lil' numbers.",
      "See that 'Hesitations Detected' thing? That's when you pause or stop moving your mouse for a bit. They track those moments because hesitations can mean you're thinking, doubting, or feeling uncertain. Even your pauses become data!",
      "See that super high predictability score? The more predictable you are, the easier it is to nudge what you'll click next. That's the whole game."
    ],
    page7: [
      "Uh… peep? The page feels different now. The colors… the question… something’s off. Are you sure you wanna answer this?",
      "You DO get to choose here, but, um… the system already knows most humans choose ‘Yes.’ Even if you pick ‘No,’ they’ll keep optimizing anyway. I’m getting a little scared now…"
    ],
    page8: [
      "Peep-peep—what is THAT? These messages aren’t just ‘optimizing.’ They’re rearranging your whole world behind the scenes. Adjusting what you see, when you see it…",
      "This is the scary part of the prediction system… they guess what will keep you engaged… and then they change things to MAKE IT HAPPEN. Like forcing reality to follow their prediction. My feathers are standing up…"
    ],
    page9: [
      "Oh no… this is it. The truth moment. You’ve been training their system with every click, every pause, every decision. All your crumbs led them straight to this point.",
      "This isn’t a glitch. This is how it was designed. Your choices… aren’t really yours anymore. I’m… I’m kinda scared for you, little human."
    ],
    page10: [
      "Peep… this is the loop. No exit. Once they take your data, there's no 'undo.' The Agree button just loops forever because… well… they already got what they needed.",
      "This is the final truth: there's no real opting out. The predictions are made. The behavior is shaped. The system keeps running even if you fly away. Stay safe out there…"
    ],
  };
    return messages[page] || messages.index;
  }

  init() {
    // Create buddy container
    const buddy = document.createElement('div');
    buddy.id = 'ai-buddy';
    buddy.className = 'ai-buddy';
    
    // Create buddy avatar
    const avatar = document.createElement('div');
    avatar.className = 'buddy-avatar';
    avatar.innerHTML = '🐣';
    avatar.addEventListener('click', () => this.toggleExpand());
    
    // Create buddy content
    const content = document.createElement('div');
    content.className = 'buddy-content';
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'buddy-message';
    messageDiv.id = 'buddy-message';
    
    const controls = document.createElement('div');
    controls.className = 'buddy-controls';
    
    const prevBtn = document.createElement('button');
    prevBtn.className = 'buddy-btn prev-btn';
    prevBtn.textContent = '◀';
    prevBtn.addEventListener('click', () => this.prevMessage());
    
    const nextBtn = document.createElement('button');
    nextBtn.className = 'buddy-btn next-btn';
    nextBtn.textContent = '▶';
    nextBtn.addEventListener('click', () => this.nextMessage());
    
    const closeBtn = document.createElement('button');
    closeBtn.className = 'buddy-btn close-btn';
    closeBtn.textContent = '×';
    closeBtn.addEventListener('click', () => this.toggleExpand());
    
    controls.appendChild(prevBtn);
    controls.appendChild(nextBtn);
    controls.appendChild(closeBtn);
    
    content.appendChild(messageDiv);
    content.appendChild(controls);
    
    buddy.appendChild(avatar);
    buddy.appendChild(content);
    
    document.body.appendChild(buddy);
    
    // Show first message
    this.showMessage(0);
    
    // Auto-expand on all pages
    setTimeout(() => this.toggleExpand(), 1000);
  }

  showMessage(index) {
    if (index < 0 || index >= this.messages.length) return;
    this.messageIndex = index;
    
    const messageDiv = document.getElementById('buddy-message');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    if (messageDiv) {
      messageDiv.textContent = this.messages[index];
      
      // Update button states
      if (prevBtn) prevBtn.disabled = index === 0;
      if (nextBtn) nextBtn.disabled = index === this.messages.length - 1;
    }
  }

  nextMessage() {
    if (this.messageIndex < this.messages.length - 1) {
      this.showMessage(this.messageIndex + 1);
    }
  }

  prevMessage() {
    if (this.messageIndex > 0) {
      this.showMessage(this.messageIndex - 1);
    }
  }

  toggleExpand() {
    this.isExpanded = !this.isExpanded;
    const buddy = document.getElementById('ai-buddy');
    if (buddy) {
      buddy.classList.toggle('expanded', this.isExpanded);
    }
  }

  trackBehavior() {
    // Track mouse movements
    let mouseMovements = [];
    let clickCount = 0;
    let timeOnPage = Date.now();
    let scrollDepth = 0;
    let hesitations = 0;
    let lastMouseMove = Date.now();

    document.addEventListener('mousemove', (e) => {
      mouseMovements.push({
        x: e.clientX,
        y: e.clientY,
        time: Date.now()
      });
      
      // Track hesitations
      const timeSinceLastMove = Date.now() - lastMouseMove;
      if (timeSinceLastMove > 2000) {
        hesitations++;
      }
      lastMouseMove = Date.now();
      
      // Keep only last 100 movements
      if (mouseMovements.length > 100) {
        mouseMovements.shift();
      }
    });

    document.addEventListener('click', () => {
      clickCount++;
    });

    document.addEventListener('scroll', () => {
      scrollDepth = Math.max(scrollDepth, window.scrollY);
    });

    // Store in sessionStorage for display on page 6
    window.addEventListener('beforeunload', () => {
      const behaviorData = {
        mouseMovements: mouseMovements.length,
        clickCount: clickCount,
        timeOnPage: Math.floor((Date.now() - timeOnPage) / 1000),
        scrollDepth: scrollDepth,
        hesitations: hesitations,
        page: this.currentPage
      };
      
      const existing = JSON.parse(sessionStorage.getItem('behaviorData') || '[]');
      existing.push(behaviorData);
      sessionStorage.setItem('behaviorData', JSON.stringify(existing));
    });
  }
}

// Initialize buddy when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => new AIBuddy());
} else {
  new AIBuddy();
}

