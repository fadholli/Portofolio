import react, {useEffect} from "react";
import styles from "./detailDelivery.module.css";
import backPink from "../../assets/icons/back.png";
import { Link } from "react-router-dom";
import iconMin from "../../assets/icons/iconMin.png";
import iconPlus from "../../assets/icons/iconPlus.png";
import { useNavigate } from 'react-router-dom';

export default function DetailDelivery() {
  var navigate = useNavigate()
  useEffect (() => {
    async function getData(){
      const reponse = await fetch("https://fakestoreapi.com/products/categories")
      const data = await reponse.json()
      console.log(data)
      return data
    }
    getData()
  },[])
  return (
    <div className={styles.wrappingAll}>
      <div className={styles.wrappingFixsed}>
        <div className={styles.headerDetail}>
          <button onClick={() => navigate(-1)} className={styles.buttonBack}>
            <img src={backPink} className={styles.headerLeft}></img>
          </button>
          <div className={styles.headerRight}>
            <a>warung Mbok Jum</a>
            <p>Nasi Pecel</p>
          </div>
        </div>
        <div className={styles.lineHeaderDetail}></div>
      </div>
      <div className={styles.sectionItemMenu}>
        <p className={styles.headerBeginning}>Item Menu</p>
        <div className={styles.itemLine}></div>
        <div className={styles.wrappingValueItem}>
          <div className={styles.valueItem}>
            <div className={styles.valueLift}>
              <p>Nasi Pecel</p>
              <div className={styles.itemLeftBottom}>
                <p>Rp. 9.000</p>
                <p className={styles.lineThrough}>Rp. 10.000</p>
              </div>
            </div>
            <div className={styles.valueReht}>
              <div className={styles.circleMin}>
                <img src={iconMin}></img>
              </div>
              <p>1</p>
              <div className={styles.circleMin}>
                <img src={iconPlus}></img>
              </div>
            </div>
          </div>
          <button className={styles.note}>Note</button>
        </div>
        <div className={styles.wrappingValueItem}>
          <div className={styles.valueItem}>
            <div className={styles.valueLift}>
              <p>Nasi Tumpeng</p>
              <div className={styles.itemLeftBottom}>
                <p>Rp. 9.000</p>
                <p className={styles.lineThrough}>Rp. 10.000</p>
              </div>
            </div>
            <div className={styles.valueReht}>
              <div className={styles.circleMin}>
                <img src={iconMin}></img>
              </div>
              <p>1</p>
              <div className={styles.circleMin}>
                <img src={iconPlus}></img>
              </div>
            </div>
          </div>
          <button className={styles.note}>Note</button>
        </div>
        <div className={styles.wrappingValueItem}>
          <div className={styles.valueItem}>
            <div className={styles.valueLift}>
              <p>Nasi Campur</p>
              <div className={styles.itemLeftBottom}>
                <p>Rp. 9.000</p>
                <p className={styles.lineThrough}>Rp. 10.000</p>
              </div>
            </div>
            <div className={styles.valueReht}>
              <div className={styles.circleMin}>
                <img src={iconMin}></img>
              </div>
              <p>1</p>
              <div className={styles.circleMin}>
                <img src={iconPlus}></img>
              </div>
            </div>
          </div>
          <button className={styles.note}>Note</button>
          <div className={styles.lineBottom}></div>
        </div>
      </div>
      <div className={styles.sectionInformation}>
        <p className={styles.headerBeginning}>Informasi Costemer</p>
        <div className={styles.itemLine}></div>
        <div className={styles.wrappingInputCostemer}>
          <label className={styles.labelNameCostemer}>Nama Costemer</label>
          <input
            className={styles.inputCostemer}
            type="text"
            placeholder="Masukkan Nama Pelanggan"
          ></input>
        </div>
        <div className={styles.wrappingInputCostemer}>
          <label className={styles.labelNameCostemer}>Nomer Telepon</label>
          <input
            className={styles.inputCostemer}
            type="text"
            placeholder="085463848489"
          ></input>
        </div>
      </div>
      <div className={styles.sectionDeliveryLoction}>
        <p className={styles.headerBeginning}>Delivery Location</p>
        <div className={styles.itemLine}></div>
        <div className={styles.wrappingLocation}>
          <div className={styles.locationTop}>
            <div className={styles.locationLift}>Edit address details</div>
            <div className={styles.locationReiht}>Add note</div>
          </div>
          <div className={styles.userLocation}>
            <p>
              Gunawarman street No.3, Selong, Kec. Kby. Baru, South Jakarta,
              Jakarta 12110
            </p>
          </div>
          <div className={styles.nameDriver}>
            <div className={styles.wrappingName}>
              <p>Pilih Driver</p>
              <button className={styles.buttonDriver}>Check</button>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.lineHeaderDetail}></div>
      <div className={styles.sectionSummary}>
        <p className={styles.headerBeginning}>Ringkasan Pesanan</p>
        <div className={styles.itemLine}></div>
        <div className={styles.wrappingSummary}>
          <div className={styles.valueSummary}>
            <p>Price</p>
            <div className={styles.summaryRight}>
              <p className={styles.summaryLine}>Rp170.000</p>
              <p>Rp129.000</p>
            </div>
          </div>
          <div className={styles.lineBottom}></div>
          <div className={styles.valueSummary}>
            <p>Delivery Free</p>
            <div className={styles.summaryRight}>
              <p className={styles.summaryLine}>Rp170.000</p>
              <p>Free</p>
            </div>
          </div>
          <div className={styles.lineBottom}></div>
          <div className={styles.valueSummaryBottom}>
            <p>Price</p>
            <div className={styles.summaryRight}>
              <p>Rp129.000</p>
            </div>
          </div>
          <div className={styles.lineBottom}></div>
        </div>
        <div className={styles.itemLine}></div>
        <Link to="/order-loading">
        <div className={styles.summaryBottom}>
          <button className={styles.buttonSummary}>Place order</button>
        </div>
        </Link>
      </div>
    </div>
  );
}
