param([string]$Out)
# Generates Studio Chawla logo SVGs. Geometry measured from studio_chawla_full_image_8k_no_edits.png
# (1932px preview scaled to a 1000-unit canvas: factor 0.5176).
$ErrorActionPreference = 'Stop'
$inv = [Globalization.CultureInfo]::InvariantCulture
function F([double]$n) { $n.ToString('0.###', $inv) }

$C = @{ linen='#EBE3D8'; travertine='#D7C8B8'; umber='#7D634C'; espresso='#3A2A1C'; ink='#1E1914' }
$K = 0.5176  # display px -> canvas units

# Glyphs drawn on a 100-unit cap height; w = ink width.
$G = @{
  'S' = @{ w=62;  d='M56,15 C51,6.5 43,3.5 32,3.5 C18,3.5 8,11 8,25 C8,39 18,45 31,49 C47,53.5 58.5,60 58.5,75 C58.5,90 47,96.5 31,96.5 C18,96.5 8.5,91 3.5,82' }
  'T' = @{ w=74;  d='M0,3.5 H74 M37,3.5 V100' }
  'U' = @{ w=78;  d='M3.5,0 V62 C3.5,85 18,96.5 39,96.5 C60,96.5 74.5,85 74.5,62 V0' }
  'D' = @{ w=88;  d='M3.5,3.5 V96.5 H36 C68,96.5 84.5,76 84.5,50 C84.5,24 68,3.5 36,3.5 Z' }
  'I' = @{ w=7;   d='M3.5,0 V100' }
  'O' = @{ w=104; d='M52,3.5 A48.5,46.5 0 1 1 52,96.5 A48.5,46.5 0 1 1 52,3.5 Z' }
  'C' = @{ w=92;  d='M88.5,23.9 A46.5,46.5 0 1 0 88.5,76.1' }
  'H' = @{ w=77;  d='M3.5,0 V100 M73.5,0 V100 M3.5,50 H73.5' }
  'A' = @{ w=90;  d='M2,100 L45,8 L88,100 M18,66 H72' }
  '^' = @{ w=90;  d='M2,100 L45,8 L88,100' }   # crossbar-less A, as in the original wordmark
  'W' = @{ w=106; d='M2,0 L28,88 L53,12 L78,88 L104,0' }
  'L' = @{ w=62;  d='M3.5,0 V96.5 H62' }
  'R' = @{ w=62;  d='M3.5,100 V3.5 H30 C47,3.5 56,13 56,28.5 C56,44 47,53.5 30,53.5 H3.5 M30,53.5 L60,100' }
  'E' = @{ w=58;  d='M58,3.5 H3.5 V96.5 H58 M3.5,50 H52' }
  'N' = @{ w=82;  d='M3.5,100 V12 L78.5,88 V0' }
}

# Measured letter centres (display px) from the source image.
$word = @(@('S',278.5),@('T',388),@('U',507.5),@('D',636.5),@('I',736.5),@('O',841.5),
          @('C',1038),@('H',1164),@('A',1280.5),@('W',1404),@('L',1534.5),@('^',1644))
$tag  = @(@('A',399),@('R',450),@('C',500.5),@('H',554.5),@('I',598),@('T',637),@('E',683.5),@('C',732),
          @('T',781),@('U',829.5),@('R',880.5),@('E',927.5),
          @('I',1155),@('N',1199.5),@('T',1251),@('E',1297.5),@('R',1345),@('I',1385.5),@('O',1432.5),@('R',1486.5),@('S',1534))

function Get-Letters($list, [double]$top, [double]$scale) {
  $sb = New-Object Text.StringBuilder
  foreach ($l in $list) {
    $glyph = $G[$l[0]]; $cx = $l[1] * $K
    $x = $cx - ($glyph.w / 2) * $scale
    [void]$sb.Append("      <path transform=`"translate($(F $x) $(F $top)) scale($(F $scale))`" d=`"$($glyph.d)`"/>`n")
  }
  $sb.ToString()
}

$sW = 86.4 * $K / 100; $topW = 1434.4 * $K    # wordmark cap height 86.4px
$sT = 33.0 * $K / 100; $topT = 1593.9 * $K    # tagline cap height 33px

function Get-Mark($stone, $umber, $lineCol, [double]$lineW = 3.1) {
@"
    <g id="mark">
      <path fill="$stone" d="M498.5,191.1 A166.7,166.7 0 0 0 498.5,524.5 Z"/>
      <path fill="$umber" d="M510.2,351.5 A153.2,153.2 0 0 1 510.2,657.9 Z"/>
      <rect fill="$lineCol" x="$(F (500 - $lineW/2))" y="135.8" width="$(F $lineW)" height="573"/>
    </g>
"@
}

function Get-Type($inkCol, $tagCol) {
@"
    <g id="wordmark" fill="none" stroke="$inkCol" stroke-width="8" stroke-linejoin="miter" stroke-miterlimit="6">
$(Get-Letters $word $topW $sW)    </g>
    <g id="tagline" fill="none" stroke="$tagCol" stroke-width="9" stroke-linejoin="miter" stroke-miterlimit="6">
$(Get-Letters $tag $topT $sT)    </g>
    <rect id="divider" fill="$tagCol" x="$(F (1043.5*$K - 0.8))" y="$(F (1587.3*$K))" width="1.6" height="$(F ((1634.9-1587.3)*$K))"/>
"@
}

function Write-Svg($name, $viewBox, $body, $title) {
  $svg = @"
<svg xmlns="http://www.w3.org/2000/svg" viewBox="$viewBox" role="img" aria-label="$title">
  <title>$title</title>
$body</svg>
"@
  [IO.File]::WriteAllText((Join-Path $Out $name), $svg, (New-Object Text.UTF8Encoding $false))
}

$title = 'Studio Chawla — Architecture | Interiors'
$full  = (Get-Mark $C.travertine $C.umber $C.espresso) + (Get-Type $C.ink $C.espresso)

# 1. Full stacked logo, transparent background (primary web logo)
Write-Svg 'studio-chawla-logo.svg' '100 105 800 770' "  <g>`n$full  </g>`n" $title

# 2. Full logo on linen square (matches the original artwork)
Write-Svg 'studio-chawla-logo-linen.svg' '0 0 1000 1000' "  <rect width=`"1000`" height=`"1000`" fill=`"$($C.linen)`"/>`n  <g>`n$full  </g>`n" $title

# 3. Reverse logo for dark backgrounds (transparent; light ink)
$rev = (Get-Mark $C.travertine $C.umber $C.travertine) + (Get-Type $C.linen $C.travertine)
Write-Svg 'studio-chawla-logo-reverse.svg' '100 105 800 770' "  <g>`n$rev  </g>`n" "$title (reverse)"

# 4. Mark only
Write-Svg 'studio-chawla-mark.svg' '321.8 125.8 351.6 593' "  <g>`n$(Get-Mark $C.travertine $C.umber $C.espresso)  </g>`n" 'Studio Chawla mark'

# 5. Horizontal lockup (mark left, type right) for site headers
$ms = 150 / 573
$tx = 10 + 331.6 * $ms + 40
$hz = @"
  <g transform="translate(10 10) scale($(F $ms)) translate(-331.8 -135.8)">
$(Get-Mark $C.travertine $C.umber $C.espresso)  </g>
  <g transform="translate($(F ($tx - 130)) $(F (85 - 794.3)))">
$(Get-Type $C.ink $C.espresso)  </g>

"@
Write-Svg 'studio-chawla-logo-horizontal.svg' "0 0 $(F ($tx + 740.6 + 10)) 170" $hz "$title (horizontal)"

Write-Output "done"
