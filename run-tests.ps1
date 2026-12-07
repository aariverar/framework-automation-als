[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)]
    [ValidateSet('API', 'WEB', 'MOBILE')]
    [string]$Framework,

    [string]$Tags
)

$ErrorActionPreference = 'Stop'
$frameworkPath = Join-Path $PSScriptRoot $Framework
$pythonPath = Join-Path $frameworkPath '.venv\Scripts\python.exe'

if (-not (Test-Path -LiteralPath $pythonPath)) {
    $pythonCommand = Get-Command python -ErrorAction SilentlyContinue
    if (-not $pythonCommand) {
        throw "No se encontró Python. Crea el entorno virtual de $Framework siguiendo README.md."
    }
    $pythonPath = $pythonCommand.Source
}

$behaveArguments = @('-m', 'behave')
if ($Tags) {
    $behaveArguments += "--tags=$Tags"
}

Push-Location $frameworkPath
try {
    & $pythonPath @behaveArguments
    $runExitCode = $LASTEXITCODE
}
finally {
    Pop-Location
}

exit $runExitCode
