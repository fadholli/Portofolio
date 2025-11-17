import React from "react";
import styles from "./orderLoading.module.css";
import imgLoading from "../../assets/icons/loading.png";
import imgCircle1 from "../../assets/icons/Ellipse1.png";
import imgCircle2 from "../../assets/icons/Ellipse2.png";
import imgCenter from "../../assets/icons/loading.png"
import { Link } from "react-router-dom";

export default function OrderLoading() {
     return (
          <div className={styles.wrappingAll}>
               <Link to="/order-succes">
               <div className={styles.circle}>
                    <div className={styles.wrappingImage}>
                         <img className={styles.imgCenter} src={imgCenter}></img>
                         <img className={styles.imgTop} src={imgCircle1}></img>
                         <img className={styles.imgBottom} src={imgCircle2}></img>
                    </div>
               </div>
               </Link>
               <p className={styles.headerLoading}>Order Process...</p>
               <p className={styles.descriptionLoading}>Wait a moment, Your order is being processed!</p>
          </div>
     )
}