import React,{useEffect, useState} from "react";
import styles from "./detailItem.module.css";
import imageHeader from "../../assets/images/friedrice.png";
import close from "../../assets/icons/close.png";
import love from "../../assets/icons/love.png";
import sher from "../../assets/icons/sher.png";
import iconPlus from "../../assets/icons/iconPlus.png";
import iconMin from "../../assets/icons/iconMin.png";


export default function DetailItem(props) {
  const [data, setData] = useState([])
  useEffect(() => {
    async function getData(){
      const response = await fetch("https://fakestoreapi.com/products");
      const data = await response.json()
      console.log(data)
      setData(data)
      return data
    }
    getData()
  }, [])
  
  return (
    <div className={styles.wrappingAll}>
      <div className={styles.wrappingImage}>
        <div
          className={styles.bgImage}
          style={{ backgroundImage: `url("${imageHeader}")` }}
        >
          <div className={styles.circleBack}>
            <img src={close}></img>
          </div>
        </div>
      </div>
      <div className={styles.descriptionDetail}>
        
        {data.map((item, index ) => {
          if (index == 2) {
            return <div>
            <div className={styles.headerDetail}>
            <p>{item.title}</p>
            </div>
            <div className={styles.detailCenter}>{item.description}</div>
            <div className={styles.price}>
            <p>{item.price}</p>
            <p className={styles.line}>Rp170.000</p>
            </div>
            </div>
          }
      })}
        <div className={styles.detailBottom}>
          <div className={styles.discont}>Extra Discont</div>
          <div className={styles.discontRight}>
            <div className={styles.circleBottom}>
              <img src={love}></img>
            </div>
            <div className={styles.circleBottom}>
              <img src={sher}></img>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.descriptionBottom}>
        <hr></hr>
        <p>Delivery Note</p>
        <div className={styles.delivery}>
          <div className={styles.boxDelivery}>
            e.g. Please leave food at the gate/door
          </div>
        </div>
      </div>
      <div className={styles.detailAdd}>
        <hr></hr>
        <div className={styles.wrappingAddCart}>
          <div className={styles.cartLeft}>
            <div className={styles.circle}>
              <img className={styles.circleMin} src={iconMin}></img>
            </div>
            <p>1</p>
            <div className={styles.circle}>
              <img className={styles.circlePlus} src={iconPlus}></img>
            </div>
          </div>
          <div className={styles.cartRight}>
            <button className={styles.buttonDetail}>Add to cart</button>
          </div>
        </div>
      </div>
    </div>
  );
}
