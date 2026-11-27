param(
    [int]$Port = 5175,
    [string]$Directory = $PSScriptRoot
)

$listener = New-Object System.Net.HttpListener
$prefix = "http://localhost:$Port/"
$listener.Prefixes.Add($prefix)

try {
    $listener.Start()
} catch {
    # Fallback to port 8080 if 5000 is occupied
    $Port = 8080
    $prefix = "http://localhost:$Port/"
    $listener = New-Object System.Net.HttpListener
    $listener.Prefixes.Add($prefix)
    $listener.Start()
}

Write-Output "========================================="
Write-Output " Local Dev Server is LIVE and RUNNING!"
Write-Output " URL: $prefix"
Write-Output " Open your browser at: $prefix"
Write-Output "========================================="

$mimeTypes = @{
    ".html" = "text/html; charset=utf-8"
    ".css"  = "text/css; charset=utf-8"
    ".js"   = "application/javascript; charset=utf-8"
    ".json" = "application/json; charset=utf-8"
    ".png"  = "image/png"
    ".jpg"  = "image/jpeg"
    ".jpeg" = "image/jpeg"
    ".gif"  = "image/gif"
    ".svg"  = "image/svg+xml"
    ".ico"  = "image/x-icon"
    ".woff" = "font/woff"
    ".woff2"= "font/woff2"
    ".ttf"  = "font/ttf"
    ".mp4"  = "video/mp4"
    ".webm" = "video/webm"
}

while ($listener.IsListening) {
    try {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response

        $path = $request.Url.LocalPath.TrimStart('/')
        if ([string]::IsNullOrWhiteSpace($path) -or $path -eq "/") {
            $path = "index.html"
        }

        # URL decode
        $path = [System.Uri]::UnescapeDataString($path)
        $filePath = Join-Path $Directory $path

        if (Test-Path $filePath -PathType Leaf) {
            $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
            $contentType = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { "application/octet-stream" }
            
            $response.ContentType = $contentType
            $response.Headers.Add("Access-Control-Allow-Origin", "*")
            $response.Headers.Add("Accept-Ranges", "bytes")
            $response.Headers.Add("Cache-Control", "no-cache, no-store, must-revalidate")
            
            $bytes = [System.IO.File]::ReadAllBytes($filePath)
            $totalLen = $bytes.Length
            $rangeHeader = $request.Headers["Range"]

            if ($rangeHeader -and $rangeHeader -match "bytes=(\d+)-(\d*)") {
                $start = [int64]$matches[1]
                $end = if ($matches[2]) { [int64]$matches[2] } else { $totalLen - 1 }
                if ($end -ge $totalLen) { $end = $totalLen - 1 }
                if ($start -le $end -and $start -lt $totalLen) {
                    $chunkLen = [int]($end - $start + 1)
                    $response.StatusCode = 206
                    $response.Headers.Add("Content-Range", "bytes $start-$end/$totalLen")
                    $response.ContentLength64 = $chunkLen
                    $response.OutputStream.Write($bytes, [int]$start, $chunkLen)
                } else {
                    $response.StatusCode = 416
                    $response.Headers.Add("Content-Range", "bytes */$totalLen")
                }
            } else {
                $response.ContentLength64 = $totalLen
                $response.OutputStream.Write($bytes, 0, $totalLen)
                $response.StatusCode = 200
            }
        } else {
            $response.StatusCode = 404
            $errBytes = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
            $response.ContentLength64 = $errBytes.Length
            $response.OutputStream.Write($errBytes, 0, $errBytes.Length)
        }
        $response.Close()
    } catch {
        # continue loop
    }
}
