# Projects

## Agentic AI for AD operations (ADPilot)
Description: An Azure AI Foundry workflow that runs Active Directory tasks from natural language, with human approval and audit logs. Account-access restoration is more than 80% faster.
How it works:
- Web chat and Slack reach a Python agent on a Windows service.
- The agent authenticates with Entra ID and calls an Azure AI Foundry model.
- PowerShell tools run against a scoped test OU.
- Unlocks wait for a person to approve them.
- Each run is audited, and the result is checked.
- People can search users, check status, and unlock accounts from plain language.
Technologies:
- Azure AI Foundry
- Python
- PowerShell
- Entra ID
- Active Directory
Status: In use at work, 2024 to present
Links:
- GitHub: https://github.com/ninety7-fareed/agenticai-ad-ops
- No public project website
- Diagram on https://fareed.cloud

## fareed.cloud
Description: Cloud portfolio and serverless AI twin. Azure Static Web Apps serves the site. The site is provisioned with Terraform and released through GitHub Actions. A visitor chat is an HTTPS POST to /chat. Amazon API Gateway sends it to a Python Lambda, which filters prompt injection, reads the portfolio knowledge from Amazon S3, and asks Amazon Bedrock for the reply. Amazon DynamoDB stores rate-limit counters at 10 requests per 60 seconds. The assistant handles 100+ requests a day and is watched in CloudWatch.
Technologies:
- Azure Static Web Apps
- Terraform
- GitHub Actions
- Amazon API Gateway
- AWS Lambda
- Python
- Amazon Bedrock
- Amazon S3
- Amazon DynamoDB
- CloudWatch
Status: Live
Links:
- Website: https://fareed.cloud
- GitHub: https://github.com/ninety7-fareed/cloud-console

## Parked Find My Car
Description: iOS app that saves a parking spot with one tap and navigates back. It works offline, stores data on the device, and can attach photo evidence and parking history with Pro. It does not collect user data.
Technologies:
- Swift
- SwiftUI
- Core Location
- MapKit
Status: On the App Store
Links:
- App Store: https://apps.apple.com/us/app/parked-find-my-car/id6758293180

## Azure Virtual Network Lab
Description: Practice lab for an enterprise Azure network: hub virtual network, two spokes, peering, network security groups, Bastion, and a site-to-site VPN to an on-premises simulator.
Technologies:
- Azure Virtual Network
- Network Security Groups
- Azure Bastion
- VPN Gateway
- Log Analytics
- Bicep
- Terraform
Status: Lab
Highlights:
- Hub-and-spoke topology
- NSG flow logs to Log Analytics
- Bicep and Terraform variants
Links:
- No public repository listed

## Hybrid Active Directory Home Lab
Description: Hybrid identity lab for OU design, group policy, and bulk user provisioning with PowerShell.
Technologies:
- Windows Server
- Azure Active Directory
- Entra Connect Sync
- PowerShell
- Hyper-V
Status: Lab
Highlights:
- Hybrid Azure Active Directory
- Custom Group Policy for hardening
- Tiered admin model
Links:
- GitHub: https://github.com/ninety7-fareed/MicrosoftEntraConnectSync/

## Campaign Live
Description: Live event fundraising platform at campaign.live. Attendees scan a QR code and donate with Apple Pay, Google Pay, or card. Donations show on a large screen in real time.
Technologies:
- React
- TypeScript
- Tailwind
- Supabase
Status: Launched
Highlights:
- Live event fundraising
- Real-time display
- QR code donations
- Apple Pay, Google Pay, and Stripe
Links:
- Website: https://joincampaign.live/
- No public repository listed

## Quickpad AI
Description: Local-first scratchpad for engineers, with AI summaries, a command palette, and snippet templates for systems and cloud work.
Technologies:
- React
- Vite
- AI Gateway
- IndexedDB
Status: Prototype
Highlights:
- Command palette
- AI summarize, rewrite, and explain
- Encrypted local storage
Links:
- No public repository or demo listed

## FortiGate SSL VPN architecture
Description: Diagram on the FortiGate card at fareed.cloud. A remote user with FortiClient and a browser signs in to Microsoft Entra ID. Entra ID is the SAML identity provider and enforces sign-in and MFA. The signed SAML response returns through the user's browser to a FortiGate 40F, which is the SSL VPN gateway and SAML service provider. VPN users land on the full-access portal. Firewall policy allows traffic to a Linksys LGS318P PoE switch on a VLAN trunk. The home lab network has VLAN 10 for management, VLAN 20 for Dell OptiPlex hosts and lab VMs, and VLAN 30 for the Linksys access point and Wi-Fi clients.
Technologies:
- Microsoft Entra ID
- SAML
- FortiGate 40F
- FortiClient
Status: Shown on https://fareed.cloud
Links:
- No public repository or project website
