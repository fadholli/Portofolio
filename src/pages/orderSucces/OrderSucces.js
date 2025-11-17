import react from "react";
import styles from "./orderSucces.module.css";
import imgSucces from "../../assets/icons/sukses.png"
import { Link } from "react-router-dom";

export default function OrderSucces(){
     return (
          <div className={styles.wrappingAll}>
          <div className={styles.circle}>
               <Link to="/merchant">
               <div className={styles.wrappingImage}>
                    <img src={imgSucces}></img>
               </div>
               </Link>
          </div>
          <p className={styles.headerSucces}>Order successful</p>
          <p className={styles.descriptionSucces}>Cool down, your food will updated</p>
     </div>
     )
}