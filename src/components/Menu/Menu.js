import React from "react";
import styles from "./styles.module.css";
import imageFriedRice from "../../assets/images/Bottegea’s Fried Rice.jpg";
import likeList from "../../assets/icons/likeMenu.png";
import foodSalmon from "../../assets/images/Salmon with Beaurre Cheese Sauce.jpg";
import submit from "../../assets/icons/submitItem.png";
import iconPlus from "../../assets/icons/iconPlus.png";
import iconMin from "../../assets/icons/iconMin.png";

export function Menu() {
  return (
    <div className={styles.boxMenu}>
      <div
        className={styles.boxImage}
        style={{ backgroundImage: `url("${imageFriedRice}")` }}
      >
        <div className={styles.likeMenu}>
          <img src={likeList}></img>
        </div>
        <div className={styles.extraDiscont}>extra Discont</div>
      </div>
      <div className={styles.wrappingTextMenu}>
        <div className={styles.textMenuTop}>
          <p>Bottegea’s Fried Rice</p>
        </div>
        <div className={styles.textMenuCenter}>
          <div className={styles.discontLeft}>
            <p>Rp98.000</p>
          </div>
          <div className={styles.discontRight}>
            <p>Rp120.000</p>
          </div>
        </div>
        <button>Add</button>
      </div>
    </div>
  );
}
export function Salmon() {
  return (
    <div className={styles.boxMenu}>
      <div
        className={styles.boxImage}
        style={{ backgroundImage: `url("${foodSalmon}")` }}
      >
        <div className={styles.likeMenu}>
          <img src={likeList}></img>
        </div>
      </div>
      <div className={styles.wrappingTextMenu}>
        <div className={styles.textMenuTop}>
          <p>Salmon with Beaurr..</p>
        </div>
        <div className={styles.textMenuCenter}>
          <p>Rp32.000</p>
        </div>
        <button>Add</button>
      </div>
    </div>
  );
}
export function Food() {
  return (
    <div className={styles.itemFood}>
      <div className={styles.containerItem}>
        <div className={styles.itemLeft}>
          <p className={styles.totalItem}>1 Item</p>
          <p className={styles.nameFoodItem}>Bottegea’s Fried rice</p>
        </div>
        <div className={styles.itemRight}>
          <div className={styles.valueRight}>
            <p className={styles.totalItem}>Rp129.000</p>
            <div className={styles.circleItem}>
              <img src={submit}></img>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
// plus
export function PlusOrMin() {
  return (
    <div className={styles.cartLeft}>
      <div className={styles.circle}>
        <img className={styles.circleMin} src={iconMin}></img>
      </div>
      <p>1</p>
      <div className={styles.circle}>
        <img className={styles.circlePlus} src={iconPlus}></img>
      </div>
    </div>
  );
}
// menu
