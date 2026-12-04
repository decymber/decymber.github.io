# Migration record — 4 December 2026

User authorized migration of the existing company website from changxing.com.au to decymber.com. Source baseline: Changxingau/changxing main ea9874c69fd5ec4ebe998c2e85867dafe0c09666. Destination baseline: decymber/decymber.github.io main 547ac995d0400e5d66461346101e6b03eb9a34ba.

The existing structure and illustrations were retained. Brand, metadata, canonical URL, favicon and copyright were updated. Existing placeholder contact and footer links were replaced with a real email contact. FAQ claims about universal compliance, guaranteed outcomes and 24/7 support were replaced with scoped engagement descriptions. Labs is described as a research and enquiry entry point; public access is not claimed while the separate Site remains restricted.

Root DNS: four existing GitHub Pages A records and www CNAME stay unchanged. Google MX and other mail records must be preserved. lab.decymber.com uses a separate CNAME/TXT validation flow and is pending DNS configuration. No DNS changes have been made by this migration commit.

The source company domain currently resolves through Vercel, not GitHub Pages. A separate old-domain redirect will be prepared only after the new main website is verified live. Do not claim a server-side redirect until an actual HTTP response confirms it.

Build verification and browser observations are recorded separately as execution takes place. The email button opens a mail client; this main static site does not run the separate Labs delivery relay. No new email test or recipient delivery is claimed for the main mailto link.
