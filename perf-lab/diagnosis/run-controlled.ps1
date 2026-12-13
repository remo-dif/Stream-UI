param(
  [Parameter(Mandatory)]
  [ValidateSet('ablation', 'final', 'closed-fence')]
  [string] $Experiment,
  [string] $FenceReference,
  [string] $FenceCandidate
)

$ErrorActionPreference = 'Stop'
. (Join-Path $PSScriptRoot 'machine-conditions.ps1')

$initialBranch = git branch --show-current
if (-not $initialBranch -or (git status --porcelain)) { throw 'Start on a clean named branch' }
$variant = if ($Experiment -eq 'ablation') { 'ablation-no-throttle' } else { 'c155223' }
$reference = if ($Experiment -eq 'ablation') { 'c155223' } else { '478c2c4' }
$prefix = if ($Experiment -eq 'ablation') { 'throttle-ablation' } else { 'final-controlled' }
$measureArgs = @()
if ($Experiment -eq 'closed-fence') {
  if (-not $FenceReference -or -not $FenceCandidate) { throw 'Supply both fence comparison commits' }
  $reference = $FenceReference
  $variant = $FenceCandidate
  $prefix = 'closed-fence'
  $measureArgs = @('--scenario', 'stream-code')
}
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
    npm.cmd run measure -- --label $label @measureArgs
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
