import react,{useEffect, useState} from "react";
import styles from "./listMenu.module.css";
import back from "../../assets/icons/back.png";
import seachMenu from "../../assets/icons/seachMenu.png";
import likeMenu from "../../assets/icons/likeMenu.png";
import { Food } from "../../components/Menu/Menu";
import { MerchantChikhen, MerchantMbokJum, MerchantRice } from "../../components/Menu/Merchant/Merchant";
import { MenuTruncate } from "../../components/MenuTruncate/MenuTrancate";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export function ListMenu() {
  const navigate = useNavigate()
  const [data, setData] = useState([])
  useEffect (() => {
    async function getData(){
      const response = await fetch("https://fakestoreapi.com/products/category/jewelery")
      const data = await response.json()
      console.log(data)
      setData(data)
      return data
    }
    getData()
  },[])
  return (
    <div className={styles.warppingAllList}>
      <div className={styles.boxTopList}>
        <div className={styles.boxTopRestaurant}>
          <div className={styles.wrappingHeader}>
            <button onClick={() => navigate(-2)} className={styles.circleMargin}>
              <img className={styles.imageBack} src={back}></img>
            </button>
            <div className={styles.textLeft}>
              <h3>Bottega Ristorante</h3>
              <p>Italia Resto</p>
            </div>
          </div>
          <div className={styles.wrappingHeader}>
            <div className={styles.circleMargin}>
              <img className={styles.imgSeach} src={seachMenu}></img>
            </div>
            <div className={styles.circleHeader}>
              <img className={styles.imgLike} src={likeMenu}></img>
            </div>
          </div>
        </div>
        <div className={styles.navbarTop}>
          <div className={styles.boxNavbar}>
            <p onClick={() => {
              document.getElementById('hover1').style.display='flex'
            }} className={styles.textHover}>Popular</p>
            <div id="hover1" className={styles.hoverNavbar}></div>
          </div>
          <div className={styles.boxNavbar}>
            <p onClick={() => {
              document.getElementById('hover2').style.display='flex'
            }} id="mainCosuses">Main Cosuses</p>
            <div id="hover2" className={styles.hoverNavbar}></div>
          </div>
          <div className={styles.boxNavbar}>
            <p onClick={() => {
              document.getElementById('hover3').style.display='flex'
            }} id="appetizer">Appetizer</p>
            <div id="hover3" className={styles.hoverNavbar}></div>
          </div>
          <div className={styles.boxNavbar}>
            <p onClick={() => {
              document.getElementById('hover4').style.display='flex'
            }} id="pizza">Pizza & Pasta</p>
            <div id="hover4" className={styles.hoverNavbar}></div>
          </div>
        </div>
        <hr></hr>
        <div className={styles.containerListMenu}>
          <p className={styles.mostPopular}>Most Popular</p>
          <div className={styles.wrappingBox}>
            <div className={styles.wrappingMenuList}>
              <MenuTruncate/>
            </div>
          </div>
          <div className={styles.contentList}>
          {data.map((item) => {
            return<MerchantMbokJum title={item.title} />
          })}
            {/* <MerchantChikhen />
            <MerchantRice /> */}
          </div>
          <Link to="/detail-item">
          <div>
            <Food />
          </div>
          </Link>
        </div>
      </div>
    </div>
  );
}