const { app, BrowserWindow } = require('electron');
const path = require('path');

/**
 * M£RA.DEV ELECTRON CORE
 * Built-in environment check to fix the ERR_REQUIRE_ESM error.
 * app.isPackaged will be false during npm run electron-dev
 */
const isDev = !app.isPackaged;

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    title: "M£RA.DEV Portfolio Console",
    // Ensure logo.png is inside the public folder
    icon: path.join(__dirname, 'logo.png'), 
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false, // Allows Electron and React to talk easily
    },
  });

  // If in development, load the React dev server (localhost:3000)
  // If in production, load the static build files
  win.loadURL(
    isDev
      ? 'http://localhost:3000'
      : `file://${path.join(__dirname, '../build/index.html')}`
  );

  // Automatically open the DevTools only in development mode
  if (isDev) {
    win.webContents.openDevTools();
  }
}

// Initialize the app
app.whenReady().then(createWindow);

// Quit when all windows are closed, except on macOS
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});