# Creates the "SPGDemo FAQs" list used by the spg-accordion web part (run once, PowerShell 7 + PnP.PowerShell).
param([string]$SiteUrl = "https://{tenantDomain}/sites/SPGuides", [string]$ClientId = "<your-entra-app-client-id>", [switch]$SkipConnect)

if (-not $SkipConnect) { Connect-PnPOnline -Url $SiteUrl -ClientId $ClientId -Interactive }

$list = Get-PnPList -Identity "SPGDemo FAQs" -ErrorAction SilentlyContinue
if (-not $list) {
    New-PnPList -Title "SPGDemo FAQs" -Template GenericList -OnQuickLaunch | Out-Null
    Set-PnPField -List "SPGDemo FAQs" -Identity "Title" -Values @{ Title = "Question" }
    Add-PnPField -List "SPGDemo FAQs" -DisplayName "Answer" -InternalName "Answer" -Type Note -AddToDefaultView | Out-Null
    Add-PnPField -List "SPGDemo FAQs" -DisplayName "Category" -InternalName "Category" -Type Choice -AddToDefaultView `
        -Choices "Accounts", "Devices", "Email", "Software" | Out-Null
    Add-PnPField -List "SPGDemo FAQs" -DisplayName "SortOrder" -InternalName "SortOrder" -Type Number -AddToDefaultView | Out-Null
}

$rows = @(
    @{ Title = "I forgot how to sign in to Microsoft 365. How do I get back in?"; Answer = "Go to https://aka.ms/sspr, verify with your phone or authenticator app, and follow the self-service reset steps. The change reaches Microsoft 365 apps within a few minutes."; Category = "Accounts"; SortOrder = 1 },
    @{ Title = "How do I set up multifactor authentication on a new phone?"; Answer = "Install Microsoft Authenticator, sign in at https://mysignins.microsoft.com/security-info, select Add sign-in method and scan the QR code. Remove the old phone from the same page."; Category = "Accounts"; SortOrder = 2 },
    @{ Title = "My laptop won't connect to the office Wi-Fi. What should I try first?"; Answer = "Forget the SPG-Corp network, restart the laptop and reconnect with your work account. If it still fails, open a ticket with your device name so we can check its certificate."; Category = "Devices"; SortOrder = 3 },
    @{ Title = "How do I request a new monitor or headset?"; Answer = "Submit a Hardware Request in the IT Service Desk app. Standard items ship within 3 business days; anything over `$250 needs your manager's approval first."; Category = "Devices"; SortOrder = 4 },
    @{ Title = "How do I share a mailbox calendar with my team?"; Answer = "In Outlook, open the calendar, select Share, add your team's names and pick Can view all details or Can edit. Shared mailboxes are managed by IT, so request access through a ticket."; Category = "Email"; SortOrder = 5 },
    @{ Title = "What should I do with a suspicious email?"; Answer = "Don't click links or open attachments. Use the Report button in Outlook and choose Phishing. The security team reviews every report within one business day."; Category = "Email"; SortOrder = 6 },
    @{ Title = "How do I install approved software on my work PC?"; Answer = "Open Company Portal from the Start menu, search for the app and select Install. If the app isn't listed, request it through the IT Service Desk so it can be reviewed."; Category = "Software"; SortOrder = 7 },
    @{ Title = "Where do I save files so they're backed up?"; Answer = "Save work files in OneDrive or your team's SharePoint site. Files on the local Desktop and Documents folders are backed up only if OneDrive folder backup is turned on."; Category = "Software"; SortOrder = 8 }
)
if ((Get-PnPListItem -List "SPGDemo FAQs" -PageSize 50).Count -eq 0) {
    foreach ($r in $rows) { Add-PnPListItem -List "SPGDemo FAQs" -Values $r | Out-Null }
}
Get-PnPListItem -List "SPGDemo FAQs" -Fields "Title", "Category", "SortOrder" | ForEach-Object { $_.FieldValues.Title }
