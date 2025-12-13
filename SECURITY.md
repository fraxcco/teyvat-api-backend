# Security Policy for Teyvat API

The Teyvat API takes the security of its service and user data seriously. We appreciate the efforts of the security community and adhere to the principles of responsible disclosure.

## Reporting a Vulnerability

If you believe you have found a security vulnerability in the Teyvat API, its infrastructure, or its data sources, please contact us immediately. **Do not create a public GitHub issue.**

### Responsible Disclosure

We ask that you follow these guidelines for responsible disclosure:

1.  **Contact Us Privately:** Report the details of the vulnerability directly to the API developer via **[byfraxco@gmail.com](mailto:byfraxco@gmail.com)**.
2.  **Provide Details:** Include a detailed description of the vulnerability, including:
    * **Type of vulnerability** (e.g., SQL Injection, XSS, Rate Limit Bypass, etc.).
    * **Steps to reproduce** (Proof of Concept, code snippets, or commands).
    * **Impact** (What is the worst-case scenario if exploited?).
    * **Affected Endpoints/Files** (e.g., `/characters/:id`, `/src/shared/providers/cache/redis.ts`).
3.  **No Public Disclosure:** Do not publicly disclose the vulnerability (on social media, forums, or GitHub) until we have acknowledged, addressed, and released a fix. We commit to a timely response.
4.  **Avoid Destructive Testing:** Do not perform any testing that could potentially degrade service quality, destroy data, or interrupt service availability (e.g., DoS/DDoS attacks).

## Our Commitment

The Teyvat API team commits to the following:

* **Acknowledgement:** We will acknowledge receipt of your vulnerability report within **48 hours**.
* **Timeline:** We will provide an estimated timeline for the fix and coordinate with you regarding the severity and patching process.
* **Credit:** We will publicly credit the security researcher for their responsible discovery, if you agree to be named, upon release of the fix.
* **Timely Fix:** Our goal is to address high-severity issues as quickly as possible, typically within 7 days.

## Out of Scope Vulnerabilities

As a read-only, public data API, certain issues are considered low priority or out of scope for our bug bounty program (if applicable):

* Missing HTTP security headers (e.g., CSP, X-Frame-Options) that are common on simple REST APIs.
* Lack of rate limiting on endpoints that serve entirely static and public data (unless it causes severe operational impact).
* Publicly known data discrepancies that do not affect the integrity of the database (i.e., data errors should be reported via the standard GitHub Issue tracker).
* Vulnerabilities requiring physical access to the server or local machine.

## Dependencies

We aim to keep all third-party dependencies updated to their latest stable versions to mitigate risks associated with known vulnerabilities (CVEs). We use tools like Dependabot or equivalent services to monitor dependencies.

---

**Thank you for helping keep the Teyvat API secure for the entire Genshin Impact community!**