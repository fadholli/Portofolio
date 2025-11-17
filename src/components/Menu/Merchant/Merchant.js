import react from "react";
import styles from "./merchant.module.css";
import imageEat from "../../../assets/images/nasgor.png";
import mbokJum from "../../../assets/images/warungMbokJum.png";
import chiken from "../../../assets/images/AyamBakarBara.png";

export function MerchantRice() {
  return (
    <div className={styles.wrappingBoxPopular}>
      <div className={styles.boxPopuler}>
        <img src={imageEat}></img>
        <div className={styles.textPopular}>
          <h5>Warung Mbok Jum</h5>
          <p>Nasi Pecel dan makanan favorit lainnya</p>
          <h6>Harga mulai Rp.7000 - Rp.15.000</h6>
        </div>
      </div>
    </div>
  );
}

export function MerchantMbokJum(props) {
  return (
    <div className={styles.wrappingBoxPopular}>
      <div className={styles.boxPopuler}>
        <img className={styles.imgMenu} src={mbokJum}></img>
        <div className={styles.textPopular}>
          <h5>{props.title}</h5>
          <p>Nasi Pecel dan makanan favorit lainnya</p>
          <h6>Harga mulai Rp.7000 - Rp.15.000</h6>
        </div>
      </div>
    </div>
  );
}

export function MerchantChikhen() {
  return (
    <div className={styles.wrappingBoxPopular}>
      <div className={styles.boxPopuler}>
        <img  className={styles.imgMenu} src={chiken}></img>
        <div className={styles.textPopular}>
          <h5>Warung Mbok Jum</h5>
          <p>Nasi Pecel dan makanan favorit lainnya</p>
          <h6>Harga mulai Rp.7000 - Rp.15.000</h6>
        </div>
      </div>
    </div>
  );
}
