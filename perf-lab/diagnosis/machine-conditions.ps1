Add-Type -AssemblyName System.Windows.Forms

function Get-Conditions {
  $before = @{}
  foreach ($process in Get-Process) { $before[$process.Id] = $process.CPU }
  $watch = [Diagnostics.Stopwatch]::StartNew()
  Start-Sleep -Milliseconds 750
  $processes = @(Get-Process | ForEach-Object {
    $seconds = if ($null -ne $_.CPU -and $null -ne $before[$_.Id]) {
      [Math]::Max(0, $_.CPU - $before[$_.Id])
    } else { $null }
    [ordered]@{ name = $_.ProcessName; id = $_.Id; sampledCpuSeconds = $seconds }
  })
  $watch.Stop()
  $sleep = powercfg /query SCHEME_CURRENT SUB_SLEEP STANDBYIDLE
  if ($LASTEXITCODE -ne 0) { throw 'Could not read Windows sleep settings' }
  $hex = [regex]::Matches(($sleep -join ' '), '0x[0-9a-fA-F]+')
  if ($hex.Count -lt 2) { throw 'Could not parse Windows sleep settings' }
  return [ordered]@{
    date = (Get-Date).ToString('o')
    acOnline = [System.Windows.Forms.SystemInformation]::PowerStatus.PowerLineStatus -eq 'Online'
    acSleepDisabled = [Convert]::ToInt64($hex[$hex.Count - 2].Value.Substring(2), 16) -eq 0
    screenSaverDisabled = (Get-ItemPropertyValue 'HKCU:\Control Panel\Desktop' ScreenSaveActive) -eq '0'
    browsers = @($processes | Where-Object { $_.name -match '^(chrome|msedge|firefox|brave|opera|vivaldi)$' })
    labListeners = @(Get-NetTCPConnection -State Listen -LocalPort 3000,3001 -ErrorAction SilentlyContinue |
      Select-Object LocalAddress,LocalPort,OwningProcess)
    sampleMs = $watch.ElapsedMilliseconds
    topCpu = @($processes | Where-Object { $_.name -ne "Idle" } | Sort-Object sampledCpuSeconds -Descending | Select-Object -First 10)
    processes = $processes
    exclusiveMachineUseEnsured = $false
  }
}
