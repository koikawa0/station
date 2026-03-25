const {app, BrowserWindow, ipcMain} = require("electron")
const path = require("path")

app.whenReady()
.then(function() {
    const win = new BrowserWindow({
        autoHideMenuBar: true,
        frame: false, 
        icon: path.join(__dirname, "./public/icon.png"),
        minHeight: 600,
        minWidth: 512,
        resizable: false,
        title: "Station",
        webPreferences: {
            preload: path.join(__dirname, "preload.js")
        }
    })

    win.loadFile(path.join(__dirname, "./public/index.html"))

    ipcMain.on("Minimize", function(){
        win.minimize()
    })

    ipcMain.on("Maximize", function(){
        win.isMaximized() ?
        win.unmaximize() : win.maximize()
    })

    ipcMain.on("Close", function(){
        app.quit()
    })
})