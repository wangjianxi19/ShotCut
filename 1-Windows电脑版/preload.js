const { contextBridge, ipcRenderer, webUtils } = require('electron');

contextBridge.exposeInMainWorld('shotcut', {
  pathForFile: (file) => {
    try { return webUtils.getPathForFile(file); } catch (e) { return file.path || ''; }
  },
  expandMedia: (paths) => ipcRenderer.invoke('media:expand', paths),
  win: {
    minimize: () => ipcRenderer.invoke('win:minimize'),
    maximize: () => ipcRenderer.invoke('win:maximize'),
    close: () => ipcRenderer.invoke('win:close'),
    zoom: (f) => ipcRenderer.invoke('win:zoom', f),
    onState: (cb) => ipcRenderer.on('win-state', (_e, d) => cb(d))
  },
  pickMedia: () => ipcRenderer.invoke('media:pick'),
  pickFolder: () => ipcRenderer.invoke('media:pickFolder'),
  pickMusic: () => ipcRenderer.invoke('music:pick'),
  extractAudio: (videoPath) => ipcRenderer.invoke('audio:extract', videoPath),
  drafts: {
    list: () => ipcRenderer.invoke('draft:list'),
    save: (d) => ipcRenderer.invoke('draft:save', d)
  },
  cache: {
    size: () => ipcRenderer.invoke('cache:size'),
    clear: () => ipcRenderer.invoke('cache:clear')
  },
  exportDir: () => ipcRenderer.invoke('export:dir'),
  ffmpegInfo: () => ipcRenderer.invoke('export:ffmpegInfo'),
  renderVideo: (opts) => ipcRenderer.invoke('export:render', opts),
  onRenderProgress: (cb) => ipcRenderer.on('render:progress', (_e, d) => cb(d)),
  openDataDir: () => ipcRenderer.invoke('app:openDataDir'),
  link: {
    start: () => ipcRenderer.invoke('link:start'),
    stop: () => ipcRenderer.invoke('link:stop'),
    refreshCode: () => ipcRenderer.invoke('link:refreshCode'),
    onIncoming: (cb) => ipcRenderer.on('link:incoming', (_e, items) => cb(items))
  }
});
