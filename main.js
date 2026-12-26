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

  win.loadURL('https://script.google.com/macros/s/AKfycbyw8D_uJdZDuEAhQd5I3jnLo-zZap4dfrTrkfd9VblwHXFinbGDEGW9M-JRJz_g83o/exec');

  // পেজ লোড হলেই উপরের Google Apps Script সতর্কবার্তা ব্যানারটি হাইড করার কোড
  win.webContents.on('did-finish-load', () => {
    win.webContents.insertCSS(`
      body {
        margin-top: -38px !important;
        height: calc(100vh + 38px) !important;
        overflow: hidden !important;
      }
    `);
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
