const http = require('http');
const { exec } = require('child_process');

const PORT = 3000;

const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Playwright Test Runner</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .container {
            text-align: center;
            padding: 40px;
            background: rgba(255, 255, 255, 0.05);
            border-radius: 20px;
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.1);
            max-width: 600px;
            width: 90%;
        }
        h1 { color: #fff; margin-bottom: 10px; font-size: 1.8rem; }
        p { color: #94a3b8; margin-bottom: 30px; }
        
        .dropdown-container {
            margin-bottom: 25px;
        }
        .dropdown-label {
            color: #94a3b8;
            font-size: 0.9rem;
            margin-bottom: 8px;
            display: block;
        }
        .account-dropdown {
            width: 100%;
            padding: 12px 16px;
            font-size: 1rem;
            border: 1px solid rgba(255, 255, 255, 0.2);
            border-radius: 8px;
            background: #0f172a;
            color: #e2e8f0;
            cursor: pointer;
            appearance: none;
            background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2'%3E%3Cpolyline points='6,9 12,15 18,9'%3E%3C/polyline%3E%3C/svg%3E");
            background-repeat: no-repeat;
            background-position: right 12px center;
            background-size: 16px;
        }
        .account-dropdown:focus {
            outline: none;
            border-color: #2dd4bf;
        }
        
        .run-button {
            background: linear-gradient(135deg, #2dd4bf 0%, #14b8a6 100%);
            color: #0f172a;
            border: none;
            padding: 16px 48px;
            font-size: 1.1rem;
            font-weight: 600;
            border-radius: 12px;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0 4px 20px rgba(45, 212, 191, 0.3);
        }
        .run-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 30px rgba(45, 212, 191, 0.4);
        }
        .run-button:disabled {
            background: #475569;
            cursor: not-allowed;
            transform: none;
            box-shadow: none;
        }
        .status {
            margin-top: 20px;
            padding: 15px;
            border-radius: 8px;
            display: none;
        }
        .status.running { display: block; background: #1e3a5f; color: #60a5fa; }
        .status.success { display: block; background: #14532d; color: #4ade80; }
        .status.error { display: block; background: #7f1d1d; color: #fca5a5; }
        .output {
            margin-top: 20px;
            background: #0f172a;
            padding: 15px;
            border-radius: 8px;
            text-align: left;
            color: #e2e8f0;
            font-family: 'Monaco', 'Menlo', monospace;
            font-size: 0.8rem;
            max-height: 300px;
            overflow-y: auto;
            white-space: pre-wrap;
            display: none;
        }
                .action-dropdown {
            border-color: rgba(99, 102, 241, 0.5);
        }
        .action-dropdown:focus {
            border-color: #6366f1;
        }
        .selected-account {
            margin-top: 15px;
            padding: 10px;
            background: rgba(45, 212, 191, 0.1);
            border-radius: 8px;
            color: #2dd4bf;
            font-size: 0.9rem;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>360 Connect Test Interface</h1>
        <p>Run the Suppliers Accounts spec</p>
        
        <div class="dropdown-container">
            <label class="dropdown-label">Select Account to View:</label>
            <select class="account-dropdown" id="accountSelect">
                <option value="AAAMB, LLC">AAAMB, LLC</option>
                <option value="1st Key Technology Group" selected>1st Key Technology Group</option>
                <option value="3D Solutions, LLC (Formerly Reliant Practice, LLC.)">3D Solutions, LLC (Formerly Reliant Practice, LLC.)</option>
                <option value="3i International">3i International</option>
                <option value="4SaleContainers.com">4SaleContainers.com</option>
                <option value="8x8, Inc.">8x8, Inc.</option>
                <option value="A - 1 Storage">A - 1 Storage</option>
                <option value="A AAA Mobile Storage">A AAA Mobile Storage</option>
                <option value="A Plus Business Systems, Inc.">A Plus Business Systems, Inc.</option>
                <option value="A&M Cold Storage">A&M Cold Storage</option>
            </select>
        </div>
        
        <div class="dropdown-container">
            <label class="dropdown-label">Select Action:</label>
            <select class="account-dropdown action-dropdown" id="actionSelect">
                <option value="Enable">Enable</option>
                <option value="Disable">Disable</option>
                <option value="Delete">Delete</option>
            </select>
        </div>
        
        <div class="selected-account" id="selectedDisplay">
            Testing account: <strong>1st Key Technology Group</strong> → Action: <strong>Enable</strong>
        </div>
        
        <button class="run-button" onclick="runTest()" style="margin-top: 20px;">▶ Run Test</button>
        
        <div class="status" id="status"></div>
        <div class="output" id="output"></div>
    </div>
    
    <script>
        const accountSelect = document.getElementById('accountSelect');
        const actionSelect = document.getElementById('actionSelect');
        const selectedDisplay = document.getElementById('selectedDisplay');
        
        function updateDisplay() {
            selectedDisplay.innerHTML = 'Testing account: <strong>' + accountSelect.value + '</strong> → Action: <strong>' + actionSelect.value + '</strong>';
        }
        
        accountSelect.addEventListener('change', updateDisplay);
        actionSelect.addEventListener('change', updateDisplay);
        
        async function runTest() {
            const btn = document.querySelector('.run-button');
            const status = document.getElementById('status');
            const output = document.getElementById('output');
            const accountName = accountSelect.value;
            const action = actionSelect.value;
            
            btn.disabled = true;
            btn.textContent = '⏳ Running...';
            status.className = 'status running';
            status.textContent = 'Testing account: ' + accountName + ' with action: ' + action + '... Please wait.';
            output.style.display = 'none';
            
            try {
                const response = await fetch('/run-test?account=' + encodeURIComponent(accountName) + '&action=' + encodeURIComponent(action));
                const data = await response.json();
                
                output.textContent = data.output || data.error;
                output.style.display = 'block';
                
                if (data.success) {
                    status.className = 'status success';
                    status.textContent = '✓ Test passed for: ' + accountName + ' (' + action + ')';
                } else {
                    status.className = 'status error';
                    status.textContent = '✗ Test failed for: ' + accountName;
                }
            } catch (err) {
                status.className = 'status error';
                status.textContent = '✗ Connection error';
            }
            
            btn.disabled = false;
            btn.textContent = '▶ Run Test';
        }
    </script>
</body>
</html>
`;

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(html);
    } else if (req.url.startsWith('/run-test')) {
        const urlParams = new URL(req.url, 'http://localhost').searchParams;
        const accountName = urlParams.get('account') || '1st Key Technology Group';
        const action = urlParams.get('action') || 'Enable';

        res.writeHead(200, { 'Content-Type': 'application/json' });

        // Pass account name and action as environment variables to the test
        const env = { ...process.env, TEST_ACCOUNT_NAME: accountName, TEST_ACTION: action };

        exec('npx playwright test tests/specs/go_to_accounts.spec.ts --headed', { env }, (error, stdout, stderr) => {
            res.end(JSON.stringify({
                success: !error,
                output: stdout || stderr,
                error: error ? error.message : null
            }));
        });
    } else {
        res.writeHead(404);
        res.end('Not found');
    }
});

server.listen(PORT, () => {
    console.log(`🎭 Test Runner available at http://localhost:${PORT}`);
});