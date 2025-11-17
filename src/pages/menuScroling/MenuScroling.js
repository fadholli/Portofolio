import react, {useEffect, useState} from "react";
import styles from "./menuScroling.module.css";
import dropDown from "../../assets/icons/dropDown.png";
import frideRice from "../../assets/images/Bottegea’s Fried Rice.jpg";
import like from "../../assets/icons/likMenuBottom.png";
import foodSalmon from "../../assets/images/Salmon with Beaurre Cheese Sauce.jpg";
import calamari from "../../assets/images/Calamari.jpg";
import chickenParmigiana from "../../assets/images/Chicken Parmigiana.jpg";
import dropDownCatagori from "../../assets/icons/Vector.png";
import submit from "../../assets/icons/submitItem.png";
import { MenuTruncateScroll } from "../../components/MenuTruncate/MenuTrancate";
import { Link } from "react-router-dom";

export default function MenuScroling() {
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
    <div className={styles.containerMenu}>
      <div className={styles.detailMerchant}>
        <div className={styles.headerMerchantTop}>
          <h2 className={styles.nameMerchant}>Warung Mbok Jum</h2>
          <p className={styles.nameFood}>Nasi Pecel</p>
        </div>
        <div className={`flexSpaceBetween ${styles.headerMerchantCenter}`}>
          <h5 className={styles.location}>Alun-Alun Bojonegoro</h5>
          <p className={styles.toMaps}>see on maps</p>
        </div>
        <div className={`flex ${styles.commonInfo}`}>
          <div className={styles.valueInfo}>
            <p className="textPropins12">4.8</p>
            <p className="textPropins10">9+ Reviwers</p>
          </div>
          <hr></hr>
          <div className={styles.valueInfo}>
            <p className="textPropins12">9</p>
            <p className="textPropins10">Menu Variants</p>
          </div>
          <hr></hr>
          <div className={styles.valueInfo}>
            <p className="textPropins12">49-890</p>
            <p className="textPropins10">Price Range</p>
          </div>
          <hr></hr>
          <div className={styles.valueInfo}>
            <p className="textPropins12">8AM-8PM</p>
            <p className="textPropins10">Opening Hours</p>
          </div>
        </div>
      </div>
      <div className={styles.containerMenuMerchant}>
        <div className={styles.headerMenuMerchant}>
          <div className={`flexSpaceBetween ${styles.headerMenuMerchantTop}`}>
            <h5>Menu Makanan</h5>
            <div className={styles.menuMerchantRight}>
              <p>4 Hidangan</p>
              <img className={styles.dropDownMenu} src={dropDown}></img>
            </div>
          </div>
          <p className={styles.editCatagori}>Edit Katagori</p>
        </div>
      </div>
      <MenuTruncateScroll/>
      <div className={styles.containerCatagori}>
        <div className={styles.boxCatagoriFood}>
          <div className={styles.valueCatagori}>
            <div className={styles.catagoriTop}>
              <p>Snack Camilan</p>
              <div className={`flex ${styles.catagoriTopRight}`}>
                <p>10 Hidangan</p>
                <img src={dropDownCatagori}></img>
              </div>
            </div>
            <p className={styles.textCatagori}>Editi Katagori</p>
          </div>
        </div>
        <div className={styles.boxCatagoriFood}>
          <div className={styles.valueCatagori}>
            <div className={styles.catagoriTop}>
              <p>Snack Camilan</p>
              <div className={`flex ${styles.catagoriTopRight}`}>
                <p>3 Hidangan</p>
                <img src={dropDownCatagori}></img>
              </div>
            </div>
            <p className={styles.textCatagori}>Editi Katagori</p>
          </div>
        </div>
        <div className={styles.itemFood}>
          <div className={styles.containerItem}>
            <div className={styles.itemLeft}>
              <p className={styles.totalItem}>1 Item</p>
              <p className={styles.nameFoodItem}>Bottegea’s Fried rice</p>
            </div>
            <div className={styles.itemRight}>
              <div className={styles.valueRight}>
                <p className={styles.totalItem}>Rp129.000</p>
                <Link to="/list-menu">
                <div className={styles.circleItem}>
                  <img src={submit}></img>
                </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
