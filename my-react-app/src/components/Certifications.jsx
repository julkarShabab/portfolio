import { ExternalLink } from "lucide-react";

const certifications = [
  {
    title: "CCNA: Introduction to Networks",
    badgeImage: "/badges/ccna-introduction-to-networks.png",
    badgeUrl: "https://www.credly.com/badges/7fd081f9-384c-47f7-a773-7f60550d2de0",
  },
  {
    title: "Networking Basics",
    badgeImage: "/badges/networking-basics.png",
    badgeUrl: "https://www.credly.com/badges/b4a8d2e6-59b4-4533-81a4-3919908cebf6",
  },
  {
    title: "Introduction to Cybersecurity",
    badgeImage: "/badges/introduction-to-cybersecurity.png",
    badgeUrl: "https://www.credly.com/badges/6b0097e0-e325-4f44-b7f5-0b42b551764a",
  },
  {
    title: "Networking Devices and Initial Configuration",
    badgeImage: "/badges/networking-devices-and-initial-configuration.png",
    badgeUrl: "https://www.credly.com/badges/4500c468-3692-43a0-b175-84767b65b85b",
  },
];

export function Certifications() {
  return (
    <section id="certifications" className="certifications-section" tabIndex={-1}>
      <div className="portfolio-container">
        <h2>Certifications</h2>
        <ul className="certifications-grid">
          {certifications.map(({ title, badgeImage, badgeUrl }) => (
            <li className="certification-card" key={badgeUrl}>
              <img
                className="certification-badge"
                src={badgeImage}
                alt=""
                width="68"
                height="68"
                loading="lazy"
                decoding="async"
              />
              <div>
                <h3>{title}</h3>
                <p className="certification-issuer">Cisco Networking Academy</p>
                <a
                  href={badgeUrl}
                  target="_blank"
                  rel="noopener"
                  aria-label={`Verify badge for ${title} on Credly`}
                >
                  Verify badge <ExternalLink size={14} aria-hidden="true" />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
