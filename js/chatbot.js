document.addEventListener("DOMContentLoaded", () => {
  const widgetHTML = `
    <button class="ai-widget-btn" id="ai-toggle-btn">✦ AI Concierge</button>
    <div class="ai-chat-window" id="ai-chat-window">
      <div class="ai-chat-header">
        <span>Intru Life AI Specialist</span>
        <button id="ai-close-btn" style="background:none;border:none;color:var(--text-muted);cursor:pointer;font-size:1.2rem;">✕</button>
      </div>
      <div class="ai-chat-messages" id="ai-messages">
        <div class="msg-bot">Welcome to Intru Life. Ask me about our custom drum kits, guitars, bass, tenor saxophones, stage keyboards, or GCash checkout.</div>
      </div>
      <form class="ai-chat-input" id="ai-form">
        <input type="text" id="ai-input" placeholder="Ask about instruments..." required autocomplete="off">
        <button type="submit">Send</button>
      </form>
    </div>
  `;

  document.body.insertAdjacentHTML("beforeend", widgetHTML);

  const toggleBtn = document.getElementById("ai-toggle-btn");
  const closeBtn = document.getElementById("ai-close-btn");
  const chatWin = document.getElementById("ai-chat-window");
  const aiForm = document.getElementById("ai-form");
  const aiInput = document.getElementById("ai-input");
  const aiMessages = document.getElementById("ai-messages");

  toggleBtn.addEventListener("click", () => chatWin.classList.toggle("open"));
  closeBtn.addEventListener("click", () => chatWin.classList.remove("open"));

  aiForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const userText = aiInput.value.trim();
    if (!userText) return;

    aiMessages.insertAdjacentHTML("beforeend", `<div class="msg-user">${userText}</div>`);
    aiInput.value = "";

    const reply = generateConciergeReply(userText.toLowerCase());
    setTimeout(() => {
      aiMessages.insertAdjacentHTML("beforeend", `<div class="msg-bot">${reply}</div>`);
      aiMessages.scrollTop = aiMessages.scrollHeight;
    }, 350);
  });
});

function generateConciergeReply(q) {
  if (q.includes("drum")) {
    return "Our <strong>Aurelia Custom Maple Drum Kit</strong> (₱85,000) features North American rock maple shells and 24k gold-plated hardware—ideal for studio and live touring.";
  }
  if (q.includes("electric")) {
    return "The <strong>Vespera Sovereign Electric Guitar</strong> (₱62,000) pairs a flamed mahogany body with custom Alnico V humbuckers for warm, articulate sustain.";
  }
  if (q.includes("bass")) {
    return "For low-end authority, inspect the <strong>Monarch 5-String Jazz Bass</strong> (₱58,500) featuring an active 3-band EQ preamp and roasted maple neck.";
  }
  if (q.includes("sax")) {
    return "Our <strong>Velour Brass Tenor Saxophone</strong> (₱74,000) is hand-engraved with Italian Pisoni leather pads for rich jazz and orchestral projection.";
  }
  if (q.includes("acoustic")) {
    return "The <strong>Nocturne Grand Auditorium Acoustic</strong> (₱46,000) combines a solid Sitka spruce top with Indian rosewood back and sides.";
  }
  if (q.includes("keyboard") || q.includes("piano")) {
    return "The <strong>Opus 88 Weighted Stage Keyboard</strong> (₱69,000) offers graded hammer-action keys and flagship concert grand sound engines.";
  }
  if (q.includes("gcash") || q.includes("pay") || q.includes("payment")) {
    return "We exclusively accept <strong>GCash QR</strong> payments. Add instruments to your vault, scan our official GCash QR code at checkout, and enter your 13-digit GCash Reference Number.";
  }
  return "I can recommend band instruments (Drums, Electric/Acoustic/Bass Guitars, Saxophone, Stage Keyboard) or guide you through GCash checkout. Which instrument are you auditioning?";
}