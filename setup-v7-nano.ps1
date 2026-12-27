[CmdletBinding()]
param(
    [string]$ExistingStudio = 'E:\master-animated-shorts',
    [int]$Port = 7865,
    [switch]$SetupOnly
)
$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$helper = Join-Path $root 'voice\setup_v7.py'
Set-Location -LiteralPath $root
function Invoke-Checked {
    param([string]$Program, [string[]]$Arguments)
    & $Program @Arguments
    if ($LASTEXITCODE -ne 0) { throw "Failed: $Program (exit $LASTEXITCODE). Read the error above and retry." }
}
function Need-Command {
    param([string]$Name)
    if (-not (Get-Command $Name -ErrorAction SilentlyContinue)) {
        throw "$Name is missing. Install it through your usual Windows setup before continuing."
    }
}
try {
    if ($Port -lt 1024 -or $Port -gt 65535) { throw 'Choose a local port between 1024 and 65535.' }
    if (-not (Test-Path -LiteralPath (Join-Path $root 'voice\nano_tts.py'))) { throw 'Run this from the latest V7 checkout.' }
    $old = (Resolve-Path -LiteralPath $ExistingStudio -ErrorAction Stop).Path
    if ([StringComparer]::OrdinalIgnoreCase.Equals($old, (Resolve-Path -LiteralPath $root).Path)) {
        throw 'Run this in the separate V7 checkout, not in your existing Studio folder.'
    }
    $studioPython = Join-Path $old '.venv\Scripts\python.exe'
    if (-not (Test-Path -LiteralPath $studioPython -PathType Leaf)) { throw "Existing Studio Python not found in $old. Pass -ExistingStudio with the working folder." }
    foreach ($name in @('git.exe','py.exe','node.exe','npm.cmd','ffmpeg.exe')) { Need-Command $name }
    Write-Host '1/5 Checking your existing Studio without changing it...'
    Invoke-Checked $studioPython @($helper,'standard')
    $models = Join-Path $root 'models'
    New-Item -ItemType Directory -Path $models -Force | Out-Null
    foreach ($file in @('kokoro-v1.0.onnx','voices-v1.0.bin')) {
        $source = Join-Path (Join-Path $old 'models') $file
        $target = Join-Path $models $file
        if (-not (Test-Path -LiteralPath $source -PathType Leaf)) { throw "Missing original $file. Check your existing Studio models folder." }
        if ((Test-Path -LiteralPath $target -PathType Leaf) -and
            ((Get-FileHash -LiteralPath $target -Algorithm SHA256).Hash -eq (Get-FileHash -LiteralPath $source -Algorithm SHA256).Hash)) {
            continue
        }
        if (Test-Path -LiteralPath $target) { throw "A different $file is already present in the review folder. Move it somewhere safe before continuing." }
        Copy-Item -LiteralPath $source -Destination $target
    }

    Write-Host '2/5 Preparing 3D renderer in the review folder...'
    $nodeRoot = Join-Path $root 'references\source'
    $nodeStamp = Join-Path $nodeRoot 'node_modules\.v7-lock-sha'
    $lockHash = (Get-FileHash -LiteralPath (Join-Path $nodeRoot 'package-lock.json') -Algorithm SHA256).Hash
    $needNode = -not (Test-Path -LiteralPath $nodeStamp -PathType Leaf)
    if (-not $needNode) { $needNode = ((Get-Content -LiteralPath $nodeStamp -Raw).Trim() -ne $lockHash) }
    if (-not (Test-Path -LiteralPath (Join-Path $nodeRoot 'node_modules\esbuild\package.json'))) { $needNode = $true }
    if ($needNode) {
        Invoke-Checked 'npm.cmd' @('ci','--prefix','references/source','--no-audit','--no-fund')
        $lockHash | Set-Content -LiteralPath $nodeStamp -Encoding ASCII
    }

    Write-Host '3/5 Preparing the optional Nano environment. First run downloads several GB.'
    $nano = Join-Path $root '.venv-nano'
    $nanoPython = Join-Path $nano 'Scripts\python.exe'
    if (-not (Test-Path -LiteralPath $nanoPython -PathType Leaf)) {
        Invoke-Checked 'py.exe' @('-3.12','-m','venv',$nano)
    }
    Invoke-Checked $nanoPython @($helper,'python-version')
    $upstream = Join-Path $nano 'upstream'
    $sourceRevision = 'cc812d31d4a9b05452a1b906b086f5417a4cbd4a'
    $perthRevision = 'ff1c8ac55a976971245cdd53c18d6131ca00d993'
    $stamp = Join-Path $nano 'setup-v7.json'
    $needsInstall = $true
    if (Test-Path -LiteralPath $stamp -PathType Leaf) {
        try {
            $saved = Get-Content -LiteralPath $stamp -Raw | ConvertFrom-Json
            if ($saved.schema -eq 1 -and $saved.chatterbox -eq $sourceRevision -and $saved.perth -eq $perthRevision) {
                & $nanoPython $helper 'nano'
                $needsInstall = ($LASTEXITCODE -ne 0)
            }
        } catch { $needsInstall = $true }
    }
    if ($needsInstall) {
        Invoke-Checked $nanoPython @('-m','pip','install','torch==2.6.0','torchaudio==2.6.0','--index-url','https://download.pytorch.org/whl/cpu')
        if (-not (Test-Path -LiteralPath $upstream)) {
            Invoke-Checked 'git.exe' @('clone','https://github.com/resemble-ai/chatterbox.git',$upstream)
        }
        $expectedOrigin = 'https://github.com/resemble-ai/chatterbox.git'
        $origin = & git.exe -C $upstream remote get-url origin
        if ($LASTEXITCODE -ne 0 -or $origin -ne $expectedOrigin) { throw 'Nano source folder is not the expected repository. It was left untouched.' }
        $head = & git.exe -C $upstream rev-parse HEAD
        if ($LASTEXITCODE -ne 0) { throw 'Nano source checkout could not be verified.' }
        if ($head -ne $sourceRevision) {
            Invoke-Checked 'git.exe' @('-C',$upstream,'fetch','origin',$sourceRevision)
            Invoke-Checked 'git.exe' @('-C',$upstream,'checkout','--detach',$sourceRevision)
        }
        $projectFile = Join-Path $upstream 'pyproject.toml'
        # Only pin the moving upstream dependency to the revision already researched.
        Invoke-Checked $nanoPython @($helper,'pin-perth',$projectFile)
        Invoke-Checked $nanoPython @('-m','pip','install',$upstream)
        Invoke-Checked $nanoPython @($helper,'nano')
        @{schema=1; chatterbox=$sourceRevision; perth=$perthRevision} | ConvertTo-Json -Compress | Set-Content -LiteralPath $stamp -Encoding UTF8
    }

    Write-Host '4/5 Downloading the pinned Nano model once, and checking word alignment models...'
    $nanoModel = Join-Path $models 'chatterbox-nano'
    $modelRevision = '71ccd1d0081b430592cea481f4307e764e07bc64'
    $modelStamp = Join-Path $nanoModel '.v7-model-revision'
    $needModel = -not (Test-Path -LiteralPath $modelStamp -PathType Leaf)
    if (-not $needModel) { $needModel = ((Get-Content -LiteralPath $modelStamp -Raw).Trim() -ne $modelRevision) }
    foreach ($file in @('ve.safetensors','t3_nano_v1.safetensors','s3gen_meanflow.safetensors','conds.pt','tokenizer_config.json','vocab.json','merges.txt')) {
        $target = Join-Path $nanoModel $file
        if (-not (Test-Path -LiteralPath $target -PathType Leaf)) { $needModel = $true }
        elseif ((Get-Item -LiteralPath $target).Length -le 0) { $needModel = $true }
    }
    if ($needModel) {
        Invoke-Checked $nanoPython @($helper,'download-nano',$nanoModel)
        $modelRevision | Set-Content -LiteralPath $modelStamp -Encoding ASCII
    }
    # Use the existing user's Whisper cache if present; no hosted transcription call.
    & $studioPython $helper 'whisper-check'
    if ($LASTEXITCODE -ne 0) {
        Invoke-Checked $studioPython @($helper,'whisper-download')
    }
    $env:NANO_PYTHON = $nanoPython
    $env:NANO_MODEL = $nanoModel
    $env:HF_HUB_OFFLINE = '1'
    $env:TRANSFORMERS_OFFLINE = '1'
    Invoke-Checked $studioPython @($helper,'configuration')

    Write-Host '5/5 Setup ready. Keep this window open during rendering.'
    Write-Host "In Studio: Projects > Paste story > Chatterbox Nano > Preview voice > Render MP4."
    if (-not $SetupOnly) {
        Invoke-Checked $studioPython @('studio\studio.py','--port',"$Port",'--open')
    }
} catch {
    Write-Host ""
    Write-Host ("Setup stopped: " + $_.Exception.Message) -ForegroundColor Red
    Write-Host 'Your existing Studio is not reinstalled or overwritten. Correct the error and run this setup again.'
    exit 1
}
