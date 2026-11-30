const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('triConnect', {
  minimize: () => ipcRenderer.send('window:minimize'),
  maximize: () => ipcRenderer.send('window:maximize'),
  close: () => ipcRenderer.send('window:close'),
  openExternal: (url) => ipcRenderer.send('open:external', url)
});
