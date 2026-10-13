# ==============================================================================
# MOIZYSHOP - Native Windows REST API Server (Zero-Install Backend)
# Powered by .NET HttpListener & PowerShell
# Runs immediately on Windows without requiring Node.js, Python, or external tools!
# ==============================================================================

$Port = 5000
$Prefix = "http://localhost:$Port/"
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Definition
$RootDir = Split-Path -Parent $ScriptDir
$DataDir = Join-Path $ScriptDir "data"

# Ensure Data Directory exists
if (-not (Test-Path $DataDir)) {
    New-Item -ItemType Directory -Force -Path $DataDir | Out-Null
}

# Helper to read JSON file
function Get-JsonData($fileName) {
    $filePath = Join-Path $DataDir $fileName
    if (Test-Path $filePath) {
        $content = Get-Content $filePath -Raw -Encoding UTF8
        if (-not [string]::IsNullOrWhiteSpace($content)) {
            $parsed = $content | ConvertFrom-Json
            return @($parsed)
        }
    }
    return @()
}

# Helper to write JSON file
function Set-JsonData($fileName, $data) {
    $filePath = Join-Path $DataDir $fileName
    $json = $data | ConvertTo-Json -Depth 10
    Set-Content -Path $filePath -Value $json -Encoding UTF8
}

