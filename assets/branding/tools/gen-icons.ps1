param([string]$Out)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$inv = [Globalization.CultureInfo]::InvariantCulture
function F([double]$n) { $n.ToString('0.###', $inv) }

# Mark fitted into a 512 square: height 400, centred.
$s  = 400 / 573
$ox = (512 - 331.6 * $s) / 2 - 331.8 * $s
$oy = 56 - 135.8 * $s
$lineW = 10   # thicker than the logo line so it survives at small sizes

$svg = @"
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="88" fill="#EBE3D8"/>
  <g transform="translate($(F $ox) $(F $oy)) scale($(F $s))">
    <path fill="#D7C8B8" d="M498.5,191.1 A166.7,166.7 0 0 0 498.5,524.5 Z"/>
    <path fill="#7D634C" d="M510.2,351.5 A153.2,153.2 0 0 1 510.2,657.9 Z"/>
    <rect fill="#3A2A1C" x="$(F (500 - $lineW/2))" y="135.8" width="$lineW" height="573"/>
  </g>
</svg>
"@
[IO.File]::WriteAllText((Join-Path $Out 'favicon.svg'), $svg, (New-Object Text.UTF8Encoding $false))

function Write-Png([int]$size, [string]$name) {
  $bmp = New-Object Drawing.Bitmap $size, $size
  $g = [Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = 'AntiAlias'; $g.PixelOffsetMode = 'HighQuality'
  $g.Clear([Drawing.ColorTranslator]::FromHtml('#EBE3D8'))
  $k = $size / 512
  $g.ScaleTransform($k, $k)
  $g.TranslateTransform($ox, $oy)
  $g.ScaleTransform($s, $s)
  $stone = New-Object Drawing.SolidBrush ([Drawing.ColorTranslator]::FromHtml('#D7C8B8'))
  $umber = New-Object Drawing.SolidBrush ([Drawing.ColorTranslator]::FromHtml('#7D634C'))
  $esp   = New-Object Drawing.SolidBrush ([Drawing.ColorTranslator]::FromHtml('#3A2A1C'))
  $g.FillPie($stone, [single](498.5-166.7), [single](357.8-166.7), [single](333.4), [single](333.4), 90, 180)
  $g.FillPie($umber, [single](510.2-153.2), [single](504.7-153.2), [single](306.4), [single](306.4), 270, 180)
  $g.FillRectangle($esp, [single](500 - $lineW/2), [single]135.8, [single]$lineW, [single]573)
  $g.Dispose()
  $bmp.Save((Join-Path $Out $name), [Drawing.Imaging.ImageFormat]::Png)
  $bmp.Dispose()
}
Write-Png 32  'favicon-32.png'
Write-Png 180 'apple-touch-icon.png'
Write-Png 512 'icon-512.png'
Write-Output 'done'
