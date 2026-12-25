const { app, BrowserWindow } = require('electron');

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    icon: __dirname + '/icon.png',
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  // আপনার দেওয়া Google Apps Script URL
  win.loadURL('https://script.google.com/macros/s/AKfycbyw8D_uJdZDuEAhQd5I3jnLo-zZap4dfrTrkfd9VblwHXFinbGDEGW9M-JRJz_g83o/exec');
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
