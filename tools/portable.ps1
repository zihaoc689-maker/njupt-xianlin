# Usage from the project directory after npm run build:
# pwsh -NoProfile -File tools/portable.ps1
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$out = Join-Path $root 'dist'
$manifest = Get-Content -LiteralPath (Join-Path $root 'version.json') -Raw -Encoding UTF8 | ConvertFrom-Json
$html = Join-Path $root 'index.html'
if ((Get-Item -LiteralPath $html).Length -ne $manifest.bytes -or
    (Get-FileHash -LiteralPath $html -Algorithm SHA256).Hash -ne $manifest.sha256) {
    throw 'Rebuild index.html and version.json together before packaging.'
}
New-Item -Path $out -ItemType Directory -Force | Out-Null
$game = Join-Path $out 'NJUPT-Xianlin.html'
Copy-Item -LiteralPath $html -Destination $game -Force
$archive = Join-Path $out 'NJUPT-Xianlin.zip'
$temp = Join-Path $out ("build-" + [guid]::NewGuid() + ".zip")
$files = [ordered]@{
    'NJUPT-Xianlin.html' = $game
    'cards/South.jpg' = Join-Path $root 'docs/invite/south.jpg'
    'cards/Meilan.jpg' = Join-Path $root 'docs/invite/meilan.jpg'
    'cards/Third.jpg' = Join-Path $root 'docs/invite/third.jpg'
    'cards/East.jpg' = Join-Path $root 'docs/invite/east.jpg'
    'cards/Grove.jpg' = Join-Path $root 'docs/invite/grove.jpg'
    'cards/Track.jpg' = Join-Path $root 'docs/invite/track.jpg'
    'cards/Dingshan.jpg' = Join-Path $root 'docs/invite/dingshan.jpg'
}
$instructions = @"
南邮仙林漫游  v$($manifest.version)
南京邮电大学仙林校区 · 非官方 3D 漫游游戏

解压后用新版 Chrome 或 Edge 打开 NJUPT-Xianlin.html。无需安装，断网也能玩。
如果无法进入，请确认浏览器支持 WebGL 2 并开启图形加速。

单击画面锁定鼠标，移动鼠标转向，按住 Alt 自由观察，Esc 释放鼠标。
WASD 移动，Shift 加速，B 骑车或下车，骑行时空格刹车。
M 打开地图，G 暂停或继续引导，T 切换时段，P 保存照片，O 打开设置。
在地图里搜索「林间小路」，选择「林间漫步」可从学生事务服务中心经文科楼、警务室走到计算机学科楼南侧。
在地图里搜索「南操」，选择「南操漫步」可从东门沿战邮路上台阶，经过看台和南弯道，走到微型消防站。
在地图里搜索「东门」，选择「东门漫步」可从取餐柜经战邮路和邮局走到快递点。
在地图里搜索「南三食堂」，选中后点「环骑南三」，可用约 77 秒绕食堂一周。

分享游戏
https://zihaoc689-maker.github.io/njupt-xianlin/
可将 cards 里的南门出发、梅兰夜行、鼎山骑行、环骑南三、东门漫步、林间漫步或南操漫步邀请卡发给朋友。
游戏内进入「漫游设置」的「分享与更新」，可复制链接或用眼前的画面生成新卡片。

更新游戏
默认在启动后联网检查更新。发现新版会请求另存为新 HTML，打开新文件即可游玩。
旧文件不会被覆盖。如果自动下载被拦截，可在「分享与更新」内手动保存。
也可以关闭自动更新，或从此处下载最新版。
https://github.com/zihaoc689-maker/njupt-xianlin/releases/latest

地图和场景经过艺术化处理，仅供游戏内探索。
"@
Add-Type -AssemblyName System.IO.Compression.FileSystem
$zip = [System.IO.Compression.ZipFile]::Open($temp, [System.IO.Compression.ZipArchiveMode]::Create)
try {
    foreach ($name in $files.Keys) {
        [void][System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, $files[$name], $name)
    }
    $writer = [System.IO.StreamWriter]::new($zip.CreateEntry('README.txt').Open(), [System.Text.UTF8Encoding]::new($true))
    try { $writer.WriteLine($instructions) } finally { $writer.Dispose() }
} finally { $zip.Dispose() }
Move-Item -LiteralPath $temp -Destination $archive -Force
Get-FileHash -LiteralPath @($game,$archive) -Algorithm SHA256 | Format-List Path,Hash
