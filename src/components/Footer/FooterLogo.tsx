import styles from "./Footer.module.css";
import Logo from "../Logo";

const FooterLogo = () => {
  return (
    <div className={styles.logo}>
      <Logo src="./logoBranco.png" alt="Logo" />
      <p>Onde a realidade encontra a fantasia</p>
    </div>
  );
};

export default FooterLogo;
