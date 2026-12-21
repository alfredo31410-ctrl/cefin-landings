import { ActiveCampaignForm } from "./activecampaign-form";
import styles from "../rmf.module.css";

export function RegistrationSection() {
  return <section id="registro-modal" className={styles.registration} role="dialog" aria-modal="true" aria-label="Formulario de registro">
    <a className={styles.modalBackdrop} href="#cerrar" aria-label="Cerrar formulario" /><div className={styles.modalPanel}><a className={styles.modalClose} href="#cerrar" aria-label="Cerrar formulario">×</a><div className={styles.acForm}><ActiveCampaignForm /></div></div>
  </section>;
}
