// ═══════════════════════════════════════
// ConfigShop VPN - Web App
// ═══════════════════════════════════════

let isConnected = false;
let selectedServer = null;
let selectedProtocol = 'vmess';
let selectedConfig = null;

// Load servers from free configs
function getServers() {
    const servers = [];
    for (const [code, data] of Object.entries(FREE_CONFIGS)) {
        servers.push({
            code: code,
            name: data.name,
            flag: data.flag,
            config: data.configs[0].value,
            configName: data.configs[0].name
        });
    }
    return servers;
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadServers();
    loadSavedState();
});

// Load servers into list
function loadServers() {
    const servers = getServers();
    const serverList = document.getElementById('serverList');
    serverList.innerHTML = servers.map((server, index) => `
        <div class="server-item ${selectedServer === index ? 'selected' : ''}" onclick="selectServer(${index})">
            <span class="server-flag">${server.flag}</span>
            <div class="server-info">
                <div class="server-name">${server.name}</div>
                <div class="server-country">${server.configName}</div>
            </div>
            <button class="copy-btn" onclick="event.stopPropagation(); copyConfig(${index})">📋</button>
        </div>
    `).join('');
}

// Select server
function selectServer(index) {
    selectedServer = index;
    const servers = getServers();
    const server = servers[index];
    
    document.getElementById('serverName').textContent = `${server.flag} ${server.name}`;
    document.getElementById('serverName').style.color = 'var(--accent-blue)';
    
    selectedConfig = server.config;
    
    closeModal('serverModal');
    loadServers();
    saveState();
}

// Copy config to clipboard
function copyConfig(index) {
    const servers = getServers();
    const config = servers[index].config;
    
    navigator.clipboard.writeText(config).then(() => {
        showNotification('✅ کانفیگ کپی شد!', 'success');
    }).catch(() => {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = config;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        showNotification('✅ کانفیگ کپی شد!', 'success');
    });
}

// Show servers modal
function showServers() {
    document.getElementById('serverModal').classList.add('active');
}

// Show protocols modal
function showProtocols() {
    document.getElementById('protocolModal').classList.add('active');
    updateProtocolChecks();
}

// Select protocol
function selectProtocol(protocol) {
    selectedProtocol = protocol;
    
    const protocolNames = {
        'vmess': 'V2Ray VMess',
        'vless': 'V2Ray VLESS',
        'wireguard': 'WireGuard',
        'openvpn': 'OpenVPN'
    };
    
    document.getElementById('protocolName').textContent = protocolNames[protocol];
    closeModal('protocolModal');
    updateProtocolChecks();
    saveState();
}

// Update protocol check marks
function updateProtocolChecks() {
    ['vmess', 'vless', 'wireguard', 'openvpn'].forEach(p => {
        document.getElementById(`${p}-check`).textContent = p === selectedProtocol ? '✓' : '';
    });
}

// Toggle connection
function toggleConnect() {
    if (isConnected) {
        disconnect();
    } else {
        connect();
    }
}

// Connect
function connect() {
    if (selectedServer === null) {
        showNotification('لطفاً ابتدا سرور را انتخاب کنید', 'warning');
        showServers();
        return;
    }
    
    const btn = document.getElementById('connectBtn');
    btn.innerHTML = '<span class="loading"></span><span class="btn-text">در حال اتصال...</span>';
    btn.disabled = true;
    
    // Simulate connection delay
    setTimeout(() => {
        isConnected = true;
        updateUI();
        showNotification('✅ با موفقیت متصل شد!', 'success');
        saveState();
        
        // Update speed info
        updateSpeedInfo();
    }, 2000);
}

// Disconnect
function disconnect() {
    const btn = document.getElementById('connectBtn');
    btn.innerHTML = '<span class="loading"></span><span class="btn-text">در حال قطع...</span>';
    btn.disabled = true;
    
    setTimeout(() => {
        isConnected = false;
        updateUI();
        showNotification('⏹ اتصال قطع شد', 'info');
        saveState();
    }, 1000);
}

