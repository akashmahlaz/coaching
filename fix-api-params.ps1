# Fix Next.js 15 params issues in API routes
$files = @(
    "app\api\admin\teacher-applications\[id]\reject\route.ts",
    "app\api\admin\users\[id]\route.ts", 
    "app\api\courses\[id]\route.ts",
    "app\api\faculty\[id]\route.ts",
    "app\api\reviews\[id]\route.ts",
    "app\api\students\[studentId]\meetings\route.ts",
    "app\api\students\[studentId]\payments\route.ts", 
    "app\api\teachers\[teacherId]\courses\route.ts",
    "app\api\testimonials\[id]\route.ts",
    "app\api\zoom\meetings\[meetingId]\route.ts"
)

foreach ($file in $files) {
    if (Test-Path $file) {
        $content = Get-Content $file -Raw
        
        # Replace param type definitions
        $content = $content -replace '{ params }: { params: { ([^}]+) } }', '{ params }: { params: Promise<{ $1 }> }'
        
        # For each function, find first params usage and add await destructuring
        $functions = @('GET', 'POST', 'PUT', 'PATCH', 'DELETE')
        
        foreach ($func in $functions) {
            if ($content -match "export async function $func") {
                # Extract param names from params.paramName usage
                $paramMatches = [regex]::Matches($content, 'params\.(\w+)')
                $paramNames = $paramMatches | ForEach-Object { $_.Groups[1].Value } | Sort-Object -Unique
                
                if ($paramNames.Count -gt 0) {
                    $destructuring = "const { $($paramNames -join ', ') } = await params;"
                    
                    # Insert after session auth check
                    $content = $content -replace "(export async function $func[^{]*{[^}]*const session = await auth\(\);[^}]*}[^}]*}", "`$1`n`n    $destructuring"
                    
                    # Replace params.paramName with paramName
                    foreach ($paramName in $paramNames) {
                        $content = $content -replace "params\.$paramName", $paramName
                    }
                }
            }
        }
        
        Set-Content $file $content
        Write-Host "Fixed $file"
    } else {
        Write-Host "File not found: $file"
    }
}
