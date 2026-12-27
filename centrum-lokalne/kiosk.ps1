# Odczyt kiosku: zrzut okna gry, lokalne rozpoznanie tekstu (Windows OCR), skasowanie zrzutu. Nic nie jest wysylane.
# Tylko gotowe skladniki Windows: skrypt niczego nie kompiluje i nie tworzy plikow DLL.
# Zrzut powstaje wylacznie wtedy, gdy gra jest aktywnym oknem, wiec nie obejmuje innych programow.
# Kazda linia na wejsciu to jeden odczyt: pusta = okno gry, sciezka = gotowy obraz (testy, plik zostaje).
# Kazdy odczyt to jedna linia JSON: {w,h,linie:[{t,x,y,w,h}]} albo {blad}.
param([string]$Folder,[int]$Skala=2)
$ErrorActionPreference='Stop';[Console]::OutputEncoding=[Text.UTF8Encoding]::new($false)
try{(Get-Process -Id $PID).PriorityClass='BelowNormal'}catch{}
try{
  Add-Type -AssemblyName System.Drawing,System.Runtime.WindowsRuntime,UIAutomationClient,UIAutomationTypes
  foreach($t in 'Windows.Media.Ocr.OcrEngine','Windows.Graphics.Imaging.BitmapDecoder','Windows.Storage.StorageFile','Windows.Globalization.Language'){[void][type]"$t,Windows.Foundation.UniversalApiContract,ContentType=WindowsRuntime"}
}catch{'{"blad":"start"}';exit 1}
$m=[WindowsRuntimeSystemExtensions].GetMethods()|Where-Object{$_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1'}|Select-Object -First 1
function Czekaj($o,$t){$z=$m.MakeGenericMethod($t).Invoke($null,@($o));if(-not $z.Wait(15000)){throw 'czas'};$z.Result}
$ocr=$null;try{$ocr=[Windows.Media.Ocr.OcrEngine]::TryCreateFromLanguage([Windows.Globalization.Language]::new('en-US'))}catch{}
if(-not $ocr){$ocr=[Windows.Media.Ocr.OcrEngine]::TryCreateFromUserProfileLanguages()}
if(-not $ocr){'{"blad":"brak-ocr"}';exit 1}
function Aktywna($p){try{[Windows.Automation.AutomationElement]::FocusedElement.Current.ProcessId -eq $p.Id}catch{$false}}

function Odczyt($obraz){
  $plik=$null;$s=$null;$b=$null;$n=$null
  try{
    if($obraz){$b=[Drawing.Bitmap]::new($obraz)}else{
      $p=Get-Process StarCitizen -ErrorAction SilentlyContinue|Where-Object{$_.MainWindowHandle -ne 0}|Select-Object -First 1
      if(-not $p){return '{"blad":"brak-gry"}'}
      if(-not (Aktywna $p)){return '{"blad":"tlo"}'}
      $r=[Windows.Automation.AutomationElement]::FromHandle($p.MainWindowHandle).Current.BoundingRectangle
      if($r.IsEmpty -or $r.Width -lt 640 -or $r.Height -lt 360){return '{"blad":"okno"}'}
      $b=[Drawing.Bitmap]::new([int]$r.Width,[int]$r.Height);$g=[Drawing.Graphics]::FromImage($b)
      try{$g.CopyFromScreen([int]$r.X,[int]$r.Y,0,0,$b.Size)}finally{$g.Dispose()}
      if(-not (Aktywna $p)){return '{"blad":"tlo"}'}
    }
    # male okno powiekszamy, na duzym (1440p i wiecej) tekst jest dosc duzy
    $sk=if($b.Height -gt 1300){1}else{$Skala}
    $n=[Drawing.Bitmap]::new($b.Width*$sk,$b.Height*$sk);$g=[Drawing.Graphics]::FromImage($n);$g.InterpolationMode='HighQualityBicubic';$g.DrawImage($b,0,0,$n.Width,$n.Height);$g.Dispose()
    [void](New-Item -ItemType Directory -Force $Folder);$plik=Join-Path (Resolve-Path -LiteralPath $Folder).ProviderPath ('kiosk-'+[guid]::NewGuid().ToString('N')+'.png')
    $n.Save($plik,[Drawing.Imaging.ImageFormat]::Png)
    $f=Czekaj ([Windows.Storage.StorageFile]::GetFileFromPathAsync($plik)) ([Windows.Storage.StorageFile])
    $s=Czekaj ($f.OpenAsync([Windows.Storage.FileAccessMode]::Read)) ([Windows.Storage.Streams.IRandomAccessStream])
    $d=Czekaj ([Windows.Graphics.Imaging.BitmapDecoder]::CreateAsync($s)) ([Windows.Graphics.Imaging.BitmapDecoder])
    $sb=Czekaj ($d.GetSoftwareBitmapAsync()) ([Windows.Graphics.Imaging.SoftwareBitmap])
    $r=Czekaj ($ocr.RecognizeAsync($sb)) ([Windows.Media.Ocr.OcrResult]);$sb.Dispose()
    $l=@(foreach($x in $r.Lines){$x0=1e9;$y0=1e9;$x1=0;$y1=0;foreach($w in $x.Words){$q=$w.BoundingRect;$x0=[Math]::Min($x0,$q.X);$y0=[Math]::Min($y0,$q.Y);$x1=[Math]::Max($x1,$q.X+$q.Width);$y1=[Math]::Max($y1,$q.Y+$q.Height)}
      @{t=$x.Text;x=[int]($x0/$sk);y=[int]($y0/$sk);w=[int](($x1-$x0)/$sk);h=[int](($y1-$y0)/$sk)}})
    return ConvertTo-Json -Compress -Depth 4 @{w=$b.Width;h=$b.Height;linie=$l}
  }catch{return ConvertTo-Json -Compress @{blad='wyjatek';opis="$($_.Exception.Message)"}}
  finally{if($s){$s.Dispose()};if($n){$n.Dispose()};if($b){$b.Dispose()};if($plik){Remove-Item -LiteralPath $plik -Force -ErrorAction SilentlyContinue}}
}
'{"gotowe":true}'
while($null -ne ($we=[Console]::In.ReadLine())){Odczyt $we.Trim()}