// Update UI based on connection state
function updateUI() {
    const btn = document.getElementById('connectBtn');
    const statusCard = document.getElementById('statusCard');
    const statusIcon = document.getElementById('statusIcon');
    const statusText = document.getElementById('statusText');
    const statusInfo = document.getElementById('statusInfo');
    
    if (isConnected) {
        btn.className = 'connect-btn disconnecting';
        btn.innerHTML = '<span class="btn-text">قطع اتصال</span><span class="btn-icon">⏹</span>';
        btn.disabled = false;
        
        statusCard.classList.add('connected');
        statusIcon.innerHTML = '<div class="pulse-ring"></div><div class="status-circle">🔒</div>';
        statusText.textContent = 'متصل ✅';
        statusText.style.color = 'var(--accent-green)';
        
        const servers = getServers();
        statusInfo.textContent = servers[selectedServer].name;
    } else {
        btn.className = 'connect-btn';
        btn.innerHTML = '<span class="btn-text">اتصال</span><span class="btn-icon">⚡</span>';
        btn.disabled = false;
        
        statusCard.classList.remove('connected');
        statusIcon.innerHTML = '<div class="pulse-ring"></div><div class="status-circle">🔌</div>';
        statusText.textContent = 'قطع شده';
        statusText.style.color = '';
        statusInfo.textContent = 'آماده اتصال';
        document.getElementById('speedInfo').innerHTML = '<span>ping: ---</span><span>سرعت: ---</span>';
    }
}

// Update speed info
function updateSpeedInfo() {
    if (!isConnected) return;
    
    const ping = Math.floor(Math.random() * 50) + 30;
    const speed = (Math.random() * 50 + 10).toFixed(1);
    
    document.getElementById('speedInfo').innerHTML = `
        <span>ping: ${ping}ms</span>
        <span>سرعت: ${speed} Mbps</span>
    `;
    
    if (isConnected) {
        setTimeout(updateSpeedInfo, 3000);
    }
}

// Close modal
function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: ${type === 'success' ? 'var(--accent-green)' : type === 'warning' ? 'var(--accent-orange)' : type === 'error' ? 'var(--accent-red)' : 'var(--accent-blue)'};
        color: white;
        padding: 12px 24px;
        border-radius: 12px;
        font-family: 'Vazirmatn', sans-serif;
        font-size: 14px;
        font-weight: 500;
        z-index: 999;
        animation: slideDown 0.3s ease;
        box-shadow: 0 4px 20px rgba(0,0,0,0.3);
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideUp 0.3s ease reverse';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Save state to localStorage
function saveState() {
    localStorage.setItem('vpnState', JSON.stringify({
        selectedServer,
        selectedProtocol,
        isConnected
    }));
}

// Load saved state
function loadSavedState() {
    const saved = localStorage.getItem('vpnState');
    if (saved) {
        const state = JSON.parse(saved);
        selectedServer = state.selectedServer;
        selectedProtocol = state.selectedProtocol || 'vmess';
        
        if (selectedServer !== null) {
            const servers = getServers();
            const server = servers[selectedServer];
            if (server) {
                document.getElementById('serverName').textContent = `${server.flag} ${server.name}`;
                selectedConfig = server.config;
            }
        }
        
        document.getElementById('protocolName').textContent = {
            'vmess': 'V2Ray VMess',
            'vless': 'V2Ray VLESS',
            'wireguard': 'WireGuard',
            'openvpn': 'OpenVPN'
        }[selectedProtocol];
    }
}

// Show tab
function showTab(tab) {
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    event.currentTarget.classList.add('active');
    
    if (tab === 'servers') {
        showServers();
    } else if (tab === 'settings') {
        showSettings();
    }
}

// Show settings
function showSettings() {
    showNotification('تنظیمات در حال توسعه', 'info');
}

// Add CSS animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from { transform: translate(-50%, -100%); opacity: 0; }
        to { transform: translate(-50%, 0); opacity: 1; }
    }
    .copy-btn {
        background: var(--card-hover);
        border: none;
        padding: 8px 12px;
        border-radius: 8px;
        cursor: pointer;
        font-size: 16px;
        transition: all 0.2s ease;
    }
    .copy-btn:active {
        background: var(--accent-blue);
        transform: scale(0.95);
    }
`;
document.head.appendChild(style);
