const {contextBridge, ipcRenderer} = require("electron")

contextBridge.exposeInMainWorld("electron", {
    Minimize: function(){
        ipcRenderer.send("Minimize")
    },
    Maximize: function(){
        ipcRenderer.send("Maximize")
    },
    Close: function(){
        ipcRenderer.send("Close")
    }
})