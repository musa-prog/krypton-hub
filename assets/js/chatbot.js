(function(){
  const toggle = document.getElementById('kh-chat-toggle');
  const chat = document.getElementById('kh-chat');
  const closeBtn = chat && chat.querySelector('.kh-chat-close');
  const form = chat && chat.querySelector('.kh-chat-form');
  const input = chat && chat.querySelector('.kh-chat-input');
  const messages = chat && chat.querySelector('.kh-chat-messages');

  if(!chat || !toggle) return;

  function openChat(){
    chat.classList.remove('hidden');
    chat.setAttribute('aria-hidden','false');
    toggle.setAttribute('aria-expanded','true');
    input && input.focus();
  }
  function closeChat(){
    chat.classList.add('hidden');
    chat.setAttribute('aria-hidden','true');
    toggle.setAttribute('aria-expanded','false');
  }

  toggle.addEventListener('click', ()=>{
    if(chat.classList.contains('hidden')) openChat(); else closeChat();
  });
  closeBtn.addEventListener('click', closeChat);

  // Simple rule-based responses about Krypton Hub
  const replies = [
    {test:/\b(service|services)\b/i, reply:"We offer security systems, power solutions (including solar), automated gates, internet & intercoms, and swimming pools. Which would you like to know more about?"},
    {test:/\b(security|surveillance|access)\b/i, reply:"Our security solutions include CCTV, access control, intrusion detection and professional installations tailored for homes and businesses."},
    {test:/\b(power|solar|battery|inverter)\b/i, reply:"We design and install solar energy systems, inverters, battery backups and full electrical solutions for reliable power."},
    {test:/\b(pool|swim|minipool|pools)\b/i, reply:"We design and build residential and commercial swimming pools with professional engineering and finishes. Tell us your pool size or budget for a quote."},
    {test:/\b(contact|email|phone)\b/i, reply:"You can reach us at +254 710 186 277 or info@example.com. Would you like to leave a message here?"},
    {test:/\b(hours|time|open)\b/i, reply:"Our hours are Sunday–Friday 9 AM–6 PM and Saturday 9 AM–4 PM."},
    {test:/\b(address|location|where)\b/i, reply:"We're based in Kiambu County, Thika. For exact directions, please visit our Contact section or ask for a map."},
    {test:/\b(price|cost|quote|estimate)\b/i, reply:"Pricing depends on project scope. Share some project details (type, size, location) and we'll provide an estimate or arrange a site visit."},
    {test:/\b(portfolio|projects|work)\b/i, reply:"You can view our past projects in the Portfolio section. Which project type interests you (Security, Power, Gates, Pools)?"},
    {test:/\b(team|support|engineer)\b/i, reply:"Our team is made up of experienced engineers, technicians, and project managers. Tell us what you need and we'll connect the right specialist."}
  ];

  function appendMessage(text, who='bot'){
    const wrap = document.createElement('div');
    wrap.className = 'kh-msg '+(who==='user'?'user':'bot');
    const bubble = document.createElement('div');
    bubble.className = 'bubble';
    bubble.textContent = text;
    wrap.appendChild(bubble);
    messages.appendChild(wrap);
    messages.scrollTop = messages.scrollHeight;
  }

  function generateReply(text){
    for(const r of replies){
      if(r.test.test(text)) return r.reply;
    }
    return "Thanks for asking — could you clarify a little more? You can also email info@example.com or call +254 710 186 277.";
  }

  function handleSend(){
    const value = input.value && input.value.trim();
    if(!value) return;
    appendMessage(value,'user');
    input.value = '';
    // show typing indicator
    const typing = document.createElement('div');
    typing.className = 'kh-msg bot';
    const bubble = document.createElement('div');
    bubble.className='bubble';
    bubble.textContent = 'Typing...';
    typing.appendChild(bubble);
    messages.appendChild(typing);
    messages.scrollTop = messages.scrollHeight;
    setTimeout(()=>{
      messages.removeChild(typing);
      const reply = generateReply(value);
      appendMessage(reply,'bot');
      // persist last messages in localStorage (simple)
      saveHistory();
    }, 700 + Math.min(1600, value.length*30));
  }

  form.addEventListener('submit', (e)=>{ e.preventDefault(); handleSend(); });
  chat.querySelector('.kh-chat-send').addEventListener('click', handleSend);

  // simple localStorage history
  function saveHistory(){
    try{
      const items = Array.from(messages.querySelectorAll('.kh-msg')).map(n=>({who:n.classList.contains('user')?'user':'bot',text:n.textContent}));
      localStorage.setItem('kh_chat_history', JSON.stringify(items));
    }catch(e){/*ignore*/}
  }
  function loadHistory(){
    try{
      const raw = localStorage.getItem('kh_chat_history');
      if(!raw) return;
      const items = JSON.parse(raw);
      items.forEach(it=>appendMessage(it.text, it.who));
    }catch(e){/*ignore*/}
  }

  // initial greeting
  function greet(){
    appendMessage('Hi! I\'m Krypton Hub assistant. Ask me about our services, contact, or hours.','bot');
  }

  loadHistory();
  if(messages.children.length===0) greet();

})();
