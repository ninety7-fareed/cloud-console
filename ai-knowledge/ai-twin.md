## Project: Fareed AI Twin

The assistant on https://fareed.cloud answers questions about Mohammed-Fareed Ekisola from these knowledge files.

Architecture:
- Azure Static Web Apps serves the portfolio and chat UI
- The browser sends chat as HTTPS POST /chat
- Amazon API Gateway
- AWS Lambda in Python, with a prompt injection filter
- Amazon Bedrock generates the reply
- Amazon S3 stores the portfolio knowledge
- Amazon DynamoDB stores rate-limit counters, 10 requests per 60 seconds
- CloudWatch
- Handles 100+ requests a day

Site and source:
- Website: https://fareed.cloud
- GitHub: https://github.com/ninety7-fareed/cloud-console
- Portfolio stack: Azure, Terraform, GitHub Actions

Knowledge files:
- resume.md
- experience.md
- projects.md
- certifications.md
- current-focus.md

Facts to keep straight:
- Job title is Hybrid Cloud System Analyst at Meriplex. The public title for the Active Directory workflow is "Agentic AI for AD operations." The system name is ADPilot.
- ADPilot source: https://github.com/ninety7-fareed/agenticai-ad-ops. The FortiGate migration has no public repository or project site.
- The FortiGate writeup is an SSL VPN move to Entra ID SAML single sign-on with centralized MFA. The diagram on the site is a home lab network.
- AWS SAA-C03 was issued May 5, 2026 and expires May 5, 2029.
- AZ-104 was earned September 15, 2026 and expires September 16, 2027.
- The B.S. at the University of Houston is expected in 2027.
