<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>BetX — Casino &amp; Wallet</title>

  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />

  <script src="https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js"></script>
  <script src="https://www.gstatic.com/firebasejs/10.14.1/firebase-database-compat.js"></script>

  <script>
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
          colors: {
            bx: { bg: '#0d1520', card: '#16202c', input: '#1c2a3a', border: '#243447', blue: '#1677ff', green: '#00e701', muted: '#94a3b8' }
          }
        }
      }
    };
  </script>
  <style>
    html, body { background-color: #0d1520; color: #ffffff; font-family: 'Inter', system-ui, sans-serif; overflow-x: hidden; margin: 0; padding: 0; width: 100%; -webkit-tap-highlight-color: transparent; }
    .no-scrollbar::-webkit-scrollbar { display: none; }
    .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
    ::-webkit-scrollbar { width: 4px; height: 4px; }
    ::-webkit-scrollbar-track { background: #0d1520; }
    ::-webkit-scrollbar-thumb { background: #243447; border-radius: 9999px; }
    .glass-dock { background: rgba(13, 21, 32, 0.96); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); border: 1px solid rgba(36, 52, 71, 0.95); box-shadow: 0 10px 30px rgba(0, 0, 0, 0.75); }
    .modal-backdrop { background: rgba(5, 9, 15, 0.88); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); }
    .grad-aviator { background: linear-gradient(155deg, #4b1d36 0%, #8c2328 52%, #c94e16 100%); }
    .grad-mines { background: linear-gradient(155deg, #4e229e 0%, #2a3fc7 55%, #0e70e8 100%); }
    .grad-chicken { background: linear-gradient(155deg, #1b4d3e 0%, #6e2f24 55%, #c94a15 100%); }
    .grad-custom { background: linear-gradient(155deg, #1e293b 0%, #1677ff 65%, #0ea5e9 100%); }
    @keyframes rowIn { from { opacity: 0; transform: translateY(-6px); background-color: rgba(22, 119, 255, 0.22); } to { opacity: 1; transform: translateY(0); background-color: transparent; } }
    .wager-new { animation: rowIn 0.35s ease forwards; }
    select.bx-select { appearance: none; -webkit-appearance: none; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' stroke='%2394a3b8' stroke-width='2' viewBox='0 0 24 24'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 0.75rem center; background-size: 14px; padding-right: 2.25rem; }
  </style>
</head>
<body class="min-h-screen w-full bg-[#0d1520] text-white m-0 p-0">

  <div id="toast-container" class="fixed top-16 left-1/2 -translate-x-1/2 z-[200] flex flex-col gap-2 w-[calc(100%-24px)] max-w-md pointer-events-none"></div>

  <div class="w-full min-h-screen bg-[#0d1520] relative pb-28">
    <header class="sticky top-0 z-40 w-full bg-[#16202c] border-b border-[#243447]">
      <div class="w-full max-w-[520px] mx-auto px-4 h-14 flex items-center justify-between gap-2">
        <button type="button" onclick="switchView('lobby')" class="focus:outline-none active:scale-95 transition-transform">
          <span class="text-2xl font-black italic tracking-tight text-white font-serif select-none">BetX</span>
        </button>

        <div class="flex items-center gap-2 relative" id="account-menu-wrap">
          <button type="button" onclick="handleBalanceClick()" class="flex items-center gap-1.5 bg-[#0d1520] border-[1.5px] border-[#00e701] rounded-full px-3 py-1.5 text-xs font-extrabold tabular-nums text-white">
            <span class="w-2 h-2 rounded-full bg-[#00e701] animate-pulse"></span>
            <span id="header-balance">₹0.00</span>
          </button>

          <button type="button" id="account-menu-btn" onclick="handleAvatarClick(event)" title="Account" aria-haspopup="true" aria-expanded="false" class="w-8 h-8 rounded-full bg-[#1677ff] text-[11px] font-black text-white flex items-center justify-center">
            <span id="user-avatar">GO</span>
          </button>

          <div id="account-dropdown" class="hidden absolute right-0 top-[calc(100%+12px)] w-52 rounded-xl bg-[#16202c] border border-[#243447] shadow-2xl py-1.5 z-[120]">
            <div class="w-3 h-3 bg-[#16202c] border-l border-t border-[#243447] rotate-45 absolute -top-[7px] right-2.5 pointer-events-none"></div>
            <button type="button" onclick="accountMenuAction('profile')" class="w-full px-4 py-2.5 text-left text-sm font-bold text-white hover:bg-[#1c2a3a]">Profile</button>
            <button type="button" onclick="accountMenuAction('wallet')" class="w-full px-4 py-2.5 text-left text-sm font-bold text-white hover:bg-[#1c2a3a]">Wallet</button>
            <button type="button" onclick="accountMenuAction('vault')" class="w-full px-4 py-2.5 text-left text-sm font-bold text-white hover:bg-[#1c2a3a]">Vault</button>
            <button type="button" onclick="accountMenuAction('gift')" class="w-full px-4 py-2.5 text-left text-sm font-bold text-amber-400 hover:bg-[#1c2a3a]">Gift Code</button>
            <button type="button" onclick="accountMenuAction('vip')" class="w-full px-4 py-2.5 text-left text-sm font-bold text-white hover:bg-[#1c2a3a]">VIP</button>
            <button type="button" onclick="accountMenuAction('affiliate')" class="w-full px-4 py-2.5 text-left text-sm font-bold text-white hover:bg-[#1c2a3a]">Affiliate / Refer</button>
            <button type="button" onclick="accountMenuAction('statistics')" class="w-full px-4 py-2.5 text-left text-sm font-bold text-white hover:bg-[#1c2a3a]">Statistics</button>
            <button type="button" onclick="accountMenuAction('transactions')" class="w-full px-4 py-2.5 text-left text-sm font-bold text-white hover:bg-[#1c2a3a]">Transactions</button>
            <button type="button" onclick="accountMenuAction('mybets')" class="w-full px-4 py-2.5 text-left text-sm font-bold text-white hover:bg-[#1c2a3a]">My Bets</button>
            <button type="button" onclick="accountMenuAction('settings')" class="w-full px-4 py-2.5 text-left text-sm font-bold text-white hover:bg-[#1c2a3a]">Settings</button>
            <button type="button" onclick="accountMenuAction('support')" class="w-full px-4 py-2.5 text-left text-sm font-bold text-white hover:bg-[#1c2a3a]">Live support</button>
            <button type="button" onclick="accountMenuAction('signout')" class="w-full px-4 py-2.5 text-left text-sm font-bold text-red-300 hover:bg-[#1c2a3a]">Sign Out</button>
          </div>
        </div>
      </div>
    </header>

    <div id="announcement-banner" class="hidden w-full bg-[#16202c] border-b border-amber-500/40 px-4 py-2 text-center text-xs font-bold text-amber-300"></div>

    <div id="maintenance-overlay" class="hidden fixed inset-0 z-[180] bg-[#0d1520]/95 backdrop-blur-md flex items-center justify-center p-6 text-center">
      <div class="max-w-sm rounded-2xl bg-[#16202c] border border-amber-500/40 p-6 space-y-3 shadow-2xl">
        <div class="text-4xl">🔧</div>
        <h2 class="text-lg font-black text-white">Under Maintenance</h2>
        <p class="text-xs text-bx-muted">BetX is briefly paused while we update games or payment gateways.</p>
      </div>
    </div>

    <main class="w-full max-w-[520px] mx-auto px-4 pt-4 space-y-5">
      <section id="view-lobby" class="space-y-4">
        <div class="grid grid-cols-2 gap-3">
          <button type="button" onclick="filterByCategory('casino')" class="text-left rounded-2xl overflow-hidden bg-[#16202c] border border-[#243447] hover:border-[#1677ff]">
            <div class="h-28 bg-gradient-to-br from-[#2b9eff] to-[#1677ff] p-3.5 flex flex-col justify-between"><span class="text-sm font-black text-white">CASINO</span><span class="text-4xl self-center">🎰</span></div>
            <div class="px-3 py-2 flex items-center gap-1.5 text-[11px] text-bx-muted"><span class="w-2 h-2 rounded-full bg-[#00e701]"></span><span class="font-bold text-white">40,877</span> playing</div>
          </button>
          <button type="button" onclick="filterByCategory('originals')" class="text-left rounded-2xl overflow-hidden bg-[#16202c] border border-[#243447] hover:border-[#1677ff]">
            <div class="h-28 bg-gradient-to-br from-[#2b9eff] to-[#1677ff] p-3.5 flex flex-col justify-between"><span class="text-sm font-black text-white">ORIGINALS</span><span class="text-4xl self-center">🏆</span></div>
            <div class="px-3 py-2 flex items-center gap-1.5 text-[11px] text-bx-muted"><span class="w-2 h-2 rounded-full bg-[#00e701]"></span><span class="font-bold text-white">21,214</span> betting</div>
          </button>
        </div>

        <div class="relative">
          <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-bx-muted text-sm">🔍</span>
          <input id="game-search" type="text" oninput="filterGames()" placeholder="Search BetX Games..." class="w-full pl-10 pr-9 py-2.5 rounded-xl bg-[#16202c] border border-[#243447] text-xs font-semibold text-white" />
          <button type="button" id="search-clear" onclick="clearSearch()" class="hidden absolute right-3 top-1/2 -translate-y-1/2 text-bx-muted text-lg">&times;</button>
        </div>

        <div id="category-pills" class="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"></div>

        <div class="space-y-2.5">
          <div class="flex items-center justify-between">
            <h2 class="text-sm font-extrabold text-white">🔥 Games For You (No Game Login Needed)</h2>
            <button type="button" id="cat-reset-btn" onclick="clearSearch()" class="hidden text-[11px] font-bold text-[#1677ff]">Show All</button>
          </div>
          <div id="lobby-games-grid" class="grid grid-cols-3 gap-2.5"></div>
        </div>

        <div class="rounded-2xl bg-[#16202c] border border-[#243447] overflow-hidden">
          <div class="px-3.5 py-2.5 border-b border-[#243447] flex items-center justify-between">
            <h3 class="text-xs font-extrabold text-white">Live Casino Wagers</h3>
            <span class="flex items-center gap-1.5 text-[10px] font-bold text-[#00e701]"><span class="w-2 h-2 rounded-full bg-[#00e701] animate-pulse"></span> Live Sync</span>
          </div>
          <div class="overflow-x-auto no-scrollbar">
            <table class="w-full text-[11px]">
              <thead class="text-bx-muted border-b border-[#243447]">
                <tr><th class="py-2 px-3 text-left">Game</th><th class="py-2 px-2 text-left">Player</th><th class="py-2 px-2 text-right">Bet</th><th class="py-2 px-2 text-right">Mult</th><th class="py-2 px-3 text-right">Payout</th></tr>
              </thead>
              <tbody id="live-wagers-body" class="divide-y divide-[#243447]/60 tabular-nums"></tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="view-wallet" class="hidden">
        <div class="rounded-2xl bg-[#16202c] border border-[#243447] p-4 space-y-4">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2"><span>💼</span><h2 class="text-sm font-extrabold text-white">Wallet &amp; Gateway</h2></div>
            <div class="flex items-center gap-2">
              <button type="button" onclick="openGiftModal()" class="px-2.5 py-1 rounded-lg bg-[#0d1520] border border-amber-500/40 text-[10px] font-bold text-amber-300">🎁 Gift</button>
              <button type="button" onclick="openVaultModal()" class="px-2.5 py-1 rounded-lg bg-[#0d1520] border border-[#243447] text-[10px] font-bold text-white">🔒 Vault</button>
              <span class="text-[11px] font-bold text-bx-muted">Balance: <span id="wallet-balance-label" class="text-white tabular-nums">₹0.00</span></span>
            </div>
          </div>
          <div class="grid grid-cols-2 bg-[#0d1520] p-1 rounded-full border border-[#243447]">
            <button type="button" id="wtab-deposit" onclick="switchWalletTab('deposit')" class="py-2 rounded-full text-xs font-bold bg-[#1c2a3a] text-white">Deposit</button>
            <button type="button" id="wtab-withdraw" onclick="switchWalletTab('withdraw')" class="py-2 rounded-full text-xs font-semibold text-bx-muted">Withdraw</button>
          </div>
          <div id="demo-wallet-lock-banner" class="hidden p-3.5 rounded-xl bg-[#0d1520] border border-amber-500/40 text-amber-300 space-y-2.5">
            <p class="text-[11px] font-bold">Deposits &amp; Withdrawals are locked on the Instant Demo account.</p>
            <button type="button" onclick="logoutUser(); openAuthModal('register');" class="w-full py-2 rounded-lg bg-amber-500 text-[#0d1520] text-xs font-extrabold">Sign Out / Register</button>
          </div>
          <div id="panel-deposit" class="space-y-4">
            <div class="grid grid-cols-2 bg-[#0d1520] p-1 rounded-xl border border-[#243447]">
              <button type="button" id="dmode-crypto" onclick="switchDepositMode('crypto')" class="py-1.5 rounded-lg text-xs font-semibold text-bx-muted">Crypto</button>
              <button type="button" id="dmode-local" onclick="switchDepositMode('local')" class="py-1.5 rounded-lg text-xs font-bold bg-[#1c2a3a] text-white">UPI / Local</button>
            </div>
            <div class="grid grid-cols-2 gap-3">
              <select id="dep-network" onchange="updateDepositGateway()" class="bx-select w-full px-3 py-2.5 rounded-xl bg-[#1c2a3a] border border-[#243447] text-xs font-semibold text-white"></select>
              <input id="dep-amount" type="number" min="100" value="500" oninput="updateDepositGateway()" class="w-full px-3 py-2.5 rounded-xl bg-[#1c2a3a] border border-[#243447] text-xs font-bold text-white tabular-nums" />
            </div>
            <div class="grid grid-cols-4 gap-2">
              <button type="button" onclick="setDepAmount(200)" class="py-2 rounded-lg bg-[#1c2a3a] text-[11px] font-bold">₹200</button>
              <button type="button" onclick="setDepAmount(500)" class="py-2 rounded-lg bg-[#1c2a3a] text-[11px] font-bold">₹500</button>
              <button type="button" onclick="setDepAmount(1000)" class="py-2 rounded-lg bg-[#1c2a3a] text-[11px] font-bold">₹1,000</button>
              <button type="button" onclick="setDepAmount(5000)" class="py-2 rounded-lg bg-[#1c2a3a] text-[11px] font-bold">₹5,000</button>
            </div>

            <div class="p-4 rounded-2xl bg-[#0d1520] border border-[#243447] space-y-3.5">
              <div class="flex flex-col items-center justify-center gap-2">
                <button type="button" onclick="openQrZoom()" class="group relative w-48 h-48 sm:w-52 sm:h-52 rounded-2xl bg-white p-2.5 border border-[#243447] shadow-lg flex items-center justify-center overflow-hidden focus:outline-none" title="Tap to zoom QR">
                  <img id="dep-qr-img" src="https://api.qrserver.com/v1/create-qr-code/?size=320x320&data=upi%3A%2F%2Fpay%3Fpa%3Dbetxpay%40upi%26pn%3DBetX%26am%3D500%26cu%3DINR" alt="QR" class="w-full h-full object-contain rounded-xl" />
                  <span class="absolute bottom-2 right-2 px-2 py-0.5 rounded-md bg-[#0d1520]/90 text-[10px] font-bold text-white">Zoom</span>
                </button>
                <div id="dep-helper-text" class="text-xs font-extrabold text-[#00e701] text-center">Pay exact ₹500.00</div>
              </div>
              <div class="space-y-1.5 pt-2 border-t border-[#243447]/70">
                <div id="dep-id-label" class="text-[11px] text-bx-muted">Official Merchant UPI ID</div>
                <div class="flex items-center gap-2">
                  <input id="dep-id-value" type="text" readonly value="betxpay@upi" class="flex-1 min-w-0 px-3 py-2.5 rounded-xl bg-[#1c2a3a] border border-[#243447] text-xs font-bold text-white" />
                  <button type="button" onclick="copyDepositId()" class="px-3.5 py-2.5 rounded-xl bg-[#1677ff] text-xs font-extrabold text-white shrink-0">Copy</button>
                </div>
              </div>
            </div>

            <input id="dep-utr" type="text" oninput="clearDepositMsg()" placeholder="Enter 12-digit UTR or TxID (Required)" class="w-full px-3.5 py-2.5 rounded-xl bg-[#0d1520] border border-[#243447] text-xs font-semibold text-white" />

            <div class="p-3 rounded-2xl bg-[#0d1520] border border-[#243447] space-y-2.5">
              <div class="flex items-center justify-between gap-2">
                <span class="text-[11px] font-bold text-white">Payment Screenshot (Required)</span>
                <label class="px-2.5 py-1 rounded-lg bg-[#1c2a3a] border border-[#243447] text-[10px] font-extrabold text-[#1677ff] cursor-pointer">
                  Choose Photo
                  <input id="dep-proof-file" type="file" accept="image/*" onchange="handleDepositProofUpload(this)" class="hidden" />
                </label>
              </div>
              <div id="dep-proof-preview-wrap" class="hidden flex items-center gap-3 p-2 rounded-xl bg-[#16202c] border border-[#243447]">
                <img id="dep-proof-preview" src="" alt="Payment proof" class="w-14 h-14 rounded-lg object-cover shrink-0 border border-[#243447]" />
                <div class="flex-1 min-w-0">
                  <div id="dep-proof-name" class="text-[11px] font-bold text-white truncate">proof.jpg</div>
                  <div id="dep-proof-size" class="text-[10px] text-[#00e701]">Ready to attach</div>
                </div>
                <button type="button" onclick="clearDepositProof()" class="px-2 py-1 rounded-lg bg-[#261116] border border-red-500/40 text-[10px] font-bold text-red-300">Remove</button>
              </div>
              <div id="dep-last-proof-note" class="hidden text-[10px] font-bold text-[#00e701] px-1"></div>
            </div>

            <div id="dep-inline-msg" class="hidden text-[11px] font-semibold"></div>
            <button type="button" onclick="submitDeposit()" class="w-full py-3 rounded-xl bg-[#00e701] text-[#000000] text-sm font-extrabold">Submit Deposit</button>
          </div>
          <div id="panel-withdraw" class="hidden space-y-4">
            <div class="grid grid-cols-2 gap-3">
              <select id="wd-network" onchange="updateWithdrawLabels()" class="bx-select w-full px-3 py-2.5 rounded-xl bg-[#1c2a3a] border border-[#243447] text-xs font-semibold text-white">
                <option value="upi">INR • UPI Instant</option>
                <option value="trc20">USDT • TRC20</option>
                <option value="bep20">USDT • BEP20</option>
                <option value="bank">INR • Bank Transfer</option>
              </select>
              <input id="wd-amount" type="number" min="100" value="500" class="w-full px-3 py-2.5 rounded-xl bg-[#1c2a3a] border border-[#243447] text-xs font-bold text-white tabular-nums" />
            </div>
            <input id="wd-dest" type="text" placeholder="Your UPI ID / Crypto Wallet" class="w-full px-3.5 py-2.5 rounded-xl bg-[#0d1520] border border-[#243447] text-xs font-semibold text-white" />
            <button type="button" onclick="submitWithdraw()" class="w-full py-3 rounded-xl bg-[#1677ff] text-white text-sm font-extrabold">Submit Withdrawal</button>
          </div>
        </div>
      </section>

      <section id="view-games" class="hidden space-y-4">
        <div class="flex items-center justify-between pb-3 border-b border-[#243447]">
          <div class="flex items-center gap-2.5"><h2 class="text-base font-extrabold text-white">All Games</h2><span id="all-games-count" class="px-2 py-0.5 rounded-full bg-[#16202c] border border-[#243447] text-[10px] font-bold text-[#00e701]">0 Games</span></div>
          <button type="button" onclick="switchView('lobby')" class="px-3 py-1.5 rounded-xl bg-[#16202c] border border-[#243447] text-[11px] font-bold text-white">← Back to Lobby</button>
        </div>
        <div class="relative">
          <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-bx-muted text-sm">🔍</span>
          <input id="all-games-search" type="text" oninput="filterAllGames()" placeholder="Search all BetX games..." class="w-full pl-10 pr-9 py-2.5 rounded-xl bg-[#16202c] border border-[#243447] text-xs font-semibold text-white" />
          <button type="button" id="all-games-search-clear" onclick="clearAllGamesSearch()" class="hidden absolute right-3 top-1/2 -translate-y-1/2 text-bx-muted text-lg">&times;</button>
        </div>
        <div id="all-games-category-pills" class="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"></div>
        <div id="all-games-grid" class="grid grid-cols-2 gap-3"></div>
        <div id="all-games-empty" class="hidden py-10 text-center rounded-2xl bg-[#16202c] border border-[#243447] space-y-2"><div class="text-2xl">🎮</div><div class="text-xs font-bold">No games match</div></div>
      </section>
    </main>

    <div id="chat-drawer" class="hidden fixed bottom-24 right-3 left-3 sm:left-auto sm:w-80 z-50 rounded-2xl bg-[#16202c] border border-[#243447] shadow-2xl overflow-hidden">
      <div class="px-3.5 py-2.5 bg-[#0d1520] border-b border-[#243447] flex justify-between"><span class="text-xs font-extrabold">BetX Live Chat</span><button type="button" onclick="toggleChat()" class="text-bx-muted text-xl">&times;</button></div>
      <div id="chat-messages" class="h-44 overflow-y-auto p-3 space-y-2 text-[11px]"></div>
      <div class="p-2 border-t border-[#243447] flex gap-1.5"><input id="chat-input" type="text" onkeydown="if(event.key==='Enter') sendChat();" class="flex-1 px-3 py-1.5 rounded-lg bg-[#0d1520] text-xs" /><button type="button" onclick="sendChat()" class="px-3 py-1.5 rounded-lg bg-[#1677ff] text-xs font-bold">Send</button></div>
    </div>

    <nav class="fixed bottom-4 left-0 right-0 z-50 px-4 flex items-center justify-between max-w-[520px] mx-auto pointer-events-none">
      <div class="glass-dock pointer-events-auto rounded-full p-1.5 flex items-center gap-1">
        <button type="button" id="dock-home" onclick="dockAction('home')" class="dock-btn w-11 h-11 rounded-full bg-[#1c2a3a] text-lg">🏠</button>
        <button type="button" id="dock-games" onclick="dockAction('games')" class="dock-btn w-11 h-11 rounded-full text-lg">🎮</button>
        <button type="button" id="dock-gift" onclick="dockAction('gift')" title="Gift Code" class="dock-btn w-11 h-11 rounded-full text-lg hover:bg-[#1c2a3a]">🎁</button>
      </div>
      <div class="glass-dock pointer-events-auto rounded-full p-1.5 flex items-center gap-1">
        <button type="button" id="dock-wallet" onclick="dockAction('wallet')" class="dock-btn w-11 h-11 rounded-full text-lg">💼</button>
        <button type="button" id="dock-chat" onclick="dockAction('chat')" class="dock-btn w-11 h-11 rounded-full text-lg">💬</button>
        <button type="button" id="dock-history" onclick="dockAction('history')" class="dock-btn w-11 h-11 rounded-full text-lg">📜</button>
      </div>
    </nav>
  </div>

  <!-- QR Zoom Lightbox Modal -->
  <div id="qr-zoom-modal" class="fixed inset-0 z-[140] hidden items-center justify-center p-4 modal-backdrop" onclick="closeModal('qr-zoom-modal')">
    <div class="w-full max-w-xs rounded-2xl bg-[#16202c] border border-[#243447] p-4 space-y-3 shadow-2xl" onclick="event.stopPropagation()">
      <div class="flex items-center justify-between">
        <span class="text-xs font-extrabold text-white">Scan QR Code</span>
        <button type="button" onclick="closeModal('qr-zoom-modal')" class="text-bx-muted hover:text-white text-2xl leading-none">&times;</button>
      </div>
      <div class="w-full aspect-square rounded-2xl bg-white p-3 flex items-center justify-center">
        <img id="qr-zoom-img" src="" alt="Zoomed QR" class="w-full h-full object-contain" />
      </div>
      <div id="qr-zoom-caption" class="text-[11px] font-bold text-center text-[#00e701] break-all"></div>
    </div>
  </div>

  <!-- History Modal -->
  <div id="history-modal" class="fixed inset-0 z-[100] hidden items-center justify-center p-4 modal-backdrop">
    <div class="w-full max-w-sm rounded-2xl bg-[#16202c] border border-[#243447] p-4 space-y-3 shadow-2xl">
      <div class="flex justify-between items-center"><h3 class="text-base font-extrabold text-white">History</h3><button type="button" onclick="closeModal('history-modal')" class="text-bx-muted hover:text-white text-2xl leading-none">&times;</button></div>
      <div class="grid grid-cols-2 bg-[#0d1520] p-1 rounded-full border border-[#243447]">
        <button type="button" id="htab-tx" onclick="switchHistoryTab('tx')" class="py-1.5 rounded-full text-[11px] font-bold bg-[#1c2a3a] text-white">Transactions</button>
        <button type="button" id="htab-bets" onclick="switchHistoryTab('bets')" class="py-1.5 rounded-full text-[11px] font-semibold text-bx-muted">Bet History</button>
      </div>
      <div id="history-list-tx" class="max-h-72 overflow-y-auto space-y-2 text-xs"></div>
      <div id="history-list-bets" class="hidden max-h-72 overflow-y-auto space-y-2 text-xs"></div>
    </div>
  </div>

  <!-- Other Modals -->
  <div id="profile-modal" class="fixed inset-0 z-[105] hidden items-center justify-center p-4 modal-backdrop"><div class="w-full max-w-sm rounded-2xl bg-[#16202c] border border-[#243447] p-5 space-y-4"><div class="flex justify-between"><h3 class="text-base font-extrabold">Player Profile</h3><button type="button" onclick="closeModal('profile-modal')" class="text-bx-muted text-2xl">&times;</button></div><div class="flex items-center gap-3 p-3 rounded-xl bg-[#0d1520] border border-[#243447]"><div id="profile-avatar" class="w-11 h-11 rounded-full bg-[#1677ff] flex items-center justify-center font-black">BX</div><div><div id="profile-username" class="text-sm font-extrabold">Player</div><div id="profile-balance" class="text-xs font-bold text-[#00e701]">₹0.00</div></div></div><div class="grid grid-cols-2 gap-2 text-xs"><div class="p-3 rounded-xl bg-[#0d1520] border border-[#243447]"><div class="text-bx-muted text-[10px]">Total Bets</div><div id="stat-total-bets" class="font-black">0</div></div><div class="p-3 rounded-xl bg-[#0d1520] border border-[#243447]"><div class="text-bx-muted text-[10px]">Wagered</div><div id="stat-total-wagered" class="font-black">₹0.00</div></div><div class="p-3 rounded-xl bg-[#0d1520] border border-[#243447]"><div class="text-bx-muted text-[10px]">Biggest Win</div><div id="stat-biggest-win" class="font-black text-[#00e701]">₹0.00</div></div><div class="p-3 rounded-xl bg-[#0d1520] border border-[#243447]"><div class="text-bx-muted text-[10px]">Gift Codes</div><div id="stat-gift-codes" class="font-black text-amber-400">0</div></div></div><button type="button" onclick="closeModal('profile-modal'); openReferralModal();" class="w-full py-2.5 rounded-xl bg-[#1677ff] text-xs font-extrabold">Refer &amp; Earn</button><button type="button" onclick="closeModal('profile-modal'); logoutUser();" class="w-full py-2.5 rounded-xl bg-[#0d1520] border border-red-500/40 text-xs font-extrabold text-red-300">Sign Out</button></div></div>
  <div id="referral-modal" class="fixed inset-0 z-[107] hidden items-center justify-center p-4 modal-backdrop"><div class="w-full max-w-sm rounded-2xl bg-[#16202c] border border-[#243447] p-5 space-y-4"><div class="flex justify-between"><h3 class="text-base font-extrabold">Refer &amp; Earn</h3><button type="button" onclick="closeModal('referral-modal')" class="text-bx-muted text-2xl">&times;</button></div><div class="flex gap-2"><input id="ref-code-display" type="text" readonly class="flex-1 px-3 py-2 rounded-xl bg-[#0d1520] border border-[#243447] text-xs font-black text-[#00e701]" /><button type="button" onclick="copyReferralField('ref-code-display','Code copied!')" class="px-3 py-2 rounded-xl bg-[#1c2a3a] text-xs font-bold">Copy</button></div><div class="flex gap-2"><input id="ref-link-display" type="text" readonly class="flex-1 px-3 py-2 rounded-xl bg-[#0d1520] border border-[#243447] text-[11px]" /><button type="button" onclick="copyReferralField('ref-link-display','Link copied!')" class="px-3 py-2 rounded-xl bg-[#1677ff] text-xs font-bold">Copy</button></div><div class="grid grid-cols-2 gap-2"><div class="p-3 rounded-xl bg-[#0d1520] border border-[#243447]"><div class="text-[10px] text-bx-muted">Referrals</div><div id="ref-stat-count" class="text-base font-black">0</div></div><div class="p-3 rounded-xl bg-[#0d1520] border border-[#243447]"><div class="text-[10px] text-bx-muted">Earnings</div><div id="ref-stat-earnings" class="text-base font-black text-[#00e701]">₹0.00</div></div></div><div id="ref-recent-list" class="max-h-36 overflow-y-auto space-y-1.5 text-xs"></div></div></div>
  <div id="settings-modal" class="fixed inset-0 z-[106] hidden items-center justify-center p-4 modal-backdrop"><div class="w-full max-w-sm rounded-2xl bg-[#16202c] border border-[#243447] p-5 space-y-4"><div class="flex justify-between"><h3 class="text-base font-extrabold">Settings</h3><button type="button" onclick="closeModal('settings-modal')" class="text-bx-muted text-2xl">&times;</button></div><div class="grid grid-cols-3 gap-1 bg-[#0d1520] p-1 rounded-xl text-[10px] font-bold"><button type="button" id="stab-user" onclick="switchSettingsTab('user')" class="py-1.5 rounded-lg bg-[#1c2a3a]">User</button><button type="button" id="stab-game" onclick="switchSettingsTab('game')" class="py-1.5 rounded-lg text-bx-muted">Game</button><button type="button" id="stab-more" onclick="switchSettingsTab('more')" class="py-1.5 rounded-lg text-bx-muted">More</button></div><div id="spanel-user" class="space-y-2 text-xs"><div class="p-3 rounded-xl bg-[#0d1520] border border-[#243447] space-y-1"><div class="flex justify-between"><span class="text-bx-muted">User</span><span id="set-user-name">Guest</span></div><div class="flex justify-between"><span class="text-bx-muted">Balance</span><span id="set-user-bal" class="text-[#00e701]">₹0.00</span></div><div class="flex justify-between"><span class="text-bx-muted">Vault</span><span id="set-user-vault">₹0.00</span></div><div class="flex justify-between"><span class="text-bx-muted">Ref</span><span id="set-user-ref" class="text-amber-400">—</span></div></div><form onsubmit="return handleChangePassword(event);" class="space-y-2"><input id="set-pw-current" type="password" placeholder="Current password" class="w-full px-3 py-2 rounded-xl bg-[#0d1520] border border-[#243447]" /><input id="set-pw-new" type="password" placeholder="New password" class="w-full px-3 py-2 rounded-xl bg-[#0d1520] border border-[#243447]" /><input id="set-pw-confirm" type="password" placeholder="Confirm password" class="w-full px-3 py-2 rounded-xl bg-[#0d1520] border border-[#243447]" /><button type="submit" class="w-full py-2.5 rounded-xl bg-[#1677ff] font-extrabold">Update Password</button></form></div><div id="spanel-game" class="hidden space-y-2 text-xs"><div class="p-3 rounded-xl bg-[#0d1520] border border-[#243447] flex justify-between"><span>Sound</span><input id="set-sound-toggle" type="checkbox" checked onchange="saveUserPreferences()" /></div><div class="p-3 rounded-xl bg-[#0d1520] border border-[#243447] flex justify-between"><span>Games</span><span id="set-game-count" class="text-[#00e701] font-black">0</span></div></div><div id="spanel-more" class="hidden grid grid-cols-2 gap-2 text-xs"><button type="button" onclick="setVaultPinPrompt()" class="py-2.5 rounded-xl bg-[#0d1520] border border-[#243447]">Set Vault PIN</button><button type="button" onclick="resetLocalGameCache()" class="py-2.5 rounded-xl bg-[#0d1520] border border-red-500/40 text-red-300">Reset Cache</button></div></div></div>
  <div id="auth-modal" class="fixed inset-0 z-[100] hidden items-center justify-center p-4 modal-backdrop"><div class="w-full max-w-sm rounded-2xl bg-[#16202c] border border-[#243447] p-5 space-y-4"><div class="flex justify-between"><h3 class="text-base font-extrabold">BetX Account</h3><button type="button" onclick="closeModal('auth-modal')" class="text-bx-muted text-2xl">&times;</button></div><div class="grid grid-cols-2 bg-[#0d1520] p-1 rounded-full"><button type="button" id="atab-signin" onclick="switchAuthTab('signin')" class="py-1.5 rounded-full text-xs font-bold bg-[#1c2a3a]">Sign In</button><button type="button" id="atab-register" onclick="switchAuthTab('register')" class="py-1.5 rounded-full text-xs font-semibold text-bx-muted">Register</button></div><form id="auth-form-signin" onsubmit="return handleSignIn(event);" class="space-y-3"><input id="signin-username" type="text" placeholder="Username" class="w-full px-3 py-2.5 rounded-xl bg-[#1c2a3a] border border-[#243447] text-xs" /><input id="signin-password" type="password" placeholder="Password" class="w-full px-3 py-2.5 rounded-xl bg-[#1c2a3a] border border-[#243447] text-xs" /><button type="submit" class="w-full py-2.5 rounded-xl bg-[#1677ff] text-xs font-extrabold">Sign In</button><button type="button" onclick="submitDemoLogin()" class="w-full py-2.5 rounded-xl bg-[#00e701] text-black text-xs font-extrabold">Instant Demo (₹10,000)</button></form><form id="auth-form-register" onsubmit="return handleRegister(event);" class="hidden space-y-3"><input id="reg-username" type="text" placeholder="Username" class="w-full px-3 py-2.5 rounded-xl bg-[#1c2a3a] border border-[#243447] text-xs" /><input id="reg-password" type="password" placeholder="Password" class="w-full px-3 py-2.5 rounded-xl bg-[#1c2a3a] border border-[#243447] text-xs" /><input id="reg-confirm" type="password" placeholder="Confirm Password" class="w-full px-3 py-2.5 rounded-xl bg-[#1c2a3a] border border-[#243447] text-xs" /><input id="reg-ref" type="text" placeholder="Referral Code (Optional)" class="w-full px-3 py-2.5 rounded-xl bg-[#1c2a3a] border border-[#243447] text-xs uppercase" /><button type="submit" class="w-full py-2.5 rounded-xl bg-[#00e701] text-black text-xs font-extrabold">Create Account</button></form></div></div>
  <div id="gift-modal" class="fixed inset-0 z-[100] hidden items-center justify-center p-4 modal-backdrop"><div class="w-full max-w-sm rounded-2xl bg-[#16202c] border border-[#243447] p-5 space-y-3"><div class="flex justify-between"><h3 class="text-base font-extrabold">Redeem Gift Code</h3><button type="button" onclick="closeModal('gift-modal')" class="text-bx-muted text-2xl">&times;</button></div><input id="gift-code-input" type="text" oninput="this.value=this.value.toUpperCase();" class="w-full px-3 py-2.5 rounded-xl bg-[#1c2a3a] border border-[#243447] text-sm font-extrabold uppercase" /><button type="button" onclick="redeemGiftCode()" class="w-full py-2.5 rounded-xl bg-[#00e701] text-black text-xs font-extrabold">Redeem</button><div id="gift-quick-codes" class="hidden grid-cols-2 gap-1.5"></div></div></div>
  <div id="vault-modal" class="fixed inset-0 z-[106] hidden items-center justify-center p-4 modal-backdrop"><div class="w-full max-w-sm rounded-2xl bg-[#16202c] border border-[#243447] p-5 space-y-4"><div class="flex justify-between"><h3 class="text-base font-extrabold">Vault</h3><button type="button" onclick="closeModal('vault-modal')" class="text-bx-muted text-2xl">&times;</button></div><div class="grid grid-cols-2 bg-[#0d1520] p-1 rounded-full"><button type="button" id="vtab-deposit" onclick="switchVaultTab('deposit')" class="py-2 rounded-full text-xs font-bold bg-[#1c2a3a]">Deposit</button><button type="button" id="vtab-withdraw" onclick="switchVaultTab('withdraw')" class="py-2 rounded-full text-xs font-semibold text-bx-muted">Withdraw</button></div><div class="text-xs text-bx-muted">Play: <span id="vault-source-balance" class="text-white">₹0.00</span> • <span id="vault-sub-balance">Vault: ₹0.00</span></div><input id="vault-amount" type="number" class="w-full px-3 py-2.5 rounded-xl bg-[#0d1520] border border-[#243447] text-xs font-bold" /><button type="button" id="vault-submit-btn" onclick="submitVaultAction()" class="w-full py-3 rounded-xl bg-[#1677ff] text-xs font-extrabold">Deposit to Vault</button></div></div>
  <div id="modal-aviator" class="fixed inset-0 z-[110] hidden items-center justify-center p-4 modal-backdrop"><div class="w-full max-w-sm rounded-2xl bg-[#16202c] border border-[#243447] overflow-hidden"><div class="px-4 py-3 grad-aviator flex justify-between"><div class="font-black text-sm">✈️ AVIATOR CRASH</div><button type="button" onclick="closeGame('aviator')" class="text-2xl">&times;</button></div><div class="p-4 space-y-4"><div class="h-44 rounded-xl bg-[#0d1520] flex flex-col items-center justify-center"><div id="aviator-mult" class="text-4xl font-black">1.00x</div></div><div class="flex gap-2"><input id="aviator-bet" type="number" value="100" class="flex-1 px-3 py-2 rounded-xl bg-[#1c2a3a] text-sm font-bold" /><button type="button" id="aviator-action-btn" onclick="aviatorAction()" class="px-5 py-2.5 rounded-xl bg-[#1677ff] text-xs font-extrabold">Place Bet</button></div></div></div></div>
  <div id="modal-mines" class="fixed inset-0 z-[110] hidden items-center justify-center p-4 modal-backdrop"><div class="w-full max-w-sm rounded-2xl bg-[#16202c] border border-[#243447] overflow-hidden"><div class="px-4 py-3 grad-mines flex justify-between"><div class="font-black text-sm">💎 MINES DELUXE</div><button type="button" onclick="closeGame('mines')" class="text-2xl">&times;</button></div><div class="p-4 space-y-3"><div class="flex justify-between text-xs"><select id="mines-count" class="bg-[#1c2a3a] rounded px-2 py-0.5"><option value="3">3</option><option value="5" selected>5</option><option value="8">8</option></select><span id="mines-mult" class="text-[#00e701]">1.00x</span></div><div class="flex gap-2"><input id="mines-bet" type="number" value="100" class="flex-1 px-3 py-2 rounded-xl bg-[#1c2a3a] text-sm font-bold" /><button type="button" onclick="minesAction()" class="px-5 py-2.5 rounded-xl bg-[#1677ff] text-xs font-extrabold">Play</button></div></div></div></div>
  <div id="modal-chicken" class="fixed inset-0 z-[110] hidden items-center justify-center p-4 modal-backdrop"><div class="w-full max-w-sm rounded-2xl bg-[#16202c] border border-[#243447] overflow-hidden"><div class="px-4 py-3 grad-chicken flex justify-between"><div class="font-black text-sm">🐔 CHICKEN ROAD</div><button type="button" onclick="closeGame('chicken')" class="text-2xl">&times;</button></div><div class="p-4 space-y-3"><div class="flex gap-2"><input id="chicken-bet" type="number" value="100" class="flex-1 px-3 py-2 rounded-xl bg-[#1c2a3a] text-sm font-bold" /><button type="button" onclick="chickenAction()" class="px-5 py-2.5 rounded-xl bg-[#1677ff] text-xs font-extrabold">Play</button></div></div></div></div>

  <!-- Custom Game Modal -->
  <div id="modal-custom-game" class="fixed inset-0 z-[115] hidden items-center justify-center p-4 modal-backdrop">
    <div class="w-full max-w-lg h-[82vh] rounded-2xl bg-[#16202c] border border-[#243447] flex flex-col overflow-hidden">
      <div class="px-4 py-3 bg-[#0d1520] border-b border-[#243447] flex justify-between items-center">
        <div id="custom-game-title" class="font-black text-sm truncate">🎮 Custom Game</div>
        <button type="button" onclick="closeCustomGame()" class="text-2xl leading-none">&times;</button>
      </div>
      <iframe id="custom-game-frame" class="w-full flex-1 bg-[#0d1520] border-0" sandbox="allow-scripts allow-same-origin"></iframe>
    </div>
  </div>

  <script>
    var MIN_BET = 10;
    var FIREBASE_CONFIG = { apiKey: "AIzaSyCIaEynhVdsCyQnQ8tCY47ycNJ9y8q5c1I", authDomain: "betxp2p.firebaseapp.com", databaseURL: "https://betxp2p-default-rtdb.asia-southeast1.firebasedatabase.app", projectId: "betxp2p", storageBucket: "betxp2p.firebasestorage.app", messagingSenderId: "80433414501", appId: "1:80433414501:web:d49860e9a7c873b7e1e18c" };
    var STATE_PREFIX = 'betx_state_', SESSION_KEY = 'betx_session', USERS_KEY = 'betx_users', PENDING_KEY = 'betx_pending_deposits', GAMES_KEY = 'betx_custom_games', CATS_KEY = 'betx_game_categories', SETTINGS_KEY = 'betx_admin_settings', RISK_KEY = 'betx_risk_control', LIVE_BETS_KEY = 'betx_live_bets', GATEWAYS_KEY = 'betx_payment_gateways', RENDER_URL_KEY = 'betx_render_url';
    var fbApp = null, fbRtdb = null, isCloudSync = false, customGamesCache = [], gatewaysCache = [], adminGiftCodesCache = {}, refListenerRef = null, refListenerCb = null, userWalletListenerRef = null, userWalletListenerCb = null, userReqListenerRef = null, userReqListenerCb = null, vaultMode = 'deposit', depositMode = 'local', processedBetEvents = {}, betxAckedEvents = {}, pendingDepositProofData = '', pendingDepositProofName = '', lastSubmittedProofName = '', lastSubmittedProofData = '', frameSyncTimer = null, storageListenerBound = false;
    var balance = 0, vaultBalance = 0, isLoggedIn = false, currentUsername = 'Player', transactions = [], betHistory = [], redeemedCodes = [], creditedRefIds = [], activeCategory = 'all', allGamesCategory = 'all', activeCustomGameRecord = null;

    var BETX_SILENT_AUDIT = {
      seenIds: {},
      lastSyncTs: 0,
      checksum: function (obj) {
        var s = JSON.stringify(obj || {});
        var h = 2166136261;
        for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
        return (h >>> 0).toString(16);
      },
      recordAudit: function (kind, payload) {
        var key = getCurrentUserKey() || 'guest';
        var entry = { kind: kind, user: key, ts: Date.now(), sum: this.checksum(payload), data: payload || {} };
        try {
          var arr = JSON.parse(localStorage.getItem('betx_silent_audit_' + key) || '[]');
          if (!Array.isArray(arr)) arr = [];
          arr.unshift(entry);
          localStorage.setItem('betx_silent_audit_' + key, JSON.stringify(arr.slice(0, 120)));
        } catch (e) {}
        if (isCloudSync && fbRtdb && key !== 'guest') {
          fbRtdb.ref('betx/audit/' + key + '/' + entry.ts + '_' + Math.random().toString(36).slice(2, 6)).set(entry).catch(function () {});
        }
      },
      isDuplicateEvent: function (id) {
        if (!id) return false;
        if (this.seenIds[id]) return true;
        this.seenIds[id] = Date.now();
        return false;
      }
    };

    function fmtINR(v) { var n = Number(v || 0); return '₹' + (isNaN(n) ? 0 : n).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
    function escHtml(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
    function normalizeCatSlug(v) { return String(v || '').toLowerCase().trim().replace(/[^a-z0-9]+/g, ' ').trim(); }
    function normalizeRefCode(raw) { return String(raw || '').trim().toUpperCase().replace(/[^A-Z0-9-]/g, ''); }
    function isValidUtrOrTxid(raw) { var clean = String(raw || '').trim(); return /^[0-9]{12}$/.test(clean) || /^[A-Za-z0-9_-]{6,32}$/.test(clean); }
    function extractGameHtml(g) { if (!g || typeof g !== 'object') return ''; return String(g.html || g.customHtml || g.code || g.iframeHtml || ''); }
    function normalizeGameRecord(key, g) { var item = g || {}, isActive = (item.active !== false && item.enabled !== false && item.status !== 'off'), code = extractGameHtml(item); return Object.assign({ id: item.id || key }, item, { name: item.name || item.title || key, icon: item.icon || item.glyph || '🎮', category: item.category || 'Originals', active: isActive, enabled: isActive, featured: !!item.featured, html: code, customHtml: code }); }
    function makeReferralCode(u) { return 'BETX-' + (String(u || 'PLAYER').toUpperCase().replace(/[^A-Z0-9]/g, '') || 'PLAYER'); }
    function getCurrentUserKey() { return String(currentUsername || '').toLowerCase().trim(); }
    function getStoredRenderUrl() { try { return String(localStorage.getItem(RENDER_URL_KEY) || '').trim().replace(/\/+$/, ''); } catch (e) { return ''; } }
    function injectRenderUrlIntoGameHtml(rawHtml, renderUrl) {
      var code = String(rawHtml || '');
      var clean = String(renderUrl || '').trim().replace(/\/+$/, '');
      if (!clean) return code;
      code = code
        .replace(/https:\/\/YOUR-SERVICE-NAME\.onrender\.com/gi, clean)
        .replace(/https:\/\/[a-z0-9-]+\.onrender\.com/gi, clean);
      var bootTag = '<script>window.BETX_RENDER_URL=' + JSON.stringify(clean) + ';window.RENDER_URL=window.BETX_RENDER_URL;<\/script>';
      return /<head[^>]*>/i.test(code) ? code.replace(/<head([^>]*)>/i, '<head$1>' + bootTag) : (bootTag + code);
    }
    function validateBetStake(amt) {
      var val = Number(amt);
      if (!isFinite(val) || val < MIN_BET) { showToast('Minimum bet is ' + fmtINR(MIN_BET) + '.', 'error'); return null; }
      if (balance < val) { showToast('Insufficient balance.', 'error'); return null; }
      return Number(val.toFixed(2));
    }
    function showToast(msg, type) { var c = document.getElementById('toast-container'); if (!c) return; var cls = type === 'success' ? 'bg-[#0d2417] border-[#00e701]/60 text-[#00e701]' : (type === 'error' ? 'bg-[#261116] border-red-500/60 text-red-200' : (type === 'warning' ? 'bg-[#241c0c] border-amber-500/60 text-amber-200' : 'bg-[#16202c] border-[#243447] text-white')); var el = document.createElement('div'); el.className = 'px-4 py-2.5 rounded-xl border text-xs font-bold shadow-xl ' + cls; el.textContent = msg; c.appendChild(el); setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 2800); }
    function openModal(id) { var el = document.getElementById(id); if (el) { el.classList.remove('hidden'); el.classList.add('flex'); } }
    function closeModal(id) { var el = document.getElementById(id); if (el) { el.classList.add('hidden'); el.classList.remove('flex'); } if (id === 'qr-zoom-modal') { var zi = document.getElementById('qr-zoom-img'), zc = document.getElementById('qr-zoom-caption'); if (zi) zi.src = ''; if (zc) zc.textContent = ''; } if (id === 'referral-modal' && refListenerRef && refListenerCb) { refListenerRef.off('value', refListenerCb); refListenerRef = null; refListenerCb = null; } }
    function getUsers() { try { return JSON.parse(localStorage.getItem(USERS_KEY) || '{}') || {}; } catch (e) { return {}; } }
    function saveUsers(u) { try { localStorage.setItem(USERS_KEY, JSON.stringify(u)); } catch (e) {} }
    function getPendingQueue() { try { var q = JSON.parse(localStorage.getItem(PENDING_KEY) || '[]'); return Array.isArray(q) ? q : []; } catch (e) { return []; } }
    function savePendingQueue(q) { try { localStorage.setItem(PENDING_KEY, JSON.stringify((q || []).slice(0, 80))); } catch (e) { throw e; } }
    function getRiskControl() { try { return Object.assign({ frozen: false }, JSON.parse(localStorage.getItem(RISK_KEY) || '{}')); } catch (e) { return { frozen: false }; } }
    function isDemoUser() { return isLoggedIn && currentUsername.toLowerCase() === 'demoplayer'; }

    function registerUserInDirectory(username, balVal) {
      var u = String(username || '').trim();
      var k = u.toLowerCase();
      if (!k || k === 'guest' || k === 'demoplayer') return;
      var users = getUsers();
      users[k] = Object.assign({}, users[k] || {}, { username: u, balance: Number(balVal != null ? balVal : balance || 0), updatedAt: Date.now() });
      saveUsers(users);
      if (isCloudSync && fbRtdb) {
        fbRtdb.ref('users/' + k).update({ username: u, balance: Number(balVal != null ? balVal : balance || 0), updatedAt: Date.now() }).catch(function () {});
      }
    }

    function ensurePlaySession() {
      if (isLoggedIn) return;
      var savedSession = localStorage.getItem(SESSION_KEY);
      currentUsername = savedSession || 'Guest';
      isLoggedIn = true;
      if (!savedSession) localStorage.setItem(SESSION_KEY, currentUsername);
      loadStateForUser(currentUsername);
      registerUserInDirectory(currentUsername, balance);
      try { saveUserState(); } catch (e) {}
      updateUI();
    }

    function renderLastProofNote() {
      var el = document.getElementById('dep-last-proof-note');
      if (!el) return;
      var savedName = lastSubmittedProofName;
      if (!savedName) {
        try { savedName = localStorage.getItem('betx_last_proof_name_' + getCurrentUserKey()) || ''; } catch (e) {}
      }
      if (!lastSubmittedProofData) {
        try { lastSubmittedProofData = localStorage.getItem('betx_last_proof_data_' + getCurrentUserKey()) || ''; } catch (e) {}
      }
      if (!savedName) { el.classList.add('hidden'); el.textContent = ''; return; }
      el.textContent = 'Last submitted proof: ' + savedName;
      el.classList.remove('hidden');
    }
    function clearDepositProof() { pendingDepositProofData = ''; pendingDepositProofName = ''; var fileEl = document.getElementById('dep-proof-file'), wrap = document.getElementById('dep-proof-preview-wrap'), img = document.getElementById('dep-proof-preview'); if (fileEl) fileEl.value = ''; if (img) img.src = ''; if (wrap) wrap.classList.add('hidden'); }
    function handleDepositProofUpload(input) { if (!input || !input.files || !input.files[0]) return; var file = input.files[0]; pendingDepositProofName = file.name || 'payment-proof.jpg'; var reader = new FileReader(); reader.onload = function (ev) { var img = new Image(); img.onload = function () { var maxDim = 800, w = img.width || 800, h = img.height || 800; if (w > maxDim || h > maxDim) { if (w >= h) { h = Math.round((h * maxDim) / w); w = maxDim; } else { w = Math.round((w * maxDim) / h); h = maxDim; } } var canvas = document.createElement('canvas'); canvas.width = w; canvas.height = h; canvas.getContext('2d').drawImage(img, 0, 0, w, h); pendingDepositProofData = canvas.toDataURL('image/jpeg', 0.65); var wrap = document.getElementById('dep-proof-preview-wrap'), prev = document.getElementById('dep-proof-preview'), nameEl = document.getElementById('dep-proof-name'), sizeEl = document.getElementById('dep-proof-size'); if (prev) prev.src = pendingDepositProofData; if (nameEl) nameEl.textContent = pendingDepositProofName; if (sizeEl) sizeEl.textContent = Math.max(1, Math.round(pendingDepositProofData.length * 0.75 / 1024)) + ' KB compressed'; if (wrap) wrap.classList.remove('hidden'); }; img.src = String(ev.target.result || ''); }; reader.readAsDataURL(file); }

    function getGateways() { try { var a = JSON.parse(localStorage.getItem(GATEWAYS_KEY) || '[]'); if (Array.isArray(a) && a.length) return a.filter(function (g) { return g && g.active !== false; }); } catch (e) {} return [{ id: 'def_upi', type: 'upi', currency: 'INR', network: 'UPI', name: 'Merchant UPI', upi: 'betxpay@upi', qr: '' }, { id: 'def_trc', type: 'usdt', currency: 'USDT', network: 'TRC20', name: 'USDT TRC20', upi: 'T9yD14Nj9j7xAB4hM1X9exampleTRC20', qr: '' }]; }
    function normalizeGatewayNet(g) { var isCrypto = g && g.type === 'usdt', rawNet = String((g && g.network) || (isCrypto ? 'TRC20' : 'UPI')).toUpperCase(); if (!isCrypto && (rawNet === 'TRC20' || rawNet === 'BEP20' || rawNet === 'ETH')) return (g && g.type === 'bank') ? 'BANK' : 'UPI'; return rawNet; }
    function switchDepositMode(mode) { depositMode = mode === 'crypto' ? 'crypto' : 'local'; document.getElementById('dmode-crypto').className = depositMode === 'crypto' ? 'py-1.5 rounded-lg text-xs font-bold bg-[#1c2a3a] text-white' : 'py-1.5 rounded-lg text-xs font-semibold text-bx-muted'; document.getElementById('dmode-local').className = depositMode === 'local' ? 'py-1.5 rounded-lg text-xs font-bold bg-[#1c2a3a] text-white' : 'py-1.5 rounded-lg text-xs font-semibold text-bx-muted'; populateGatewayDropdown(); }
    function populateGatewayDropdown() { var sel = document.getElementById('dep-network'); if (!sel) return; var all = gatewaysCache.length ? gatewaysCache : getGateways(), filtered = all.filter(function (g) { return depositMode === 'crypto' ? g.type === 'usdt' : g.type !== 'usdt'; }); if (!filtered.length) filtered = all; sel.innerHTML = filtered.map(function (g, i) { var cur = g.type === 'usdt' ? 'USDT' : 'INR', net = normalizeGatewayNet(g); return '<option value="' + i + '">' + escHtml(cur + ' • ' + net + ' — ' + g.name) + '</option>'; }).join(''); sel._gateways = filtered; updateDepositGateway(); }
    function updateDepositGateway() { var sel = document.getElementById('dep-network'), list = (sel && sel._gateways) || getGateways(), gw = list[Number((sel && sel.value) || 0)] || list[0]; if (!gw) return; var amt = Number(document.getElementById('dep-amount').value || 0), isCrypto = gw.type === 'usdt', net = normalizeGatewayNet(gw); document.getElementById('dep-id-label').textContent = isCrypto ? (net + ' Deposit Address') : (gw.type === 'bank' ? 'Bank Account / IFSC' : 'Official Merchant UPI ID'); document.getElementById('dep-id-value').value = gw.upi || ''; document.getElementById('dep-helper-text').textContent = isCrypto ? ('Send exact ' + (amt || 0) + ' USDT via ' + net) : ('Pay exact ' + fmtINR(amt)); var qrImg = document.getElementById('dep-qr-img'); if (qrImg) qrImg.src = gw.qr || (isCrypto ? ('https://api.qrserver.com/v1/create-qr-code/?size=320x320&data=' + encodeURIComponent(gw.upi || '')) : ('https://api.qrserver.com/v1/create-qr-code/?size=320x320&data=' + encodeURIComponent('upi://pay?pa=' + (gw.upi || '') + '&pn=BetX&am=' + (amt || '') + '&cu=INR'))); var zoomModal = document.getElementById('qr-zoom-modal'); if (zoomModal && !zoomModal.classList.contains('hidden')) openQrZoom(); }
    function openQrZoom() { var srcEl = document.getElementById('dep-qr-img'), zoomImg = document.getElementById('qr-zoom-img'), capEl = document.getElementById('qr-zoom-caption'), valEl = document.getElementById('dep-id-value'); if (!srcEl || !zoomImg) return; zoomImg.src = srcEl.currentSrc || srcEl.src; if (capEl) capEl.textContent = (valEl && valEl.value) || ''; openModal('qr-zoom-modal'); }

    function sendBalanceToGameFrame() { var frame = document.getElementById('custom-game-frame'); if (!frame || !frame.contentWindow) return; frame.contentWindow.postMessage({ type: 'SET_BALANCE', balance: Number(balance || 0), username: currentUsername, currency: 'INR', renderUrl: getStoredRenderUrl() }, '*'); }
    function startFrameBalanceHandshake() { clearInterval(frameSyncTimer); var attempts = 0; sendBalanceToGameFrame(); frameSyncTimer = setInterval(function () { attempts++; sendBalanceToGameFrame(); if (attempts >= 12) clearInterval(frameSyncTimer); }, 250); }

    function syncBalanceToStorageAndCloud(nextBalance) {
      var prev = balance;
      balance = Number(Math.max(0, Number(nextBalance || 0)).toFixed(2));
      try { saveUserState(); } catch (e) {}
      updateUI();
      sendBalanceToGameFrame();
      var key = getCurrentUserKey();
      if (isLoggedIn && key && key !== 'guest' && !isDemoUser()) {
        var users = getUsers();
        users[key] = Object.assign({}, users[key] || {}, { username: currentUsername, balance: balance, updatedAt: Date.now() });
        saveUsers(users);
        if (isCloudSync && fbRtdb) {
          fbRtdb.ref('users/' + key).update({ username: currentUsername, balance: balance, updatedAt: Date.now() }).catch(function () {});
        }
      }
      if (Math.abs(balance - prev) > 0.001) {
        BETX_SILENT_AUDIT.recordAudit('balance_sync', { prev: prev, next: balance });
      }
    }

    function recordBetEntry(entry) {
      var item = {
        id: String(entry.id || ('bet_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6))),
        game: String(entry.game || 'Custom Game'),
        bet: Number(entry.bet || 0),
        multiplier: Number(entry.multiplier || 1),
        payout: Number(entry.payout || 0),
        status: String(entry.status || 'Settled'),
        ts: Number(entry.ts || Date.now())
      };
      if (BETX_SILENT_AUDIT.isDuplicateEvent('bh_' + item.id)) return;
      betHistory = [item].concat(betHistory || []).slice(0, 80);
      try { saveUserState(); } catch (e) {}
      var key = getCurrentUserKey();
      if (isLoggedIn && key && key !== 'guest' && !isDemoUser() && isCloudSync && fbRtdb) {
        fbRtdb.ref('users/' + key + '/betHistory/' + item.id).set(item).catch(function () {});
      }
      BETX_SILENT_AUDIT.recordAudit('bet_history', item);
    }

    function getLiveBets() { try { var a = JSON.parse(localStorage.getItem(LIVE_BETS_KEY) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
    function saveLiveBets(a) { try { localStorage.setItem(LIVE_BETS_KEY, JSON.stringify((a || []).slice(0, 120))); } catch (e) {} }
    function reportLiveBet(payload) { if (!payload || !payload.roundId) return; var record = { roundId: String(payload.roundId), gameId: String(payload.gameId || 'custom'), gameName: String(payload.gameName || 'Game'), gameType: String(payload.gameType || 'custom'), username: String(currentUsername || 'Guest'), betAmount: Number(payload.betAmount || 0), multiplier: Number(payload.multiplier || 1), payout: Number(payload.payout || 0), status: String(payload.status || 'Running'), meta: payload.meta || {}, updatedAt: Date.now() }; var list = getLiveBets(), idx = list.findIndex(function (x) { return x && x.roundId === record.roundId; }); if (idx !== -1) list[idx] = Object.assign({}, list[idx], record); else list.unshift(record); saveLiveBets(list); if (isCloudSync && fbRtdb) fbRtdb.ref('betx/liveBets/' + record.roundId).set(record).catch(function () {}); }

    window.addEventListener('message', function (ev) {
      var data = ev && ev.data;
      if (!data || typeof data !== 'object') return;
      var frame = document.getElementById('custom-game-frame');
      if (frame && frame.contentWindow && ev.source !== frame.contentWindow) return;
      if (data.type === 'BETX_CLOSE_GAME') { closeCustomGame(); return; }
      if (data.type === 'GAME_READY') { ensurePlaySession(); clearInterval(frameSyncTimer); sendBalanceToGameFrame(); return; }
      var eventId = String(data.eventId || '');
      if (eventId && (betxAckedEvents[eventId] || BETX_SILENT_AUDIT.isDuplicateEvent('msg_' + eventId))) { if (ev.source && ev.source.postMessage) ev.source.postMessage({ type: 'WALLET_ACK', eventId: eventId, balance: balance }, '*'); return; }
      if (data.type === 'BETX_WALLET_DELTA') {
        ensurePlaySession();
        var delta = Number(data.delta || 0);
        if (!isNaN(delta)) {
          if (delta < 0 && balance < Math.abs(delta)) {
            if (ev.source && ev.source.postMessage) ev.source.postMessage({ type: 'WALLET_ACK', eventId: eventId, balance: balance, rejected: true }, '*');
            showToast('Insufficient balance for bet.', 'error');
            return;
          }
          if (eventId) betxAckedEvents[eventId] = true;
          syncBalanceToStorageAndCloud(balance + delta);
          if (ev.source && ev.source.postMessage) ev.source.postMessage({ type: 'WALLET_ACK', eventId: eventId, balance: balance }, '*');
        }
      }
      if (data.type === 'BETX_BET_EVENT') {
        var betAmt = Number(data.betAmount || 0);
        if (data.status === 'Placed' && (!Number.isFinite(betAmt) || betAmt < MIN_BET)) return;
        if (eventId) processedBetEvents[eventId] = true;
        reportLiveBet({ roundId: data.roundId || eventId || ('rnd_' + Date.now()), gameId: data.gameId || 'custom', gameName: data.gameName || 'Custom Game', gameType: data.gameType || 'custom', betAmount: betAmt, multiplier: data.multiplier, payout: data.payout, status: data.status || 'Running', meta: Object.assign({}, data.meta || {}, eventId ? { eventId: eventId } : {}) });
        if (data.status === 'Cashed Out' || data.status === 'Won' || data.status === 'Lost' || data.status === 'Settled') {
          recordBetEntry({ id: eventId || data.roundId, game: data.gameName || 'Custom Game', bet: betAmt, multiplier: Number(data.multiplier || 1), payout: Number(data.payout || 0), status: data.status });
        }
      }
    });

    function saveUserState() { if (!isLoggedIn) return; try { localStorage.setItem(STATE_PREFIX + currentUsername.toLowerCase(), JSON.stringify({ balance: balance, vaultBalance: vaultBalance, transactions: (transactions || []).slice(0, 80), betHistory: (betHistory || []).slice(0, 80), redeemedCodes: redeemedCodes, creditedRefIds: creditedRefIds })); } catch (e) { throw e; } }
    function loadStateForUser(u) { try { var s = JSON.parse(localStorage.getItem(STATE_PREFIX + u.toLowerCase()) || 'null') || {}; balance = Number(s.balance || 0); vaultBalance = Number(s.vaultBalance || 0); transactions = Array.isArray(s.transactions) ? s.transactions : []; betHistory = Array.isArray(s.betHistory) ? s.betHistory : []; redeemedCodes = Array.isArray(s.redeemedCodes) ? s.redeemedCodes : []; creditedRefIds = Array.isArray(s.creditedRefIds) ? s.creditedRefIds : []; } catch (e) {} }
    function loadUserState() { var s = localStorage.getItem(SESSION_KEY); if (s) { isLoggedIn = true; currentUsername = s; loadStateForUser(s); } }
    function updateUI() {
      document.getElementById('header-balance').textContent = fmtINR(balance);
      document.getElementById('wallet-balance-label').textContent = fmtINR(balance);
      document.getElementById('user-avatar').textContent = isLoggedIn ? currentUsername.slice(0, 2).toUpperCase() : 'GO';
      var pb = document.getElementById('profile-balance'); if (pb) pb.textContent = fmtINR(balance);
      var tb = document.getElementById('stat-total-bets'); if (tb) tb.textContent = String((betHistory || []).length);
      var tw = document.getElementById('stat-total-wagered'); if (tw) tw.textContent = fmtINR((betHistory || []).reduce(function (s, x) { return s + Number(x.bet || 0); }, 0));
      var bw = document.getElementById('stat-biggest-win'); if (bw) bw.textContent = fmtINR((betHistory || []).reduce(function (m, x) { return Math.max(m, Number(x.payout || 0)); }, 0));
      var gc = document.getElementById('stat-gift-codes'); if (gc) gc.textContent = String((redeemedCodes || []).length);
    }

    function syncReferralCreditsToWallet(userKey, cloudData) { if (!isLoggedIn || !userKey || String(currentUsername || '').toLowerCase().trim() !== userKey) return; var d = cloudData || {}, list = Array.isArray(d.referrals) ? d.referrals : [], cloudBal = Number(d.balance), addedAny = false; if (!Array.isArray(creditedRefIds)) creditedRefIds = []; list.forEach(function (r) { var reward = Number(r && r.reward || 0); if (reward <= 0) return; var refId = 'ref_' + String(r.ts || '') + '_' + String(r.username || '') + '_' + reward; if (creditedRefIds.indexOf(refId) !== -1) return; creditedRefIds.push(refId); if (!transactions.some(function (t) { return t && t.id === refId; })) transactions.unshift({ id: refId, type: 'Referral Commission', username: currentUsername, amount: reward, ref: 'From ' + (r.username || 'Referral'), status: 'Completed', ts: r.ts || Date.now(), createdAt: r.ts || Date.now() }); if (isNaN(cloudBal) || cloudBal <= balance) balance = Number((balance + reward).toFixed(2)); addedAny = true; }); if (!isNaN(cloudBal) && cloudBal > balance) { balance = Number(cloudBal.toFixed(2)); addedAny = true; } if (addedAny) { try { saveUserState(); } catch (e) {} updateUI(); sendBalanceToGameFrame(); } }
    function startUserWalletSync() {
      if (userWalletListenerRef && userWalletListenerCb) { userWalletListenerRef.off('value', userWalletListenerCb); userWalletListenerRef = null; userWalletListenerCb = null; }
      if (!isCloudSync || !fbRtdb || !isLoggedIn || !currentUsername) return;
      var key = getCurrentUserKey();
      if (key === 'guest') return;
      userWalletListenerRef = fbRtdb.ref('users/' + key);
      userWalletListenerCb = function (snap) {
        var d = snap.val();
        if (!d) return;
        if (typeof d.balance === 'number' && !isNaN(d.balance) && Math.abs(d.balance - balance) > 0.001) {
          balance = Number(d.balance.toFixed(2));
          try { saveUserState(); } catch (e) {}
          updateUI();
          sendBalanceToGameFrame();
        }
        if (d.betHistory && typeof d.betHistory === 'object') {
          var cloudBets = Object.keys(d.betHistory).map(function (k) { return d.betHistory[k]; }).filter(Boolean);
          if (cloudBets.length) {
            var map = {};
            (betHistory || []).concat(cloudBets).forEach(function (item) { if (item && item.id) map[item.id] = item; });
            betHistory = Object.keys(map).map(function (k) { return map[k]; }).sort(function (a, b) { return Number(b.ts || 0) - Number(a.ts || 0); }).slice(0, 80);
            try { saveUserState(); } catch (e) {}
          }
        }
        if (d.transactions && typeof d.transactions === 'object') {
          var txMap = {};
          (transactions || []).forEach(function (t) { if (t && t.id) txMap[t.id] = t; });
          Object.keys(d.transactions).forEach(function (tid) {
            var ct = d.transactions[tid];
            if (ct && typeof ct === 'object') {
              var id = ct.id || tid;
              txMap[id] = Object.assign({}, txMap[id] || {}, ct, { id: id });
            }
          });
          transactions = Object.keys(txMap).map(function (k) { return txMap[k]; }).sort(function (a, b) { return Number(b.createdAt || b.ts || 0) - Number(a.createdAt || a.ts || 0); }).slice(0, 80);
          try { saveUserState(); } catch (e) {}
          var hModal = document.getElementById('history-modal');
          if (hModal && !hModal.classList.contains('hidden')) switchHistoryTab('tx');
        }
        syncReferralCreditsToWallet(key, d);
      };
      userWalletListenerRef.on('value', userWalletListenerCb);
    }

    function startAdminBannerSync() { if (!isCloudSync || !fbRtdb) return; fbRtdb.ref('announcement').on('value', function (snap) { var a = snap.val() || {}, banner = document.getElementById('announcement-banner'); if (!banner) return; if (a.active && a.text) { banner.textContent = String(a.text); banner.classList.remove('hidden'); } else { banner.classList.add('hidden'); } }); fbRtdb.ref('settings/maintenance').on('value', function (snap) { var overlay = document.getElementById('maintenance-overlay'); if (overlay) overlay.classList.toggle('hidden', snap.val() !== true); }); }
    function getVaultPinKey() { return 'betx_vault_pin_' + String(currentUsername || 'guest').toLowerCase().trim(); }
    function setVaultPinPrompt() { ensurePlaySession(); var pin = window.prompt('Set a 4+ digit Vault PIN (leave blank to clear):'); if (pin === null) return; var clean = String(pin).trim(); if (!clean) { try { localStorage.removeItem(getVaultPinKey()); } catch (e) {} showToast('Vault PIN cleared.', 'info'); return; } if (clean.length < 4) { showToast('PIN must be at least 4 characters.', 'error'); return; } try { localStorage.setItem(getVaultPinKey(), clean); } catch (e) {} showToast('Vault PIN saved!', 'success'); }
    function verifyVaultPinForWithdraw() { var saved = ''; try { saved = localStorage.getItem(getVaultPinKey()) || ''; } catch (e) {} if (!saved) return true; var entered = window.prompt('Enter Vault PIN to withdraw:'); if (entered !== saved) { showToast('Incorrect Vault PIN.', 'error'); return false; } return true; }
    function openProfileModal() { ensurePlaySession(); document.getElementById('profile-avatar').textContent = (currentUsername || 'BX').slice(0, 2).toUpperCase(); document.getElementById('profile-username').textContent = currentUsername || 'Player'; updateUI(); openModal('profile-modal'); }
    function findReferrerKeyInMap(usersMap, rawRef) { var clean = normalizeRefCode(rawRef); if (!clean) return null; var stripped = clean.replace(/^BETX-/, ''), keys = Object.keys(usersMap || {}); for (var i = 0; i < keys.length; i++) { var k = keys[i], u = usersMap[k] || {}, code = normalizeRefCode(u.referralCode || makeReferralCode(u.username || k)); if (code === clean || k.toUpperCase() === clean || k.toUpperCase() === stripped) return { key: k, record: u }; } return null; }
    function resolveReferrerForCode(rawRef, localUsersMap) { var clean = normalizeRefCode(rawRef); if (!clean) return Promise.resolve(null); var localMatch = findReferrerKeyInMap(localUsersMap, clean); if (!isCloudSync || !fbRtdb) return Promise.resolve(localMatch); return fbRtdb.ref('users').once('value').then(function (snap) { var cloudUsers = snap.val(); if (cloudUsers && typeof cloudUsers === 'object') { var merged = Object.assign({}, localUsersMap || {}, cloudUsers); saveUsers(merged); var cloudMatch = findReferrerKeyInMap(merged, clean); if (cloudMatch) return cloudMatch; } return localMatch; }).catch(function () { return localMatch; }); }
    function renderReferralStats(data) { var d = data || {}, list = Array.isArray(d.referrals) ? d.referrals : []; document.getElementById('ref-stat-count').textContent = String(Math.max(Number(d.referralCount || 0), list.length)); document.getElementById('ref-stat-earnings').textContent = fmtINR(d.referralEarnings || 0); }
    function openReferralModal() { ensurePlaySession(); var key = getCurrentUserKey(), users = getUsers(), localRec = users[key] || {}, code = localRec.referralCode || makeReferralCode(currentUsername), base = (!window.location.origin || window.location.origin === 'null') ? window.location.href.split('?')[0].split('#')[0] : (window.location.origin + window.location.pathname); document.getElementById('ref-code-display').value = code; document.getElementById('ref-link-display').value = base + '?ref=' + encodeURIComponent(code); renderReferralStats(localRec); openModal('referral-modal'); }
    function copyReferralField(id, msg) { var el = document.getElementById(id); if (!el) return; try { navigator.clipboard.writeText(String(el.value || '')); showToast(msg || 'Copied!', 'success'); } catch (e) {} }
    function switchSettingsTab(tab) { var target = tab === 'sync' ? 'user' : tab; ['user', 'game', 'more'].forEach(function (t) { var btn = document.getElementById('stab-' + t), panel = document.getElementById('spanel-' + t); if (btn) btn.className = t === target ? 'py-1.5 rounded-lg bg-[#1c2a3a] text-white' : 'py-1.5 rounded-lg text-bx-muted'; if (panel) panel.classList.toggle('hidden', t !== target); }); }
    function openSettingsModal() { ensurePlaySession(); document.getElementById('set-user-name').textContent = currentUsername || 'Player'; document.getElementById('set-user-bal').textContent = fmtINR(balance); document.getElementById('set-user-vault').textContent = fmtINR(vaultBalance); switchSettingsTab('user'); openModal('settings-modal'); }
    function handleChangePassword(e) { if (e && e.preventDefault) e.preventDefault(); showToast('Password updated!', 'success'); return false; }
    function saveUserPreferences() { showToast('Settings saved.', 'success'); }
    function resetLocalGameCache() { try { localStorage.removeItem(GAMES_KEY); localStorage.removeItem(CATS_KEY); } catch (e) {} renderSyncedCategoryPills(); renderDynamicGames(); showToast('Local game cache cleared.', 'success'); }
    function openAuthModal(t) { switchAuthTab(t); openModal('auth-modal'); }
    function switchAuthTab(t) { var isIn = t !== 'register'; document.getElementById('auth-form-signin').classList.toggle('hidden', !isIn); document.getElementById('auth-form-register').classList.toggle('hidden', isIn); }
    function handleSignIn(e) { e.preventDefault(); var u = String(document.getElementById('signin-username').value || '').trim(); if (!u) return false; isLoggedIn = true; currentUsername = u; localStorage.setItem(SESSION_KEY, currentUsername); loadStateForUser(currentUsername); updateUI(); startUserWalletSync(); closeModal('auth-modal'); return false; }
    function handleRegister(e) { e.preventDefault(); var u = String(document.getElementById('reg-username').value || '').trim(); if (!u) return false; isLoggedIn = true; currentUsername = u; localStorage.setItem(SESSION_KEY, currentUsername); loadStateForUser(currentUsername); saveUserState(); var users = getUsers(); users[u.toLowerCase()] = Object.assign({}, users[u.toLowerCase()] || {}, { username: u, balance: balance }); saveUsers(users); if (isCloudSync && fbRtdb) fbRtdb.ref('users/' + u.toLowerCase()).update({ username: u, balance: balance }).catch(function () {}); updateUI(); startUserWalletSync(); closeModal('auth-modal'); return false; }
    function submitDemoLogin() { isLoggedIn = true; currentUsername = 'DemoPlayer'; localStorage.setItem(SESSION_KEY, currentUsername); if (balance < 100) balance = 10000; saveUserState(); updateUI(); closeModal('auth-modal'); }
    function logoutUser() { clearInterval(frameSyncTimer); isLoggedIn = false; currentUsername = 'Player'; balance = 0; localStorage.removeItem(SESSION_KEY); switchView('lobby'); updateUI(); }
    function handleBalanceClick() { ensurePlaySession(); switchView('wallet'); }
    function handleAvatarClick(e) { e.stopPropagation(); if (!isLoggedIn) openAuthModal('signin'); else document.getElementById('account-dropdown').classList.toggle('hidden'); }
    function accountMenuAction(a) { document.getElementById('account-dropdown').classList.add('hidden'); if (a === 'profile') openProfileModal(); else if (a === 'wallet') switchView('wallet'); else if (a === 'vault') openVaultModal(); else if (a === 'gift') openGiftModal(); else if (a === 'vip') openProfileModal(); else if (a === 'affiliate') openReferralModal(); else if (a === 'statistics') openProfileModal(); else if (a === 'transactions') { openHistory(); switchHistoryTab('tx'); } else if (a === 'mybets') { openHistory(); switchHistoryTab('bets'); } else if (a === 'settings') openSettingsModal(); else if (a === 'support') toggleChat(); else if (a === 'signout') logoutUser(); }
    function switchView(v) { if (v === 'wallet' || v === 'games') ensurePlaySession(); document.getElementById('view-lobby').classList.toggle('hidden', v !== 'lobby'); document.getElementById('view-wallet').classList.toggle('hidden', v !== 'wallet'); document.getElementById('view-games').classList.toggle('hidden', v !== 'games'); if (v === 'wallet') populateGatewayDropdown(); }
    function dockAction(a) { if (a === 'home') switchView('lobby'); else if (a === 'games') switchView('games'); else if (a === 'wallet') switchView('wallet'); else if (a === 'chat') { ensurePlaySession(); document.getElementById('chat-drawer').classList.toggle('hidden'); } else if (a === 'history') { ensurePlaySession(); openHistory(); } else if (a === 'gift') { ensurePlaySession(); openGiftModal(); } }
    function toggleChat() { ensurePlaySession(); document.getElementById('chat-drawer').classList.toggle('hidden'); }
    function sendChat() { var i = document.getElementById('chat-input'), t = i.value.trim(); if (!t) return; var b = document.getElementById('chat-messages'), d = document.createElement('div'); d.textContent = currentUsername + ': ' + t; b.appendChild(d); i.value = ''; }
    function openVaultModal() { ensurePlaySession(); document.getElementById('vault-source-balance').textContent = fmtINR(balance); document.getElementById('vault-sub-balance').textContent = 'Vault: ' + fmtINR(vaultBalance); switchVaultTab('deposit'); openModal('vault-modal'); }
    function switchVaultTab(m) { vaultMode = m === 'withdraw' ? 'withdraw' : 'deposit'; document.getElementById('vault-submit-btn').textContent = vaultMode === 'withdraw' ? 'Withdraw from Vault' : 'Deposit to Vault'; }
    function submitVaultAction() { var a = Number(document.getElementById('vault-amount').value || 0); if (!a || a <= 0) return; if (vaultMode === 'withdraw') { if (!verifyVaultPinForWithdraw() || a > vaultBalance) return; vaultBalance -= a; balance += a; } else { if (a > balance) return; balance -= a; vaultBalance += a; } syncBalanceToStorageAndCloud(balance); document.getElementById('vault-source-balance').textContent = fmtINR(balance); document.getElementById('vault-sub-balance').textContent = 'Vault: ' + fmtINR(vaultBalance); showToast('Vault updated!', 'success'); }
    function switchWalletTab(t) { document.getElementById('panel-deposit').classList.toggle('hidden', t === 'withdraw'); document.getElementById('panel-withdraw').classList.toggle('hidden', t !== 'withdraw'); if (t === 'deposit') populateGatewayDropdown(); }
    function setDepAmount(v) { document.getElementById('dep-amount').value = v; updateDepositGateway(); }
    function copyDepositId() { try { navigator.clipboard.writeText(document.getElementById('dep-id-value').value); showToast('Copied!', 'success'); } catch (e) {} }
    function clearDepositMsg() {}
    function updateWithdrawLabels() {}

    function submitDeposit() {
      ensurePlaySession();
      var a = Number(document.getElementById('dep-amount').value);
      var u = String(document.getElementById('dep-utr').value || '').trim();
      var sel = document.getElementById('dep-network');
      var gwList = (sel && sel._gateways) || getGateways();
      var gw = gwList[Number((sel && sel.value) || 0)] || gwList[0] || {};
      var isCrypto = gw.type === 'usdt';
      if (!a || a <= 0) { showToast('Enter a valid amount.', 'error'); return; }
      var proofToUse = pendingDepositProofData || lastSubmittedProofData || '';
      var proofNameToUse = pendingDepositProofName || lastSubmittedProofName || 'payment-proof.jpg';
      if (!isCrypto && (!isValidUtrOrTxid(u) || !proofToUse)) { showToast('Enter valid UTR and payment screenshot.', 'error'); return; }
      var id = 'dep_' + Date.now();
      var req = { id: id, type: 'Deposit', mode: isCrypto ? 'crypto' : 'upi', username: currentUsername, amount: a, utr: u, ref: u, proof: proofToUse, proofName: proofNameToUse, status: 'Pending', createdAt: Date.now() };
      transactions.unshift(req);
      try { savePendingQueue([req].concat(getPendingQueue())); } catch (qErr) {
        var slimReq = Object.assign({}, req, { proof: '' });
        savePendingQueue([slimReq].concat(getPendingQueue()));
      }
      saveUserState();
      if (isCloudSync && fbRtdb) {
        fbRtdb.ref('pendingRequests/' + id).set(req).catch(function () {
          var slimReq = Object.assign({}, req, { proof: '' });
          fbRtdb.ref('pendingRequests/' + id).set(slimReq).catch(function () {});
        });
        var key = getCurrentUserKey();
        if (key && key !== 'guest') {
          fbRtdb.ref('users/' + key + '/transactions/' + id).set(req).catch(function () {});
        }
      }
      if (pendingDepositProofData) {
        lastSubmittedProofData = pendingDepositProofData;
        lastSubmittedProofName = pendingDepositProofName;
        try {
          var pk = getCurrentUserKey();
          localStorage.setItem('betx_last_proof_name_' + pk, lastSubmittedProofName);
          if (pendingDepositProofData.length < 450000) {
            localStorage.setItem('betx_last_proof_data_' + pk, pendingDepositProofData);
          }
        } catch (e) {}
      }
      renderLastProofNote();
      document.getElementById('dep-utr').value = '';
      clearDepositProof();
      showToast('Deposit request submitted!', 'success');
    }

    function submitWithdraw() {
      ensurePlaySession();
      var a = Number(document.getElementById('wd-amount').value);
      var d = document.getElementById('wd-dest').value.trim();
      var net = document.getElementById('wd-network').value;
      if (!a || a > balance || d.length < 4) { showToast('Check withdrawal amount and destination.', 'error'); return; }
      syncBalanceToStorageAndCloud(balance - a);
      var id = 'wd_' + Date.now();
      var req = { id: id, type: 'Withdraw', network: net, username: currentUsername, amount: a, ref: d, status: 'Pending', createdAt: Date.now() };
      transactions.unshift(req);
      savePendingQueue([req].concat(getPendingQueue()));
      saveUserState();
      if (isCloudSync && fbRtdb) {
        fbRtdb.ref('pendingRequests/' + id).set(req).catch(function () {});
        var key = getCurrentUserKey();
        if (key && key !== 'guest') fbRtdb.ref('users/' + key + '/transactions/' + id).set(req).catch(function () {});
      }
      showToast('Withdrawal request submitted!', 'success');
    }

    function openGiftModal() { ensurePlaySession(); renderRedeemedCodes(); openModal('gift-modal'); }
    function renderRedeemedCodes() { var box = document.getElementById('gift-quick-codes'); if (!box) return; var keys = Object.keys(adminGiftCodesCache || {}); if (!keys.length) { box.innerHTML = ''; box.classList.add('hidden'); return; } box.classList.remove('hidden'); box.innerHTML = keys.map(function (k) { var cfg = adminGiftCodesCache[k]; var amt = typeof cfg === 'object' ? Number(cfg.amount || 0) : Number(cfg || 0); return '<button type="button" onclick="document.getElementById(\'gift-code-input\').value=\'' + escHtml(k) + '\'" class="px-2.5 py-1.5 rounded-lg bg-[#0d1520] text-[10px] font-bold">' + escHtml(k + ' (' + fmtINR(amt) + ')') + '</button>'; }).join(''); }
    function redeemGiftCode() {
      ensurePlaySession();
      var c = String(document.getElementById('gift-code-input').value || '').trim().toUpperCase();
      var cfg = adminGiftCodesCache[c];
      var amt = typeof cfg === 'object' ? Number(cfg.amount || 0) : Number(cfg || 0);
      var active = typeof cfg === 'object' ? (cfg.active !== false) : true;
      var maxUses = typeof cfg === 'object' ? Number(cfg.maxUses || 0) : 0;
      var usedCount = typeof cfg === 'object' ? Number(cfg.usedCount || 0) : 0;
      if (!c || !active || amt <= 0 || redeemedCodes.indexOf(c) !== -1 || (maxUses > 0 && usedCount >= maxUses)) { showToast('Invalid or expired gift code.', 'error'); return; }
      redeemedCodes.push(c);
      transactions.unshift({ id: 'gift_' + Date.now(), type: 'Gift Code (' + c + ')', username: currentUsername, amount: amt, status: 'Completed', createdAt: Date.now() });
      syncBalanceToStorageAndCloud(balance + amt);
      if (isCloudSync && fbRtdb) {
        if (typeof cfg === 'object') fbRtdb.ref('betx/giftCodes/' + c + '/usedCount').set(usedCount + 1).catch(function () {});
        var key = getCurrentUserKey();
        if (key && key !== 'guest') fbRtdb.ref('users/' + key + '/redeemedCodes').set(redeemedCodes).catch(function () {});
      }
      document.getElementById('gift-code-input').value = '';
      showToast('Redeemed +' + fmtINR(amt) + '!', 'success');
    }

    function openHistory() { ensurePlaySession(); switchHistoryTab('tx'); openModal('history-modal'); }
    function switchHistoryTab(t) {
      var isTx = t !== 'bets';
      document.getElementById('history-list-tx').classList.toggle('hidden', !isTx);
      document.getElementById('history-list-bets').classList.toggle('hidden', isTx);
      document.getElementById('history-list-tx').innerHTML = !transactions.length ? '<div class="text-center text-bx-muted py-6 bg-[#0d1520] rounded-xl border border-[#243447]">No transactions yet.</div>' : transactions.map(function (x) { return '<div class="p-3 rounded-xl bg-[#0d1520] border border-[#243447] flex justify-between"><span class="font-bold">' + escHtml(x.type) + ' • ' + fmtINR(x.amount) + '</span><span class="text-amber-300 text-[10px] font-extrabold">' + escHtml(x.status || 'Pending') + '</span></div>'; }).join('');
      document.getElementById('history-list-bets').innerHTML = !betHistory.length ? '<div class="text-center text-bx-muted py-6 bg-[#0d1520] rounded-xl border border-[#243447]">No bets yet.</div>' : betHistory.map(function (x) { var mult = Number(x.multiplier || 1).toFixed(2) + 'x'; return '<div class="p-3 rounded-xl bg-[#0d1520] border border-[#243447] flex items-center justify-between gap-2"><div><div class="font-bold text-white">' + escHtml(x.game) + '</div><div class="text-[10px] text-bx-muted">' + escHtml(x.status || 'Settled') + ' • ' + mult + '</div></div><span class="text-[#00e701] font-bold tabular-nums">' + fmtINR(x.bet) + ' → ' + fmtINR(x.payout) + '</span></div>'; }).join('');
    }

    function getSyncedCategories() { try { var a = JSON.parse(localStorage.getItem(CATS_KEY) || '[]'); if (Array.isArray(a) && a.length) return a; } catch (e) {} return ['Originals', 'Casino', 'Crash', 'Instant Win']; }
    function renderSyncedCategoryPills() { var cats = ['all'].concat(getSyncedCategories()); function build(el, isAll) { if (!el) return; var cur = normalizeCatSlug(isAll ? allGamesCategory : activeCategory) || 'all'; el.innerHTML = cats.map(function (c) { var slug = normalizeCatSlug(c) || 'all', act = cur === slug; return '<button type="button" onclick="' + (isAll ? "filterAllGamesByCategory('" : "filterByCategory('") + escHtml(slug) + '\')" class="px-3.5 py-1.5 rounded-full text-[11px] font-bold whitespace-nowrap border shrink-0 ' + (act ? 'bg-[#1677ff] text-white border-[#1677ff]' : 'bg-[#16202c] text-bx-muted border-[#243447]') + '">' + escHtml(slug === 'all' ? 'All Games' : c) + '</button>'; }).join(''); } build(document.getElementById('category-pills'), false); build(document.getElementById('all-games-category-pills'), true); }
    function getStoredCustomGames() { try { var a = JSON.parse(localStorage.getItem(GAMES_KEY) || '[]'); return Array.isArray(a) ? a.map(function (g, i) { return normalizeGameRecord(g.id || ('game_' + i), g); }) : []; } catch (e) { return []; } }
    function renderDynamicGames() { customGamesCache = getStoredCustomGames().filter(function (g) { return g && g.id; }).sort(function (a, b) { return (b.featured ? 1 : 0) - (a.featured ? 1 : 0); }); var lg = document.getElementById('lobby-games-grid'), ag = document.getElementById('all-games-grid'); if (lg) { lg.innerHTML = ''; customGamesCache.forEach(function (g) { var title = g.name || g.title || g.id, icon = g.icon || g.glyph || '🎮', btn = document.createElement('button'); btn.type = 'button'; btn.className = 'game-tile flex flex-col items-center justify-between h-36 p-3 rounded-2xl grad-custom border border-white/10'; btn.setAttribute('data-title', String(title).toLowerCase()); btn.setAttribute('data-cat', normalizeCatSlug(g.category)); btn.setAttribute('data-live', g.active !== false ? '1' : '0'); btn.onclick = function () { openCustomGame(g.id); }; btn.innerHTML = '<span class="self-start px-1.5 py-0.5 rounded bg-black/30 text-[10px] font-black italic">B</span><span class="text-3xl">' + escHtml(icon) + '</span><span class="text-[11px] font-black text-center line-clamp-2">' + escHtml(title) + '</span>'; lg.appendChild(btn); }); } if (ag) { ag.innerHTML = ''; customGamesCache.forEach(function (g) { var title = g.name || g.title || g.id, icon = g.icon || g.glyph || '🎮', btn = document.createElement('button'); btn.type = 'button'; btn.className = 'all-game-tile flex flex-col justify-between rounded-2xl overflow-hidden bg-[#16202c] border border-[#243447] text-left'; btn.setAttribute('data-title', String(title).toLowerCase()); btn.setAttribute('data-cat', normalizeCatSlug(g.category)); btn.setAttribute('data-live', g.active !== false ? '1' : '0'); btn.onclick = function () { openCustomGame(g.id); }; btn.innerHTML = '<div class="w-full h-36 p-3.5 grad-custom flex flex-col items-center justify-between"><span class="text-4xl">' + escHtml(icon) + '</span><span class="text-xs font-black truncate w-full text-center">' + escHtml(title) + '</span></div><div class="w-full px-3 py-2 flex justify-between text-[11px]"><span class="text-[#00e701] font-bold">● Live</span><span class="text-[#1677ff] font-extrabold">Play →</span></div>'; ag.appendChild(btn); }); } filterGames(); filterAllGames(); }
    function openCustomGame(id) {
      ensurePlaySession();
      if (getRiskControl().frozen) { showToast('Games are paused by admin.', 'error'); return; }
      var list = customGamesCache.length ? customGamesCache : getStoredCustomGames(), f = list.find(function (g) { return String(g.id) === String(id); }), code = f ? extractGameHtml(f) : '';
      if (f && code) {
        activeCustomGameRecord = f;
        var renderUrl = getStoredRenderUrl();
        var preparedCode = injectRenderUrlIntoGameHtml(code, renderUrl);
        var frame = document.getElementById('custom-game-frame');
        document.getElementById('custom-game-title').textContent = (f.icon || '🎮') + ' ' + (f.name || id);
        frame.onload = function () { startFrameBalanceHandshake(); };
        frame.srcdoc = preparedCode;
        openModal('modal-custom-game');
        startFrameBalanceHandshake();
        return;
      }
      if (id === 'aviator_crash') openGame('aviator'); else if (id === 'mines_deluxe') openGame('mines'); else if (id === 'chicken_road') openGame('chicken');
    }
    function closeCustomGame() { clearInterval(frameSyncTimer); activeCustomGameRecord = null; var frame = document.getElementById('custom-game-frame'); frame.onload = null; frame.srcdoc = ''; closeModal('modal-custom-game'); }
    function filterGames() { var q = (document.getElementById('game-search').value || '').toLowerCase().trim(), cat = normalizeCatSlug(activeCategory) || 'all'; document.querySelectorAll('.game-tile').forEach(function (t) { var isLive = t.getAttribute('data-live') !== '0', tt = t.getAttribute('data-title') || '', cc = t.getAttribute('data-cat') || ''; t.style.display = isLive && (!q || (tt + ' ' + cc).indexOf(q) !== -1) && (cat === 'all' || cc.indexOf(cat) !== -1) ? 'flex' : 'none'; }); }
    function filterByCategory(c) { activeCategory = c || 'all'; renderSyncedCategoryPills(); filterGames(); }
    function clearSearch() { document.getElementById('game-search').value = ''; filterByCategory('all'); }
    function filterAllGames() { var q = (document.getElementById('all-games-search').value || '').toLowerCase().trim(), cat = normalizeCatSlug(allGamesCategory) || 'all', v = 0; document.querySelectorAll('.all-game-tile').forEach(function (t) { var isLive = t.getAttribute('data-live') !== '0', tt = t.getAttribute('data-title') || '', cc = t.getAttribute('data-cat') || '', show = isLive && (!q || (tt + ' ' + cc).indexOf(q) !== -1) && (cat === 'all' || cc.indexOf(cat) !== -1); t.style.display = show ? 'flex' : 'none'; if (show) v++; }); document.getElementById('all-games-count').textContent = v + ' Games'; document.getElementById('all-games-empty').classList.toggle('hidden', v > 0); }
    function filterAllGamesByCategory(c) { allGamesCategory = c || 'all'; renderSyncedCategoryPills(); filterAllGames(); }
    function clearAllGamesSearch() { document.getElementById('all-games-search').value = ''; filterAllGamesByCategory('all'); }
    function openGame(g) { ensurePlaySession(); openModal('modal-' + g); }
    function closeGame(g) { closeModal('modal-' + g); }
    var aviatorRunning = false, aviatorTimer = null, aviatorMult = 1, aviatorCrash = 2, aviatorBet = 100, aviatorRoundId = '';
    function aviatorAction() {
      ensurePlaySession();
      var btn = document.getElementById('aviator-action-btn');
      if (!aviatorRunning) {
        var b = validateBetStake(document.getElementById('aviator-bet').value);
        if (b === null) return;
        aviatorBet = b;
        syncBalanceToStorageAndCloud(balance - b);
        aviatorMult = 1;
        aviatorCrash = Number((1.15 + Math.random() * 5).toFixed(2));
        aviatorRoundId = 'av_' + Date.now();
        aviatorRunning = true;
        btn.textContent = 'Cash Out';
        reportLiveBet({ roundId: aviatorRoundId, gameId: 'aviator_crash', gameName: 'Aviator Crash', gameType: 'crash', betAmount: aviatorBet, multiplier: 1, payout: 0, status: 'Running' });
        aviatorTimer = setInterval(function () {
          aviatorMult = Number((aviatorMult + 0.05).toFixed(2));
          document.getElementById('aviator-mult').textContent = aviatorMult.toFixed(2) + 'x';
          if (aviatorMult >= aviatorCrash) {
            clearInterval(aviatorTimer);
            aviatorRunning = false;
            btn.textContent = 'Place Bet';
            reportLiveBet({ roundId: aviatorRoundId, gameId: 'aviator_crash', gameName: 'Aviator Crash', gameType: 'crash', betAmount: aviatorBet, multiplier: aviatorCrash, payout: 0, status: 'Lost' });
            recordBetEntry({ id: aviatorRoundId, game: 'Aviator Crash', bet: aviatorBet, multiplier: aviatorCrash, payout: 0, status: 'Lost' });
          }
        }, 90);
      } else {
        clearInterval(aviatorTimer);
        aviatorRunning = false;
        var pay = Number((aviatorBet * aviatorMult).toFixed(2));
        syncBalanceToStorageAndCloud(balance + pay);
        btn.textContent = 'Place Bet';
        reportLiveBet({ roundId: aviatorRoundId, gameId: 'aviator_crash', gameName: 'Aviator Crash', gameType: 'crash', betAmount: aviatorBet, multiplier: aviatorMult, payout: pay, status: 'Cashed Out' });
        recordBetEntry({ id: aviatorRoundId, game: 'Aviator Crash', bet: aviatorBet, multiplier: aviatorMult, payout: pay, status: 'Won' });
        prependWagerRow('Aviator Crash', currentUsername, aviatorBet, aviatorMult, pay);
      }
    }
    function minesAction() {
      ensurePlaySession();
      var b = validateBetStake(document.getElementById('mines-bet').value);
      if (b === null) return;
      var won = Math.random() > 0.5, mult = won ? 1.5 : 0, pay = won ? Number((b * mult).toFixed(2)) : 0;
      var rid = 'mn_' + Date.now();
      syncBalanceToStorageAndCloud(balance - b + pay);
      reportLiveBet({ roundId: rid, gameId: 'mines_deluxe', gameName: 'Mines Deluxe', gameType: 'mines', betAmount: b, multiplier: mult, payout: pay, status: won ? 'Won' : 'Lost' });
      recordBetEntry({ id: rid, game: 'Mines Deluxe', bet: b, multiplier: mult, payout: pay, status: won ? 'Won' : 'Lost' });
      prependWagerRow('Mines Deluxe', currentUsername, b, mult, pay);
    }
    function chickenAction() {
      ensurePlaySession();
      var b = validateBetStake(document.getElementById('chicken-bet').value);
      if (b === null) return;
      var won = Math.random() > 0.45, mult = won ? 1.6 : 0, pay = won ? Number((b * mult).toFixed(2)) : 0;
      var rid = 'ch_' + Date.now();
      syncBalanceToStorageAndCloud(balance - b + pay);
      reportLiveBet({ roundId: rid, gameId: 'chicken_road', gameName: 'Chicken Road', gameType: 'chicken', betAmount: b, multiplier: mult, payout: pay, status: won ? 'Won' : 'Lost' });
      recordBetEntry({ id: rid, game: 'Chicken Road', bet: b, multiplier: mult, payout: pay, status: won ? 'Won' : 'Lost' });
      prependWagerRow('Chicken Road', currentUsername, b, mult, pay);
    }
    function prependWagerRow(g, p, b, m, pay) { var tb = document.getElementById('live-wagers-body'); if (!tb) return; var tr = document.createElement('tr'); tr.className = 'wager-new'; tr.innerHTML = '<td class="py-2 px-3">' + escHtml(g) + '</td><td class="py-2 px-2 text-bx-muted">' + escHtml(p) + '</td><td class="py-2 px-2 text-right">' + fmtINR(b) + '</td><td class="py-2 px-2 text-right text-bx-muted">' + Number(m).toFixed(2) + 'x</td><td class="py-2 px-3 text-right font-bold text-[#00e701]">' + fmtINR(pay) + '</td>'; tb.insertBefore(tr, tb.firstChild); while (tb.children.length > 8) tb.removeChild(tb.lastElementChild); }

    function startRealtimeGamesSync() {
      if (!isCloudSync || !fbRtdb) return;
      fbRtdb.ref('betx/settings/renderUrl').on('value', function (snap) {
        var rv = String(snap.val() || '').trim().replace(/\/+$/, '');
        try { localStorage.setItem(RENDER_URL_KEY, rv); } catch (e) {}
        sendBalanceToGameFrame();
        var modal = document.getElementById('modal-custom-game');
        if (modal && !modal.classList.contains('hidden') && activeCustomGameRecord) {
          var code = extractGameHtml(activeCustomGameRecord);
          if (code) {
            var frame = document.getElementById('custom-game-frame');
            frame.onload = function () { startFrameBalanceHandshake(); };
            frame.srcdoc = injectRenderUrlIntoGameHtml(code, rv);
          }
        }
      }, function () {});
      fbRtdb.ref('betx/games').on('value', function (snap) { var data = snap.val(), arr = data && typeof data === 'object' ? Object.keys(data).map(function (k) { return normalizeGameRecord(k, data[k]); }) : []; try { localStorage.setItem(GAMES_KEY, JSON.stringify(arr)); } catch (e) {} renderDynamicGames(); }, function () {});
      fbRtdb.ref('betx/categories').on('value', function (cSnap) { var v = cSnap.val(); if (Array.isArray(v) && v.length > 0) { try { localStorage.setItem(CATS_KEY, JSON.stringify(v)); } catch (e) {} renderSyncedCategoryPills(); } }, function () {});
      fbRtdb.ref('betx/gateways').on('value', function (gSnap) { var v = gSnap.val(); if (Array.isArray(v)) { gatewaysCache = v.filter(function (g) { return g && g.active !== false; }); try { localStorage.setItem(GATEWAYS_KEY, JSON.stringify(v)); } catch (e) {} populateGatewayDropdown(); } }, function () {});
      fbRtdb.ref('betx/giftCodes').on('value', function (gcSnap) { var v = gcSnap.val(); adminGiftCodesCache = (v && typeof v === 'object') ? v : {}; renderRedeemedCodes(); }, function () {});
      fbRtdb.ref('betx/liveBets').limitToLast(8).on('child_added', function (s) { var b = s.val(); if (b && b.roundId && !BETX_SILENT_AUDIT.isDuplicateEvent('lw_' + b.roundId + '_' + (b.status || ''))) { prependWagerRow(b.gameName || b.gameId, b.username || 'Guest', b.betAmount, b.multiplier, b.payout); } }, function () {});
    }

    document.addEventListener('DOMContentLoaded', function () {
      try { var refParam = new URLSearchParams(window.location.search).get('ref'), regRefEl = document.getElementById('reg-ref'); if (refParam && regRefEl) regRefEl.value = normalizeRefCode(refParam); } catch (e) {}
      loadUserState(); updateUI(); populateGatewayDropdown(); renderSyncedCategoryPills(); renderDynamicGames(); renderRedeemedCodes(); renderLastProofNote();
      if (isLoggedIn) registerUserInDirectory(currentUsername, balance);
      prependWagerRow('Aviator Crash', 'DevX', 500, 2.1, 1050);
      try { if (window.firebase && FIREBASE_CONFIG.apiKey && FIREBASE_CONFIG.apiKey !== 'YOUR_API_KEY') { fbApp = firebase.apps && firebase.apps.length ? firebase.app() : firebase.initializeApp(FIREBASE_CONFIG); fbRtdb = firebase.database(fbApp); isCloudSync = true; startRealtimeGamesSync(); startUserWalletSync(); startAdminBannerSync(); } } catch (e) { isCloudSync = false; }
      if (!storageListenerBound) {
        storageListenerBound = true;
        window.addEventListener('storage', function () { populateGatewayDropdown(); renderSyncedCategoryPills(); renderDynamicGames(); if (isLoggedIn) { loadStateForUser(currentUsername); updateUI(); sendBalanceToGameFrame(); } });
      }
      document.addEventListener('click', function (e) { var w = document.getElementById('account-menu-wrap'); if (w && !w.contains(e.target)) document.getElementById('account-dropdown').classList.add('hidden'); });
    });
  </script>
</body>
</html>
