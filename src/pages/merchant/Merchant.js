import React, {useEffect, useState} from "react";
import styles from "./merchant.module.css";
import {useNavigate} from 'react-router-dom';
import back from "../../assets/icons/buttonBack.png";
import seach from "../../assets/icons/search.svg";
import mbokJum from "../../assets/images/warungMbokJum.png";
import chiken from "../../assets/images/AyamBakarBara.png";
import rice from "../../assets/images/NasiGoreng.png";
import {Link} from "react-router-dom";

export default function Merchant() {
  const [data, setData] = useState([])
  const navigate = useNavigate()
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
    <div className={styles.wrappingAllMerchant}>
      <div className={styles.wrappingContent}>
        <div className={styles.bgImage}>
          <div className={styles.wrappingHeader}>
            <button onClick={() => navigate(-1)} className={styles.imgBack}>
              <img src={back}></img>
            </button>
            <div className={styles.header}>
              <h4>Wifood</h4>
            </div>
          </div>
        </div>
        <div>
          <div className={styles.seach}>
            <div className={styles.wrappingSeach}>
              <div className={styles.iconSeach}>
                <img src={seach} className={styles.imgSeach}></img>
              </div>
              <input
                className={styles.inputSeach}
                placeholder="What would you like to eat?"
                type="text"
              ></input>
            </div>
          </div>
          <div className={styles.sectionMerchantPopular}>
            <h4>Merchant Populer</h4>
            <div className={styles.wrappingBoxPopular}>
              <div className={styles.boxPopuler}>
              <Link to="/detail-delivery">
                <img className={styles.imageMenu} src={mbokJum}></img>
                </Link>
                {data.map((item, index) => {
                  if (index == 1) {
                    return <div className={styles.textPopular}>
                    <h5>{item.title}</h5>
                    <p>{item.description}</p>
                    <h6>Harga mulai {item.price}</h6>
                  </div>
                  }
                })}
              </div>
            </div>
            <div className={styles.wrappingBoxPopular}>
              <div className={styles.boxPopuler}>
                <img src={chiken}></img>
                {data.map((item, index) => {
                  if (index == 2) {
                    return<div className={styles.textPopular}>
                    <h5>{item.title}</h5>
                    <p>{item.description}</p>
                    <h6>Harga mulai {item.price}</h6>
                  </div>
                  }
                })}
              </div>
            </div>
            <div className={styles.wrappingBoxPopular}>
              <div className={styles.boxPopuler}>
                <img src={rice}></img>
                {data.map((item, index) => {
                  if (index == 3) {
                    return<div className={styles.textPopular}>
                    <h5>{item.title}</h5>
                    <p>{item.description}</p>
                    <h6>Harga Mulai {item.price}</h6>
                  </div>
                  }
                })}
              </div>
            </div>
          </div>
          <div className={styles.sectionMerchantPopular}>
            <h4>Daftar Merchant</h4>
            <div className={styles.wrappingBoxPopular}>
              <div className={styles.boxPopuler}>
                <img src={mbokJum}></img>
                {data.map((item, index) => {
                  if (index == 4) {
                    return<div className={styles.textPopular}>
                    <h5>{item.title}</h5>
                    <p>{item.description}</p>
                    <h6>Harga mulai {item.price}</h6>
                  </div>
                  }
                })}
              </div>
            </div>
            <div className={styles.wrappingBoxPopular}>
              <div className={styles.boxPopuler}>
                <img src={chiken}></img>
                {data.map((item, index) => {
                  if(index == 5) {
                    return<div className={styles.textPopular}>
                    <h5>{item.title}</h5>
                    <p>{item.description}</p>
                    <h6>Harga mulai {item.price}</h6>
                  </div>
                  }
                })}
              </div>
            </div>
            <div className={styles.wrappingBoxPopular}>
              <div className={styles.boxPopuler}>
                <img src={rice}></img>
                {data.map((item, index) => {
                  if(index == 6) {
                    return<div className={styles.textPopular}>
                    <h5>{item.title}</h5>
                    <p>{item.description}</p>
                    <h6>Harga mulai {item.price}</h6>
                  </div>
                  }
                })}
              </div>
            </div>
            <div className={styles.wrappingBoxPopular}>
              <div className={styles.boxPopuler}>
                <img src={rice}></img>
                {data.map((item, index) => {
                  if(index == 7) {
                    return<div className={styles.textPopular}>
                    <h5>{item.title}</h5>
                    <p>{item.description}</p>
                    <h6>Harga mulai {item.price}</h6>
                  </div>
                  }
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
