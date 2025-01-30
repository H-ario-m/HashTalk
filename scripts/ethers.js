let metamask;
let address;
let contract;

const check = () => {
  if (!window.ethereum) {
    alert('You do not have MetaMask installed. Please install it from https://metamask.io/')
  }
}

const login = async () => {
  check()
  await ethereum.request({ method: 'eth_requestAccounts' });

  metamask = new ethers.BrowserProvider(window.ethereum);

  const signer = await metamask.getSigner();
  address = await signer.getAddress();
  contract = new ethers.Contract("0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512", abi, signer)
}

const chats = async (lazy) => {
  try {
    const msg = await contract.getMessages();
    const json = JSON.parse(JSON.stringify(msg))
    const data = lazy ? [...json, lazy] : json
    const ownerAddress = await contract.getOwner();

    let html = ''

    for (const chat of data) {
      const date = new Date(Number(chat[2])).toLocaleString()
      const isMe = address.toLowerCase() === chat[0].toLowerCase()
      // const isOwner = ownerAddress.toLowerCase() === chat[0].toLowerCase()

      // Styles for cards
      const containerClass = isMe ? 'justify-end' : 'justify-start'
      const cardClass = isMe
        ? 'bg-gradient-to-br from-indigo-600 to-purple-600 text-white rounded-2xl rounded-tr-sm shadow-xl shadow-indigo-500/10'
        : 'bg-slate-800/80 backdrop-blur-md border border-slate-700/50 text-slate-100 rounded-2xl rounded-tl-sm shadow-lg'

      const metaClass = isMe ? 'text-indigo-200' : 'text-slate-400'
      const timeClass = isMe ? 'text-indigo-300/60' : 'text-slate-600'
      const alignMeta = isMe ? 'items-end' : 'items-start'

      html += `
      <div class="flex w-full ${containerClass} animate-fade-in-up">
        <div class="flex flex-col ${alignMeta} max-w-[80%]">
          
          <!-- Sender Name -->
          <div class="text-[10px] uppercase tracking-widest font-bold mb-1 px-1 ${metaClass}">
            ${isMe ? 'You' : `${chat[0].substring(0, 6)}...${chat[0].substring(38)}`}
          </div>

          <!-- Message Card -->
          <div class="${cardClass} px-4 py-3 relative group transition-transform hover:scale-[1.01]">
            <p class="text-sm leading-relaxed">${chat[1]}</p>
          </div>

          <!-- Timestamp -->
          <div class="text-[9px] mt-1 px-1 font-medium ${timeClass}">
            ${date}
          </div>

        </div>
      </div>
      `
    }

    document.getElementById('messages').innerHTML = html
    // Auto scroll to bottom
    const messageContainer = document.getElementById('messages');
    messageContainer.scrollTop = messageContainer.scrollHeight;

  } catch (e) {
    console.error(e);
    // Suppress repeated alerts if polling, but good for debugging initially
    // alert("Error loading messages: " + e.message); 
  }
}

const send = async () => {
  const text = document.getElementById('text').value?.trim();
  if (!text) return;

  try {
    const tx = await contract.sendMessage(address, text, String(Date.now()));
    await tx.wait(); // Wait for confirmation

    // Optimistic update (optional, but calling chats() redraws efficiently)
    await chats()

    document.getElementById('text').value = ''
  } catch (err) {
    console.error(err);
    alert("Transaction Failed: " + (err.reason || err.message));
  }
}

window.ethereum.on("accountsChanged", async (accounts) => {
  window.location.reload()
});

window.addEventListener('load', async () => {
  if (!address) {
    document.getElementById('identity').classList.add('hidden')
    document.getElementById('login').classList.remove('hidden')
    document.getElementById('alert')?.classList?.remove('hidden')
  }

  // Auto-connect if already allowed
  // await check()

  // Note: We don't auto-login strict to let user click the button, 
  // but if they are already connected, we can try:
  try {
    const accounts = await ethereum.request({ method: 'eth_accounts' });
    if (accounts.length > 0) {
      await login();
    }
  } catch (e) { console.log(e) }

  if (address) {
    await chats()
    document.getElementById('identity').classList.remove('hidden')
    document.getElementById('login').classList.add('hidden')
    document.getElementById('alert')?.classList?.add('hidden')

    document.getElementById('address').innerText = address;

    // Poll for new messages every 3 seconds
    setInterval(() => {
      chats()
    }, 3000);
  }
})

