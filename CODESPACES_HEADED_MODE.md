# Run Playwright in Headed Mode in GitHub Codespaces

GitHub Codespaces does not provide an X server or a visible desktop by default. Use Xvfb, x11vnc, and noVNC to create a virtual desktop.

## 1. Install dependencies

```bash
sudo apt-get update
sudo apt-get install -y xvfb x11vnc novnc
npx playwright install --with-deps webkit
```

Use `chromium` or `firefox` instead of `webkit` if that browser will be used.

## 2. Configure Playwright for headed mode

Set `headless: false` in `playwright.config.ts`:

```ts
use: {
  headless: false,
}
```

Do not add Chromium-only arguments such as `--start-maximized` to the global `launchOptions`. Chromium-only arguments must be configured only in the Chromium project.

WebKit also supports headed mode, but it must run on the virtual X display.

## 3. Start Xvfb

Open terminal 1:

```bash
Xvfb :99 -screen 0 1920x1080x24 -nolisten tcp
```

Keep this terminal running.

## 4. Start x11vnc

Open terminal 2:

```bash
DISPLAY=:99 x11vnc -display :99 -forever -shared -nopw -rfbport 5900
```

Keep this terminal running.

## 5. Start noVNC

Open terminal 3:

```bash
/usr/share/novnc/utils/novnc_proxy --listen 6080 --vnc localhost:5900
```

Keep this terminal running.

## 6. Open the virtual desktop

1. Open the **Ports** panel in VS Code.
2. Find or add port `6080`.
3. Set the port visibility to **Private** or **Public**.
4. Right-click port `6080` and select **Open in Browser**.
5. Add `/vnc.html` to the URL if it is not already present.
6. Click **Connect**.

The address will look similar to:

```text
https://<codespace-name>-6080.app.github.dev/vnc.html
```

## 7. Run a headed test

Open terminal 4:

```bash
cd /workspaces/playwright-bdd-framework
DISPLAY=:99 npm run run:tag -- --headed
```

The test browser will open in the virtual desktop shown by noVNC.

To run another Playwright command headed, add `--headed` and set `DISPLAY=:99`. For example:

```bash
DISPLAY=:99 npx bddgen
DISPLAY=:99 npx playwright test --project=webkit --headed
```

## 8. View the HTML report

Start the Playwright report server:

```bash
npx playwright show-report playwright-report --host 127.0.0.1 --port 9323
```

Keep this terminal running.

Open Chromium on the virtual desktop:

```bash
DISPLAY=:99 npx playwright open -b chromium http://127.0.0.1:9323
```

The report will appear inside the noVNC virtual desktop.

Start the reportingLabs report server:

```bash
cd /workspaces/playwright-bdd-framework

python3 -m http.server 9324 \
  --bind 127.0.0.1 \
  --directory reporting-labs
```

Keep this terminal running.

Open reportingLabs in Chromium on the virtual desktop:

```bash
DISPLAY=:99 npx playwright open -b chromium http://127.0.0.1:9324/index.html
```

The reportingLabs report is available at `reporting-labs/index.html` after a test run.

## 9. Stop the services

Press `Ctrl+C` in the report-server terminals and in each terminal running Xvfb, x11vnc, or noVNC.

Alternatively, stop the services by process name:

```bash
# Stop noVNC and websockify
pgrep -f 'novnc_proxy|websockify' | xargs -r kill

# Stop x11vnc
pgrep -f 'x11vnc.*5900' | xargs -r kill

# Stop Xvfb display :99
pgrep -f 'Xvfb :99' | xargs -r kill
```

Stop the Playwright report server by finding its process:

```bash
pgrep -af 'playwright show-report|playwright.*show-report'
```

Then terminate the reported process ID:

```bash
kill <PID>
```

Stop the reportingLabs HTTP server:

```bash
pgrep -af 'python3 -m http.server 9324'
```

Then terminate the reported process ID:

```bash
kill <PID>
```

## 10. Verify everything stopped

```bash
ps -eo pid,cmd | grep -E '[X]vfb|[x]11vnc|[n]ovnc_proxy|[w]ebsockify|[p]laywright show-report'
ss -ltnp | grep -E ':(5900|6080|9323|9324)\b'
```

The commands should return no matching processes or listening ports.

## 11. Start again

Repeat the steps in this order:

1. Start Xvfb.
2. Start x11vnc.
3. Start noVNC.
4. Open port `6080` in VS Code and connect through noVNC.
5. Run the headed test with `DISPLAY=:99`.
