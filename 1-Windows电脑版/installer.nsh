; ==========================================================
; ShotCut AI 视频剪辑 · NSIS 安装脚本扩展
; 作用：把默认安装目录设为 D 盘下的软件名文件夹，
;       用户仍可在安装向导里点「浏览」自由更改。
; ==========================================================

!macro preInit
  SetRegView 64
  WriteRegExpandStr HKLM "${INSTALL_REGISTRY_KEY}" InstallLocation "D:\ShotCut AI 视频剪辑"
  WriteRegExpandStr HKCU "${INSTALL_REGISTRY_KEY}" InstallLocation "D:\ShotCut AI 视频剪辑"
  SetRegView 32
  WriteRegExpandStr HKLM "${INSTALL_REGISTRY_KEY}" InstallLocation "D:\ShotCut AI 视频剪辑"
  WriteRegExpandStr HKCU "${INSTALL_REGISTRY_KEY}" InstallLocation "D:\ShotCut AI 视频剪辑"
!macroend

; 安装完成后的事（保持默认：不开机自启，由软件里的设置项控制）
!macro customInstall
  ; 桌面快捷方式由 electron-builder 的 createDesktopShortcut 负责
!macroend

!macro customUnInstall
  ; 卸载时清理开机自启项（如果用户曾开启）
  DeleteRegValue HKCU "Software\Microsoft\Windows\CurrentVersion\Run" "ShotCut AI"
!macroend
