import { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./Links.module.css";
import profilePic from "../../assets/images/cG9naQ==.webp";
import qrCode from "../../assets/images/qr-code.png";
import { FaLinkedinIn, FaFacebookF, FaInstagram, FaGift } from "react-icons/fa";
import { HiOutlineExternalLink, HiOutlineMail } from "react-icons/hi";
import { IoLocationOutline, IoQrCodeOutline, IoCopyOutline } from "react-icons/io5";
import { FiSend, FiShare2 } from "react-icons/fi";
import { SiLeetcode } from "react-icons/si";
import Footer from "../../components/Footer/Footer";
import ThemeToggle from '../../components/ThemeToggle/ThemeToggle';

const SOCIAL_LINKS = [
  { icon: FaLinkedinIn, url: "https://www.linkedin.com/in/rxaliman", label: "LinkedIn" },
  { icon: FaFacebookF, url: "https://www.facebook.com/rovicxavier", label: "Facebook" },
  { icon: FaInstagram, url: "https://www.instagram.com/rxaliman", label: "Instagram" },
  { icon: SiLeetcode, url: "https://leetcode.com/u/rxaliman/", label: "LeetCode" },
];

const LINK_CARDS = [
  {
    title: "Merry Christmas!",
    description: "Click here if you want gift hehe",
    url: "/merry-christmas",
    primary: true,
    icon: FaGift,
  },
  {
    title: "Portfolio",
    description: "Personal website & portfolio",
    url: "/",
  },
  {
    title: "GitHub Profile",
    description: "Contains my project repositories",
    url: "https://github.com/RXAliman",
    newTab: true,
  },
  {
    title: "CSSBattle Profile",
    description: "My player stats in CSSBattle",
    url: "https://cssbattle.dev/player/tethrarximyr",
    newTab: true,
  },
];

const EMAIL = "rovicxavier150@gmail.com";

const PAGE_URL = "https://rxaliman.github.io/links";

const LinksPage = () => {
  const [qrOpen, setQrOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [snackbar, setSnackbar] = useState("");

  const handleShare = async () => {
    const shareData = {
      title: "Rovic Xavier Aliman",
      text: "Check out my links!",
      url: PAGE_URL,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(PAGE_URL);
        setSnackbar("Link copied to clipboard!");
        setTimeout(() => setSnackbar(""), 2000);
      }
    } catch (err) {
      /* User cancelled */
    }
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(PAGE_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      setSnackbar("Link copied to clipboard!");
      setTimeout(() => setSnackbar(""), 3000);
    } catch (err) {
      /* Clipboard failed */
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setSnackbar("Email copied to clipboard!");
      setTimeout(() => setSnackbar(""), 3000);
    } catch (err) {
      /* Clipboard failed */
    }
  };

  return (
    <>
      <title>Links - Rovic Aliman</title>
      <div className={styles.linksPage}>
        <div className={styles.container}>
          {/* Top-Right Actions */}
          <div className={styles.topActions}>
            <ThemeToggle className={styles.topActionBtn} />
            <button
              className={styles.topActionBtn}
              aria-label="QR Code"
              title="QR Code"
              onClick={() => setQrOpen(true)}
            >
              <IoQrCodeOutline />
            </button>
            <button
              className={styles.topActionBtn}
              aria-label="Share"
              title="Share"
              onClick={handleShare}
            >
              <FiShare2 />
            </button>
          </div>
          {/* Profile Section */}
          <section className={styles.profileSection}>
            <div className={styles.profilePicWrapper}>
              <img
                src={profilePic}
                alt="Rovic Xavier Aliman"
                draggable="false"
                className={styles.profilePic}
              />
            </div>
            <h1 className={styles.profileName}>Rovic Xavier Aliman</h1>
            <p className={styles.profileTitle}>Full-Stack Developer</p>
            <p className={styles.profileLocation}>
              <IoLocationOutline className={styles.locationIcon} />
              Philippines
            </p>
          </section>

          {/* Social Icons */}
          <nav className={styles.socialIcons} aria-label="Social media links">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialIcon}
                aria-label={social.label}
                title={social.label}
              >
                <social.icon />
              </a>
            ))}
          </nav>

          {/* Link Cards */}
          <section className={styles.linkCards}>
            {LINK_CARDS.map((card) => {
              const isInternal = card.url.startsWith('/');
              const CardIcon = card.icon || HiOutlineExternalLink;
              const cardClassName = `${styles.linkCard} ${card.primary ? styles.linkCardPrimary : ""}`;

              if (isInternal) {
                return (
                  <Link
                    key={card.title}
                    to={card.url}
                    className={cardClassName}
                  >
                    <div className={styles.linkCardContent}>
                      <span className={styles.linkCardTitle}>{card.title}</span>
                      <span className={styles.linkCardDesc}>{card.description}</span>
                    </div>
                    <CardIcon className={styles.linkCardArrow} />
                  </Link>
                );
              }

              return (
                <a
                  key={card.title}
                  href={card.url}
                  target={card.newTab ? "_blank" : undefined}
                  rel={card.newTab ? "noopener noreferrer" : undefined}
                  className={cardClassName}
                >
                  <div className={styles.linkCardContent}>
                    <span className={styles.linkCardTitle}>{card.title}</span>
                    <span className={styles.linkCardDesc}>{card.description}</span>
                  </div>
                  <CardIcon className={styles.linkCardArrow} />
                </a>
              );
            })}
          </section>

          {/* Get in Touch */}
          <section className={styles.getInTouch}>
            <div className={styles.getInTouchRow}>
              <HiOutlineMail className={styles.getInTouchIcon} />
              <h2 className={styles.getInTouchTitle}>Get in Touch</h2>
            </div>
            <p className={styles.getInTouchDesc}>
              If you want to talk, feel free to reach out to me 😊
            </p>
            <div className={styles.emailRow}>
              <button
                type="button"
                className={styles.emailPill}
                onClick={handleCopyEmail}
                title="Copy Email"
              >
                <span className={styles.emailText}>{EMAIL}</span>
                <IoCopyOutline className={styles.emailCopyIcon} />
              </button>
              <a
                href={`mailto:${EMAIL}`}
                className={styles.sendEmailBtn}
                title="Send Email"
                aria-label="Send Email"
              >
                <FiSend className={styles.sendIcon} />
              </a>
            </div>
          </section>
        </div>

        <Footer />

        {/* QR Code Bottom Drawer */}
        <div
          className={`${styles.drawerBackdrop} ${qrOpen ? styles.drawerBackdropOpen : ""}`}
          onClick={() => setQrOpen(false)}
        />
        <div className={`${styles.drawer} ${qrOpen ? styles.drawerOpen : ""}`}>
          <div className={styles.drawerHandle} />
          <h2 className={styles.drawerTitle}>Share this page</h2>
          <div className={styles.drawerDivider} />

          {/* QR Code Area */}
          <div className={styles.qrWrapper}>
            <img
              src={qrCode}
              alt="QR Code"
              draggable="false"
              className={styles.qrImage}
            />
          </div>

          {/* Page URL */}
          <span className={styles.pageUrlLabel}>PAGE URL</span>
          <div className={styles.pageUrlRow}>
            <span className={styles.pageUrlText}>{PAGE_URL}</span>
            <button
              className={styles.copyBtn}
              onClick={handleCopyUrl}
              aria-label="Copy URL"
              title={copied ? "Copied!" : "Copy URL"}
            >
              <IoCopyOutline />
            </button>
          </div>
        </div>

        {/* Snackbar */}
        <div className={`${styles.snackbar} ${snackbar ? styles.snackbarVisible : ""}`}>
          {snackbar}
        </div>
      </div>
    </>
  );
};

export default LinksPage;
