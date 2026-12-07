param(
  [Parameter(Mandatory)]
  [ValidateSet('ablation', 'final')]
  [string] $Experiment
)

$ErrorActionPreference = 'Stop'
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
    topCpu = @($processes | Sort-Object sampledCpuSeconds -Descending | Select-Object -First 10)
    processes = $processes
    exclusiveMachineUseEnsured = $false
  }
}

$initialBranch = git branch --show-current
if (-not $initialBranch -or (git status --porcelain)) { throw 'Start on a clean named branch' }
$variant = if ($Experiment -eq 'ablation') { 'ablation-no-throttle' } else { 'c155223' }
$reference = if ($Experiment -eq 'ablation') { 'c155223' } else { '478c2c4' }
$prefix = if ($Experiment -eq 'ablation') { 'throttle-ablation' } else { 'final-controlled' }
foreach ($commit in @($reference, $variant)) {
  git rev-parse --verify ($commit + '^{commit}') | Out-Null
  if ($LASTEXITCODE -ne 0) { throw "Missing commit: $commit" }
}

try {
  foreach ($run in @(
    @{ commit = $reference; suffix = 'A1' },
    @{ commit = $variant; suffix = 'B1' },
    @{ commit = $reference; suffix = 'A2' },
    @{ commit = $variant; suffix = 'B2' }
  )) {
    $label = "$prefix-$($run.suffix.ToLowerInvariant())"
    git switch --detach $run.commit
    if ($LASTEXITCODE -ne 0 -or (git status --porcelain)) { throw "Unclean checkout for $label" }
    $sha = git rev-parse --short=7 HEAD
    $before = Get-Conditions
    if (-not $before.acOnline -or -not $before.acSleepDisabled -or -not $before.screenSaverDisabled -or
        $before.browsers.Count -or $before.labListeners.Count) {
      throw "Machine preflight failed for $label"
    }
    $env:PERF_LAB_AC_CONFIRMED = '1'
    $env:PERF_LAB_IDLE_CONFIRMED = '0'
    npm.cmd run measure -- --label $label
    $runExitCode = $LASTEXITCODE
    $folder = Get-ChildItem measurements -Directory |
      Where-Object { $_.Name -match ('^\d+-' + [regex]::Escape("$label-$sha") + '$') } |
      Sort-Object LastWriteTime -Descending | Select-Object -First 1
    if ($folder) {
      $record = [ordered]@{
        label = $label
        exitCode = $runExitCode
        before = $before
        after = (Get-Conditions)
      } | ConvertTo-Json -Depth 6
      [IO.File]::WriteAllText((Join-Path $folder.FullName 'machine-conditions.json'),
        ($record.Replace("`r`n", "`n") + "`n"))
    }
    if ($runExitCode -ne 0) { throw "Benchmark failed for $label (exit $runExitCode)" }
  }
} finally {
  git switch $initialBranch
}
