# Code of Conduct for the Teyvat API

This Code of Conduct (CoC) outlines the expected behavior and rules for using the API. By using the API, you agree to abide by these guidelines.

## 1. Purpose and Scope

Our goal is to ensure the API remains a stable, reliable, and respectful resource for the community to build tools and fan projects. This CoC applies to all individuals and projects utilizing the API endpoints.

## 2. Intellectual Property & Fair Use

Due to the nature of the data, this section is non-negotiable and requires strict adherence.

### A. HoYoverse / MiHoyo Copyright

* **Acknowledgement:** All names, characters, artifacts, images, in-game assets, and related text content concerning **Genshin Impact** are the exclusive intellectual property of **HoYoverse / MiHoyo**.
* **No Claim of Ownership:** The API developer and its users make **no claim of ownership** over any Genshin Impact content or assets.
* **Required Attribution:** Every project utilizing the API must include clear and visible attribution to HoYoverse as the creator of Genshin Impact.

### B. Data Usage Restrictions

* **Non-Commercial Use:** The API is primarily intended for fan projects, educational tools, and free, non-profit applications.
* **Direct Resale Prohibited:** You are strictly forbidden from directly reselling data provided by the API or using it as the core basis of a commercial product without explicit prior agreement.
* **No Falsification:** Do not create applications that falsely imply they are official HoYoverse products or use their trademarks in a misleading manner.

## 3. Technical Guidelines & Stability

To protect the API infrastructure and ensure service availability for all users, the following practices are strictly prohibited:

### A. Rate Limiting & Caching

| Principle | Requirement |
| :--- | :--- |
| **Respect Limits** | Users **must respect** any rate limits (maximum requests per minute/hour) imposed by the API. |
| **Caching** | Application data **must be cached** locally whenever possible to reduce server load. Do not request static data repeatedly. |
| **User Agent** | Always include a descriptive `User-Agent` header (e.g., your app name/contact email) for easier debugging and identification. |

### B. Security and Integrity

* **DoS/DDoS:** Intentional attempts to overload, disrupt, or damage the API via excessive requests (DoS/DDoS) or brute-force methods are strictly prohibited and will result in an immediate block.
* **Injection:** Do not attempt to inject malicious code, SQL, or commands through API queries.
* **Unauthorized Access:** Any attempt to bypass security measures or access non-public data/resources is forbidden.

## 4. Ethical & Content Prohibitions

The API must not be used in connection with, or for the development of, any content or application that:

* **Promotes Hate:** Promotes violence, discrimination, or hate speech based on race, ethnicity, religion, gender, or sexual orientation.
* **Illegal Activities:** Promotes or facilitates illegal activities or violates the rights of third parties.
* **Game Cheats:** Is designed to promote or facilitate cheating, hacks, exploits, or unfair gameplay methods within Genshin Impact.

## 5. Enforcement and Accountability

### A. Actions

The API developer reserves the right to take necessary action against users who violate this CoC. Actions may include:

1.  **Written Warning** (for minor or accidental infractions).
2.  **Temporary Suspension** (blocking the IP/key for a specified period).
3.  **Permanent Suspension** (for repeated or severe violations).

### B. Immediate Termination

Severe violations, such as DDoS attempts, security breaches, or egregious copyright infringement, will result in **immediate and permanent termination** of access. Legal action may be pursued where applicable.

### C. Reporting Violations

If you observe any project or user violating this Code of Conduct, please report the details to the API developer immediately so we can investigate and maintain a healthy ecosystem.