# Helper to send JSON Response
function Send-JsonResponse($response, $statusCode, $data) {
    $response.StatusCode = $statusCode
    $response.ContentType = "application/json; charset=utf-8"
    $response.Headers.Add("Access-Control-Allow-Origin", "*")
    $response.Headers.Add("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
    $response.Headers.Add("Access-Control-Allow-Headers", "Content-Type, Authorization")
    
    $json = $data | ConvertTo-Json -Depth 10
    $buffer = [System.Text.Encoding]::UTF8.GetBytes($json)
    $response.ContentLength64 = $buffer.Length
    $response.OutputStream.Write($buffer, 0, $buffer.Length)
    $response.OutputStream.Close()
}

# Helper to send File Response (Static Assets)
function Send-FileResponse($response, $filePath) {
    if (-not (Test-Path $filePath)) {
        Send-JsonResponse $response 404 @{ error = "File Not Found" }
        return
    }

    $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
    $mime = switch ($ext) {
        ".html" { "text/html; charset=utf-8" }
        ".css"  { "text/css; charset=utf-8" }
        ".js"   { "application/javascript; charset=utf-8" }
        ".json" { "application/json; charset=utf-8" }
        ".png"  { "image/png" }
        ".jpg"  { "image/jpeg" }
        ".svg"  { "image/svg+xml" }
        Default { "application/octet-stream" }
    }

    $bytes = [System.IO.File]::ReadAllBytes($filePath)
    $response.StatusCode = 200
    $response.ContentType = $mime
    $response.Headers.Add("Access-Control-Allow-Origin", "*")
    $response.ContentLength64 = $bytes.Length
    $response.OutputStream.Write($bytes, 0, $bytes.Length)
    $response.OutputStream.Close()
}

# Read Request Body
function Get-RequestBody($request) {
    if ($request.HasEntityBody) {
        $reader = New-Object System.IO.StreamReader($request.InputStream, $request.ContentEncoding)
        $body = $reader.ReadToEnd()
        $reader.Close()
        if ($body) {
            try { return $body | ConvertFrom-Json } catch { return $body }
        }
    }
    return $null
}

# Start Listener
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add($Prefix)

try {
    $listener.Start()
} catch {
    Write-Host "[ERROR] Gagal menjalankan server pada $Prefix" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Yellow
    exit 1
}

Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host " 🚀 MOIZYSHOP Backend REST API Server Berhasil Dijalankan!" -ForegroundColor Green
Write-Host " 🌐 URL Server  : $Prefix" -ForegroundColor White
Write-Host " 📋 Frontend Web: $Prefix" -ForegroundColor White
Write-Host " 🛠️ Admin Panel : ${Prefix}admin.html" -ForegroundColor White
Write-Host " 📡 API Health  : ${Prefix}api/health" -ForegroundColor Yellow
Write-Host " Tekan Ctrl+C di terminal ini untuk mematikan server." -ForegroundColor Gray
Write-Host "==========================================================" -ForegroundColor Cyan

# Main Request Loop
while ($listener.IsListening) {
    try {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response
        $rawUrl = $request.RawUrl
        $path = $request.Url.AbsolutePath
        $method = $request.HttpMethod

        # Handle CORS Preflight
        if ($method -eq "OPTIONS") {
            $response.StatusCode = 204
            $response.Headers.Add("Access-Control-Allow-Origin", "*")
            $response.Headers.Add("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
            $response.Headers.Add("Access-Control-Allow-Headers", "Content-Type, Authorization")
            $response.OutputStream.Close()
            continue
        }

        # Route: Health Check
        if ($path -eq "/api/health") {
            Send-JsonResponse $response 200 @{
                status = "online"
                service = "MOIZYSHOP Backend Engine"
                version = "1.0.0"
                time = (Get-Date).ToString("o")
            }
            continue
        }

        # Route: GET /api/games
        if ($method -eq "GET" -and $path -eq "/api/games") {
            $games = Get-JsonData "games.json"
            Send-JsonResponse $response 200 @{ success = $true; data = $games }
            continue
        }

        # Route: GET /api/payments
        if ($method -eq "GET" -and $path -eq "/api/payments") {
            $payments = Get-JsonData "payments.json"
            Send-JsonResponse $response 200 @{ success = $true; data = $payments }
            continue
        }

        # Route: POST /api/check-account
        if ($method -eq "POST" -and $path -eq "/api/check-account") {
            $body = Get-RequestBody $request
            $mockNames = @("MOIZY_PRO_99", "ShadowHunter", "SkyWalker_ID", "NightsWatch", "Valkyrie_King", "GamerLegend_ID")
            $randName = $mockNames | Get-Random
            Send-JsonResponse $response 200 @{
                success = $true
                verified = $true
                nickname = $randName
                userId = $body.userId
                zoneId = $body.zoneId
            }
            continue
        }

        # Route: POST /api/promo/validate
        if ($method -eq "POST" -and $path -eq "/api/promo/validate") {
            $body = Get-RequestBody $request
            $code = $body.code.ToUpper().Trim()
            $subtotal = [int]$body.subtotal

            $promos = Get-JsonData "promos.json"
            $found = $promos | Where-Object { $_.code -eq $code -and $_.isActive -eq $true }

            if (-not $found) {
                Send-JsonResponse $response 400 @{ success = $false; message = "Kode promo tidak ditemukan atau sudah tidak aktif." }
                continue
            }

            if ($found.minSpend -and $subtotal -lt $found.minSpend) {
                Send-JsonResponse $response 400 @{ success = $false; message = "Minimal belanja Rp $($found.minSpend) untuk menggunakan kupon ini." }
                continue
            }

            $discount = 0
            if ($found.discountNominal) {
                $discount = $found.discountNominal
            } elseif ($found.discountPercent) {
                $discount = [math]::Round(($subtotal * $found.discountPercent) / 100)
                if ($found.maxDiscount -and $discount -gt $found.maxDiscount) {
                    $discount = $found.maxDiscount
                }
            }

            Send-JsonResponse $response 200 @{
                success = $true
                promo = $found
                discount = $discount
                message = "Kupon $($found.code) berhasil digunakan!"
            }
            continue
        }

        # Route: POST /api/orders/create
        if ($method -eq "POST" -and $path -eq "/api/orders/create") {
            $body = Get-RequestBody $request
            $invNum = "MOIZY-" + (Get-Random -Minimum 100000 -Maximum 999999)
            $now = (Get-Date).ToUniversalTime().ToString("o")

            $newOrder = @{
                invoiceId = $invNum
                createdAt = $now
                updatedAt = $now
                status = "MENUNGGU_PEMBAYARAN"
                gameId = $body.gameId
                gameName = $body.gameName
                gamePublisher = $body.gamePublisher
                accountData = $body.accountData
                item = $body.item
                payment = $body.payment
                promo = $body.promo
                subtotal = $body.subtotal
                fee = $body.fee
                discount = $body.discount
                total = $body.total
                whatsapp = $body.whatsapp
            }

            $existing = @(Get-JsonData "orders.json")
            $list = New-Object System.Collections.ArrayList
            [void]$list.Add($newOrder)
            foreach ($item in $existing) {
                if ($null -ne $item) { [void]$list.Add($item) }
            }
            Set-JsonData "orders.json" $list

            Send-JsonResponse $response 201 @{
                success = $true
                message = "Pesanan berhasil dibuat"
                order = $newOrder
            }
            continue
        }

        # Route: GET /api/orders/:invoiceId
        if ($method -eq "GET" -and $path.StartsWith("/api/orders/")) {
            $invoiceId = $path.Replace("/api/orders/", "").Trim().ToUpper()
            $orders = Get-JsonData "orders.json"
            $found = $orders | Where-Object { 
                $_.invoiceId.ToUpper() -eq $invoiceId -or 
                $_.whatsapp -eq $invoiceId -or 
                $_.accountData.userId -eq $invoiceId 
            } | Select-Object -First 1

            if ($found) {
                Send-JsonResponse $response 200 @{ success = $true; order = $found }
            } else {
                Send-JsonResponse $response 404 @{ success = $false; message = "Pesanan tidak ditemukan" }
            }
            continue
        }

        # Route: POST /api/orders/simulate-pay
        if ($method -eq "POST" -and $path -eq "/api/orders/simulate-pay") {
            $body = Get-RequestBody $request
            $invoiceId = $body.invoiceId
            $orders = @(Get-JsonData "orders.json")

            $foundOrder = $null
            for ($i = 0; $i -lt $orders.Count; $i++) {
                if ($orders[$i].invoiceId -eq $invoiceId) {
                    $orders[$i].status = "SUKSES"
                    $orders[$i].updatedAt = (Get-Date).ToUniversalTime().ToString("o")
                    $foundOrder = $orders[$i]
                    break
                }
            }

            if ($foundOrder) {
                Set-JsonData "orders.json" $orders
                Send-JsonResponse $response 200 @{ success = $true; message = "Pembayaran sukses terverifikasi"; order = $foundOrder }
            } else {
                Send-JsonResponse $response 404 @{ success = $false; message = "Pesanan tidak ditemukan" }
            }
            continue
        }

        # Route: GET /api/admin/orders
        if ($method -eq "GET" -and $path -eq "/api/admin/orders") {
            $orders = Get-JsonData "orders.json"
            Send-JsonResponse $response 200 @{ success = $true; data = $orders }
            continue
        }

        # Route: POST /api/admin/orders/update-status
        if ($method -eq "POST" -and $path -eq "/api/admin/orders/update-status") {
            $body = Get-RequestBody $request
            $invoiceId = $body.invoiceId
            $newStatus = $body.status

            $orders = @(Get-JsonData "orders.json")
            $found = $null
            for ($i = 0; $i -lt $orders.Count; $i++) {
                if ($orders[$i].invoiceId -eq $invoiceId) {
                    $orders[$i].status = $newStatus
                    $orders[$i].updatedAt = (Get-Date).ToUniversalTime().ToString("o")
                    $found = $orders[$i]
                    break
                }
            }

            if ($found) {
                Set-JsonData "orders.json" $orders
                Send-JsonResponse $response 200 @{ success = $true; message = "Status berhasil diupdate"; order = $found }
            } else {
                Send-JsonResponse $response 404 @{ success = $false; message = "Order not found" }
            }
            continue
        }

        # Route: GET /api/admin/stats
        if ($method -eq "GET" -and $path -eq "/api/admin/stats") {
            $orders = Get-JsonData "orders.json"
            $totalSales = 0
            $successCount = 0
            $pendingCount = 0
            $count = 0

            foreach ($o in $orders) {
                if ($null -ne $o) {
                    $count++
                    if ($o.status -eq "SUKSES") {
                        $amt = 0
                        [int64]::TryParse($o.total.ToString(), [ref]$amt) | Out-Null
                        $totalSales += $amt
                        $successCount++
                    } else {
                        $pendingCount++
                    }
                }
            }

            Send-JsonResponse $response 200 @{
                success = $true
                stats = @{
                    totalRevenue = $totalSales
                    totalOrders = $count
                    successOrders = $successCount
                    pendingOrders = $pendingCount
                }
            }
            continue
        }

        # Static File Serving (Fallback to project frontend files)
        $relPath = $path.TrimStart("/")
        if (-not $relPath) { $relPath = "index.html" }
        $targetFile = Join-Path $RootDir $relPath

        if (Test-Path $targetFile -PathType Leaf) {
            Send-FileResponse $response $targetFile
        } else {
            Send-JsonResponse $response 404 @{ error = "Route or file not found" }
        }

    } catch {
        Write-Host "[ERROR] Request processing failed: $_" -ForegroundColor Red
        try {
            Send-JsonResponse $context.Response 500 @{ error = "Internal Server Error"; detail = $_.Exception.Message }
        } catch {}
    }
}
