import React, {useEffect, useState} from "react";
import styles from "./styles.module.css";
import image from "../../assets/images/homeimage.png";
import notive from "../../assets/icons/notification.png";
import price from "../../assets/icons/empty-wallet-tick.png";
import wifood from "../../assets/icons/wifood.png";
import wiried from "../../assets/icons/wiried.png";
import wisent from "../../assets/icons/wisent.png";
import nasgor from "../../assets/images/warungMbokJum.png";
import chiken from "../../assets/images/AyamBakarBara.png";
import rice from "../../assets/images/NasiGoreng.png";
import icberanda from "../../assets/icons/icberanda.png";
import order from "../../assets/icons/menupesanan.png";
import notiv from "../../assets/icons/notivikasi.png";
import akun from "../../assets/icons/akun.png";
import { Link } from "react-router-dom";

export default function Home() {
  const [data, setData] = useState([])
  useEffect (() => {
    async function getData() {
    const response = await fetch("https://fakestoreapi.com/products/category/jewelery")
    const data = await response.json()
    console.log(data)
    setData(data)
    return data
    }
    getData()
  },[])
  return (
    <div className={styles.wrappingAll}>
      <div className={styles.sectionHedaer}>
        <div className={styles.componentFixsed}>
          <div className={styles.wrappingImage}>
            <img className={styles.image} src={image}></img>
          </div>
          <div className={styles.wrappingFixsed}>
            <div className={styles.sectionFixsed}>
              <div className={styles.headerTop}>
                <h4>Halo, Admin Ganteng</h4>
                <img src={notive}></img>
              </div>
              <div className={styles.sectionPrice}>
                <div className={styles.priceLeft}>
                  <img className={styles.priceHeader} src={price}></img>
                </div>
                <div className={styles.priceRight}>
                  <h6>Total Penjualan Bulan ini</h6>
                  <h5>Rp. 25.000</h5>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.wrappingSection}>
          <div className={styles.contentHeader}>
            <div className={styles.wrappingHeader}>
              <div className={styles.sectionList}>
                <div className={styles.boxList}>
                  <Link to="list">
                  <div className={styles.listTop}>
                    <img src={wifood}></img>
                  </div>
                  </Link>
                  <h6>Wifood</h6>
                </div>
                <div className={styles.boxList}>
                  <div className={styles.listTop}>
                    <img src={wiried}></img>
                  </div>
                  <h6>Wiride</h6>
                </div>
                <div className={styles.boxList}>
                  <div className={styles.listTop}>
                    <img src={wisent}></img>
                  </div>
                  <h6>Wisend</h6>
                </div>
              </div>
              <div className={styles.sectionOrder}>
                <div className={styles.headerOrder}>
                  <h4>Pesanan Berlangsung</h4>
                  <a>Lihat Semua</a>
                </div>
                <div className={styles.valueOrder}>
                  <div className={styles.BoxOrder}>
                    <div className={styles.headerValueOrder}>
                      <div className={styles.textOrder}>
                        <a>WRW-003</a>
                        <a>16 Januari 2022 , 09:41 WIB</a>
                      </div>
                      <div className={styles.lineOrder}></div>
                      <div className={styles.orderBottom}>
                        <div className={styles.circle}></div>
                        <div className={styles.textBottom}>
                          <h5>Warung Mbok Jum Pecel</h5>
                          <p>
                            Perum Mojokerjo Indah Blok G no.9, Kecamatan
                            Mojokerjo
                          </p>
                          <p>Kota Kediri 64123</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className={styles.valueOrder}>
                  <div className={styles.BoxOrder}>
                    <div className={styles.headerValueOrder}>
                      <div className={styles.textOrder}>
                        <a>WRW-002</a>
                        <a>16 Januari 2022 , 09:18 WIB</a>
                      </div>
                      <div className={styles.lineOrder}></div>
                      <div className={styles.orderBottom}>
                        <div className={styles.circle}></div>
                        <div className={styles.textBottom}>
                          <h5>Warung Bara</h5>
                          <p>
                            Perum Mojokerjo Indah Blok G no.9, Kecamatan
                            Mojokerjo
                          </p>
                          <p>Kota Kediri 64123</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className={styles.valueOrder}>
                  <div className={styles.BoxOrder}>
                    <div className={styles.headerValueOrder}>
                      <div className={styles.textOrder}>
                        <a>WRW-001</a>
                        <a>16 Januari 2022 , 08:08 WIB</a>
                      </div>
                      <div className={styles.lineOrder}></div>
                      <div className={styles.orderBottom}>
                        <div className={styles.circle}></div>
                        <div className={styles.textBottom}>
                          <h5>Caffe Boba Kekinian</h5>
                          <p>
                            Perum Mojokerjo Indah Blok G no.9, Kecamatan
                            Mojokerjo
                          </p>
                          <p>Kota Kediri 64123</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
                <div className={styles.sectionMarchant}>
                <h4>Marchant Populer</h4>
                {data.map((item) => {
                 return <div className={styles.boxMarchant}>
                  <img className={styles.imgMarchant} src={nasgor}></img>
                  <div className={styles.textMarchant}>
                    <h5>{item.title}</h5>
                    <p>{item.category}</p>
                    <h6>Harga mulai {item.price}</h6>
                  </div>
                </div>
                })}
                <div className={styles.boxMarchant}>
                  <img className={styles.imgMarchant} src={chiken}></img>
                  <div className={styles.textMarchant}>
                    <h5>Warung Bara Ayam</h5>
                    <p>Nasi Pecel dan makanan favorit lainnya</p>
                    <h6>Harga mulai Rp.7000 - Rp.15.000</h6>
                  </div>
                </div>
                <div className={styles.boxMarchant}>
                  <img className={styles.imgMarchant} src={rice}></img>
                  <div className={styles.textMarchant}>
                    <h5>Nasi Goreng Angole</h5>
                    <p>Nasi Pecel dan makanan favorit lainnya</p>
                    <h6>Harga mulai Rp.7000 - Rp.15.000</h6>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.wrappingMenu}>
        <div className={styles.boxMenu}>
          <div className={styles.valueBoxMenu}>
            <img src={icberanda}></img>
            <p className={styles.unggu}>Beranda</p>
          </div>
          <div className={styles.valueBoxMenu}>
            <img src={order}></img>
            <p>Transaksi</p>
          </div>
          <div className={styles.valueBoxMenu}>
            <img src={notiv}></img>
            <p>Notivikasi</p>
          </div>
          <div className={styles.valueBoxMenu}>
            <img src={akun}></img>
            <p>Akun</p>
          </div>
        </div>
      </div>
    </div>
  );
}
