(function() {
  // Configuration
  const CONFIG = {
    WIDGET_ID: "YOUR_WIDGET_ID", 
    API_URL: "YOUR_API_URL",
    PRIMARY_COLOR: "#000000",
  };

  const PROMPTS = [
    "What services do you offer?",
    "Do you have same-day delivery?",
    "Can I customize a bouquet?",
    "What are your delivery hours?"
  ];

  // Pixel Art Avatar
  const BOT_AVATAR = `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" shape-rendering="crispEdges" style="width: 100%; height: 100%;">
    <rect x="10" y="2" width="12" height="6" fill="#FFFFFF"/>
    <rect x="14" y="3" width="4" height="2" fill="#9B8CFF"/>
    <rect x="6" y="6" width="4" height="12" fill="#F4B942"/>
    <rect x="22" y="8" width="4" height="6" fill="#F4B942"/>
    <rect x="10" y="8" width="12" height="10" fill="#F2B8A2"/>
    <rect x="12" y="11" width="3" height="3" fill="#FFFFFF"/>
    <rect x="17" y="11" width="3" height="3" fill="#FFFFFF"/>
    <rect x="13" y="12" width="1" height="2" fill="#000000"/>
    <rect x="18" y="12" width="1" height="2" fill="#000000"/>
    <rect x="8" y="18" width="16" height="10" fill="#2C2F38"/>
    <rect x="6" y="20" width="2" height="6" fill="#F2B8A2"/>
    <rect x="24" y="20" width="2" height="6" fill="#F2B8A2"/>
    <rect x="10" y="2" width="12" height="1" fill="#000000"/>
    <rect x="10" y="28" width="12" height="1" fill="#000000"/>
  </svg>
  `;

  // Toggle Icon
  const TOGGLE_ICON = `
  <svg width="30" height="30" viewBox="0 0 1120 1120" fill="none" xmlns="http://www.w3.org/2000/svg" style="width: 60%; height: 60%;">
    <path fill-rule="evenodd" clip-rule="evenodd" d="M252 434C252 372.144 302.144 322 364 322H770C831.856 322 882 372.144 882 434V614.459L804.595 585.816C802.551 585.06 800.94 583.449 800.184 581.405L763.003 480.924C760.597 474.424 751.403 474.424 748.997 480.924L711.816 581.405C711.06 583.449 709.449 585.06 707.405 585.816L606.924 622.997C600.424 625.403 600.424 634.597 606.924 637.003L707.405 674.184C709.449 674.94 711.06 676.551 711.816 678.595L740.459 756H629.927C629.648 756.476 629.337 756.945 628.993 757.404L578.197 825.082C572.597 832.543 561.403 832.543 555.803 825.082L505.007 757.404C504.663 756.945 504.352 756.476 504.073 756H364C302.144 756 252 705.856 252 644V434ZM633.501 471.462C632.299 468.212 627.701 468.212 626.499 471.462L619.252 491.046C618.874 492.068 618.068 492.874 617.046 493.252L597.462 500.499C594.212 501.701 594.212 506.299 597.462 507.501L617.046 514.748C618.068 515.126 618.874 515.932 619.252 516.954L626.499 536.538C627.701 539.788 632.299 539.788 633.501 536.538L640.748 516.954C641.126 515.932 641.932 515.126 642.954 514.748L662.538 507.501C665.788 506.299 665.788 501.701 662.538 500.499L642.954 493.252C641.932 492.874 641.126 492.068 640.748 491.046L633.501 471.462Z" fill="white"></path>
    <path d="M771.545 755.99C832.175 755.17 881.17 706.175 881.99 645.545L804.595 674.184C802.551 674.94 800.94 676.551 800.184 678.595L771.545 755.99Z" fill="white"></path>
  </svg>
  `;

  // Inject CSS
  const style = document.createElement('style');
  style.innerHTML = `
    #bot-widget-container {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      position: fixed;
      bottom: 24px;
      right: 24px;
      z-index: 999999;
    }
    #bot-widget-button {
      width: 60px;
      height: 60px;
      border-radius: 50%;
      background: ${CONFIG.PRIMARY_COLOR};
      box-shadow: 0 4px 14px rgba(0,0,0,0.16);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.2s, background-color 0.2s;
    }
    #bot-widget-button:hover {
      transform: scale(1.05);
    }
    #bot-widget-window {
      position: absolute;
      bottom: 80px;
      right: 0;
      width: 380px;
      height: 600px;
      max-height: 80vh;
      background: white;
      border-radius: 12px;
      box-shadow: 0 5px 40px rgba(0,0,0,0.16);
      display: none;
      flex-direction: column;
      overflow: hidden;
      border: 1px solid #e5e7eb;
      opacity: 0;
      transform: translateY(10px);
      transition: opacity 0.2s, transform 0.2s;
    }
    #bot-widget-window.open {
      display: flex;
      opacity: 1;
      transform: translateY(0);
    }
    .bot-header {
      background: ${CONFIG.PRIMARY_COLOR};
      color: white;
      padding: 16px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid #333;
    }
    .bot-header-left {
        display: flex;
        align-items: center;
        gap: 12px;
    }
    .bot-avatar-small {
      width: 32px;
      height: 32px;
      background: rgba(255,255,255,0.15);
      border-radius: 50%;
      padding: 4px;
      flex-shrink: 0;
      overflow: hidden;
    }
    .bot-header-info h3 {
      margin: 0;
      font-size: 16px;
      font-weight: 600;
      line-height: normal;
    }
    .bot-close {
      background: none;
      border: none;
      color: white;
      cursor: pointer;
      opacity: 0.8;
      padding: 4px;
      display: flex;
    }
    .bot-close:hover { opacity: 1; }
    
    #bot-messages {
      flex: 1;
      padding: 24px 20px;
      overflow-y: auto;
      background: #ffffff;
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
    
    /* Rich Greeting Message Styles */
    .message-container {
        display: flex;
        flex-direction: column;
        gap: 8px;
        max-width: 85%;
        align-self: flex-start;
    }
    .message-rich {
        background: #F3F4F6;
        padding: 16px;
        border-radius: 12px;
        border-top-left-radius: 4px;
        color: #1F2937;
        font-size: 14px;
        line-height: 1.5;
        box-shadow: 0 1px 2px rgba(0,0,0,0.05);
    }
    .message-rich-header {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 8px;
    }
    .message-rich-avatar {
        width: 20px;
        height: 20px;
        background: #000;
        border-radius: 50%;
        padding: 2px;
        flex-shrink: 0;
    }
    .message-rich-name {
        font-weight: 600;
        font-size: 13px;
        color: #111;
    }

    .message {
      max-width: 85%;
      padding: 12px 16px;
      border-radius: 12px;
      font-size: 14px;
      line-height: 1.5;
    }
    .message.bot {
      background: #F3F4F6;
      color: #1F2937;
      border: none;
      align-self: flex-start;
      border-top-left-radius: 4px;
    }
    .message.user {
      background: ${CONFIG.PRIMARY_COLOR};
      color: white;
      align-self: flex-end;
      border: none;
      border-top-right-radius: 4px;
    }
    
    /* Suggesion Chips */
    .suggestion-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        justify-content: flex-end; /* Align to right like user messages */
        margin-top: auto; /* Push to bottom of message area if needed */
        margin-bottom: 10px;
    }
    .suggestion-chip {
        background: white;
        border: 1px solid #e5e7eb;
        border-radius: 9999px;
        padding: 8px 16px;
        font-size: 13px;
        color: #374151;
        cursor: pointer;
        transition: all 0.2s;
    }
    .suggestion-chip:hover {
        background: #f9fafb;
        border-color: #d1d5db;
    }
    
    .bot-footer {
        padding: 16px 20px;
        background: white;
        border-top: none; 
        display: flex;
        flex-direction: column;
        gap: 0px;
    }
    
    /* Privacy Banner */
    .privacy-banner {
        font-size: 11px;
        color: #6b7280;
        margin-bottom: 12px;
        text-align: center;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        background: #f9fafb;
        padding: 8px;
        border-radius: 8px;
    }
    .privacy-banner a {
        color: #4b5563;
        text-decoration: underline;
    }
    .privacy-close {
        cursor: pointer;
        opacity: 0.5;
        margin-left: 4px;
    }
    
    .bot-input-container {
      display: flex;
      align-items: center;
      background: white;
      border: 1px solid #e5e7eb;
      border-radius: 9999px;
      padding: 6px 6px 6px 20px;
      transition: border-color 0.2s;
      box-shadow: 0 1px 2px rgba(0,0,0,0.05);
    }
    .bot-input-container:focus-within {
        border-color: ${CONFIG.PRIMARY_COLOR};
        box-shadow: 0 0 0 2px rgba(0,0,0,0.05);
    }
    #bot-input {
      flex: 1;
      border: none;
      outline: none;
      font-size: 14px;
      padding: 8px 0;
      background: transparent;
      color: #111;
    }
    #bot-send-btn {
      background: ${CONFIG.PRIMARY_COLOR};
      color: white;
      border: none;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: opacity 0.2s;
    }
    #bot-send-btn:hover {
        opacity: 0.9;
    }
    #bot-send-btn:disabled {
      background: #f3f4f6;
      color: #9ca3af;
      cursor: not-allowed;
    }
    .powered-by {
        text-align: center;
        font-size: 11px;
        color: #9ca3af;
        margin-top: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 4px;
    }
    .powered-by svg { opacity: 0.6; }

    .typing-dots {
      display: flex;
      gap: 4px;
      padding: 16px;
      background: #F3F4F6;
      border-radius: 12px;
      align-self: flex-start;
      border-top-left-radius: 4px;
      width: fit-content;
      margin-bottom: 20px;
    }
    .dot {
      width: 6px;
      height: 6px;
      background: #9ca3af;
      border-radius: 50%;
      animation: bounce 1.4s infinite ease-in-out both;
    }
    .dot:nth-child(1) { animation-delay: -0.32s; }
    .dot:nth-child(2) { animation-delay: -0.16s; }
    @keyframes bounce {
      0%, 80%, 100% { transform: scale(0); }
      40% { transform: scale(1); }
    }
  `;
  document.head.appendChild(style);

  // Create UI Elements
  const container = document.createElement('div');
  container.id = 'bot-widget-container';

  container.innerHTML = `
    <div id="bot-widget-window">
      <!-- Header -->
      <div class="bot-header">
        <div class="bot-header-left">
            <div class="bot-avatar-small">${BOT_AVATAR}</div>
            <div class="bot-header-info">
                <h3>Florist Assistant</h3>
            </div>
        </div>
        <button class="bot-close">
           <!-- Three Dots Icon -->
           <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle></svg>
        </button>
      </div>

      <!-- Messages -->
      <div id="bot-messages">
        <!-- Initial Greeting (Rich) -->
        <div class="message-container">
            <div class="message-rich">
                <div class="message-rich-header">
                    <div class="message-rich-avatar">${BOT_AVATAR}</div>
                    <span class="message-rich-name">Florist Assistant</span>
                </div>
                👋 Hi! I am the Florist Assistant, ask me anything about flowers!
            </div>
        </div>
        
        <div class="message bot">
            By the way, you can ask me to help you find the perfect bouquet for any occasion! 😲
        </div>

        <div class="suggestion-chips">
            ${PROMPTS.map(p => `<button class="suggestion-chip">${p}</button>`).join('')}
        </div>
      </div>
      
      <!-- Footer -->
      <div class="bot-footer">
          <div class="privacy-banner" id="privacy-banner">
            By chatting, you agree to our <a href="#">privacy policy</a>.
            <span class="privacy-close">✕</span>
          </div>

          <form class="bot-input-container">
            <input type="text" id="bot-input" placeholder="Message..." autocomplete="off">
            <button type="submit" id="bot-send-btn" disabled>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
            </button>
          </form>
          <div class="powered-by">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg> 
            Powered by Repllix
          </div>
      </div>
    </div>

    <!-- Toggle Button -->
    <div id="bot-widget-button">
      ${TOGGLE_ICON}
    </div>
  `;
  document.body.appendChild(container);

  // Logic
  const button = container.querySelector('#bot-widget-button');
  const windowEl = container.querySelector('#bot-widget-window');
  const closeBtn = container.querySelector('.bot-close');
  const form = container.querySelector('.bot-input-container'); 
  const input = container.querySelector('#bot-input');
  const messagesEl = container.querySelector('#bot-messages');
  const sendBtn = container.querySelector('#bot-send-btn');
  const privacyBanner = document.getElementById('privacy-banner');
  const privacyClose = container.querySelector('.privacy-close');
  const chips = container.querySelectorAll('.suggestion-chip');

  let isOpen = false;

  const toggleOpen = () => {
    isOpen = !isOpen;
    if (isOpen) {
      windowEl.classList.add('open');
      button.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;
    } else {
      windowEl.classList.remove('open');
      button.innerHTML = TOGGLE_ICON;
    }
  };

  button.addEventListener('click', toggleOpen);
  closeBtn.addEventListener('click', toggleOpen); // Header close/dots also minimizes

  // Handle Privacy Banner
  privacyClose.addEventListener('click', () => {
      privacyBanner.style.display = 'none';
  });

  // Handle Chips
  chips.forEach(chip => {
      chip.addEventListener('click', () => {
          const text = chip.textContent;
          handleUserMessage(text);
      });
  });

  const addMessage = (text, type) => {
    const div = document.createElement('div');
    div.className = `message ${type}`;
    div.textContent = text;
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  };

  const showTyping = () => {
    const div = document.createElement('div');
    div.className = 'typing-dots';
    div.id = 'bot-typing';
    div.innerHTML = '<div class="dot"></div><div class="dot"></div><div class="dot"></div>';
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  };

  const removeTyping = () => {
    const typing = document.getElementById('bot-typing');
    if (typing) typing.remove();
  };

  const handleUserMessage = (text) => {
    if (!text) return;
    
    // User message
    addMessage(text, "user");
    input.value = '';
    sendBtn.disabled = true;
    
    // Remove suggestions after interaction (optional, but cleaner)
    const chipContainer = container.querySelector('.suggestion-chips');
    if (chipContainer) chipContainer.style.display = 'none';

    // Simulate API call
    showTyping();
    
    setTimeout(() => {
      removeTyping();
      addMessage("I'm just a demo bot right now, but I love your choice! 🌷", "bot");
    }, 1000);
  }

  input.addEventListener('input', () => {
      sendBtn.disabled = !input.value.trim();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    handleUserMessage(input.value.trim());
  });

})();
