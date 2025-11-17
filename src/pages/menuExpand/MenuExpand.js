import react, {useEffect, useState} from "react";
import styles from "./menuExpand.module.css";
import imgTopExpand from "../../assets/images/imMenuExpand.png";
import iconBack from "../../assets/icons/back.png";
import iconSeach from "../../assets/icons/seachMenu.png";
import iconLike from "../../assets/icons/likeMenu.png";
import dropDown from "../../assets/icons/dropDown.png";
import imgMenu from "../../assets/images/Bottegea’s Fried Rice.jpg";
import likeMenuBottom from "../../assets/icons/likMenuBottom.png";
import dropDownCatagori from "../../assets/icons/Vector.png";
import foodSalmon from "../../assets/images/Salmon with Beaurre Cheese Sauce.jpg";
import calmari from "../../assets/images/Calamari.jpg";
import Chicken from "../../assets/images/Chicken Parmigiana.jpg";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export default function MenuExpand() {
  const [data, setData] = useState([])
  const navigate = useNavigate()
  useEffect(() => {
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
    <div className={styles.wrappingAll}>
      <div className={styles.backgroundImg}>
        <img src={imgTopExpand} className={styles.imgHeader}></img>
        <div className={styles.wrappingSectionBack}>
          <div className={styles.sectionBack}>
            <Link to="/">
            <button onClick={() => navigate(-3)} className={styles.circle}>
              <img className={styles.back} src={iconBack}></img>
            </button>
            </Link>
            <div className={styles.circleReight}>
              <button className={styles.circle}>
                <img className={styles.seach} src={iconSeach}></img>
              </button>
              <button className={styles.circle}>
                <img className={styles.like} src={iconLike}></img>
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.sectionAll}>
        {data.map((item, index) => {
          if(index == 2) {
            return<div className={styles.sectionDescription}>
            <h1 className={styles.headerTop}>{item.title}</h1>
            <p className={styles.headerBottom}>{item.description}</p>
            <div className={styles.location}>
              <h5 className={styles.textLeft}>Alun-Alun Bojonegoro</h5>
              <p className={styles.textRight}>See on maps</p>
            </div>
          </div>
          }
        })}
        <div className={styles.sectionInfo}>
          <div className={styles.wrappingContentInfo}>
            <div className={styles.wrappingText}>
              <h5 className={styles.infoNamber}>4.8</h5>
              <p className={styles.infoText}>99+ Reviews</p>
            </div>
            <hr className={styles.line}></hr>
          </div>
          <div className={styles.wrappingContentInfo}>
            <div className={styles.wrappingText}>
              <h5 className={styles.infoNamber}>4.8</h5>
              <p className={styles.infoText}>99+ Reviews</p>
            </div>
            <hr className={styles.line}></hr>
          </div>
          <div className={styles.wrappingContentInfo}>
            <div className={styles.wrappingText}>
              <h5 className={styles.infoNamber}>4.8</h5>
              <p className={styles.infoText}>99+ Reviews</p>
            </div>
            <hr className={styles.line}></hr>
          </div>
          <div className={styles.wrappingContentInfo}>
            <div className={styles.wrappingText}>
              <h5 className={styles.infoNamber}>4.8</h5>
              <p className={styles.infoText}>99+ Reviews</p>
            </div>
          </div>
        </div>
      </div>
      <hr className={styles.lineBottom}></hr>
      <div className={styles.popularItems}>
        <div className={styles.headerPopular}>
          <h5 className={styles.headerPopularLift}>Makanan Utama</h5>
          <div className={styles.headerPopularReight}>
            <p>4 Hidangan</p>
            <img src={dropDown}></img>
          </div>
        </div>
        <p className={styles.textCatagori}>Edit Katagori</p>
      </div>
      <div className={styles.wrappingContentPopular}>
        <div className={styles.wrappingBoxPopular}>
          <div className={styles.boxContentPopular}>
            <div
              className={styles.popularTopBaru}
              style={{ backgroundImage: `url("${imgMenu}")` }}
            >
              <div className={styles.likePopular}>
                <img src={likeMenuBottom}></img>
              </div>
              <button className={styles.popularButton}>Extra Discont</button>
            </div>
            {data.map((item, index) => {
              if(index == 2) {
                return<div className={styles.popularBottom}>
                <div className={styles.truncateModule}>
                  <p className={(styles.truncateModule, "truncate line-clamp")}>
                    {item.title}
                  </p>
                </div>
                <div className={styles.pricePopular}>
                  <p className={styles.priceTop}>Rp98.0000</p>
                  <p className={styles.priceBottom}>Rp120.000</p>
                </div>
                <div className={styles.addPopular}>Add</div>
              </div>
              }
            })}
          </div>
        </div>
        <div className={styles.wrappingBoxPopular}>
          <div className={styles.boxContentPopular}>
            <div
              className={styles.popularTopBaru}
              style={{ backgroundImage: `url("${foodSalmon}")` }}
            >
              <div className={styles.likePopular}>
                <img src={likeMenuBottom}></img>
              </div>
            </div>
            {data.map((item, index) => {
              if(index == 3) {
                return<div className={styles.popularNormal}>
                <div className={styles.truncateModule}>
                  <p className={(styles.truncateModule, "truncate line-clamp")}>
                    {item.title}
                  </p>
                </div>
                <div className={styles.bottomTruncate}>
                  <div className={styles.pricePopular}>
                    <p className={styles.priceTop}>Rp320.0000</p>
                  </div>
                  <div className={styles.addPopular}>Add</div>
                </div>
              </div>
              }
            })}
          </div>
        </div>
        <div className={styles.wrappingBoxPopular}>
          <div className={styles.boxContentPopular}>
            <div
              className={styles.popularTopBaru}
              style={{ backgroundImage: `url("${calmari}")` }}
            >
              <div className={styles.likePopular}>
                <img src={likeMenuBottom}></img>
              </div>
            </div>
            <div className={styles.popularNormal}>
              <div className={styles.truncateModule}>
                <p className={(styles.headerPrice, "truncate line-clamp")}>Calamari</p>
              </div>
              <div>
                <p className={styles.priceTop}>Rp129.0000</p>
              </div>
              <div className={styles.addPopular}>Add</div>
            </div>
          </div>
        </div>
        <div className={styles.wrappingBoxPopular}>
          <div className={styles.boxContentPopular}>
            <div
              className={styles.popularTopBaru}
              style={{ backgroundImage: `url("${Chicken}")` }}
            >
              <div className={styles.likePopular}>
                <img src={likeMenuBottom}></img>
              </div>
            </div>
            <div className={styles.popularNormal}>
              <div className={styles.truncateModule}>
              <p className={(styles.headerPrice, "line-clamp")}>Chicken Parmigiana</p>
              </div>
              <div>
                <p className={styles.priceTop}>Rp198.0000</p>
              </div>
              <div className={styles.addPopular}>Add</div>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.wrappingCatagori}>
        <div className={styles.boxCatagori}>
          <div className={styles.descriptionTop}>
            <h5 className="fontPropins16">Aneka Camilan</h5>
            <div className={styles.dish}>
              <p>10 Hidangan</p>
              <img src={dropDownCatagori}></img>
            </div>
          </div>
          <h6 className={styles.descriptionBottom}>Editi Katagori</h6>
        </div>
      </div>
      <div className={styles.wrappingCatagori}>
        <div className={styles.boxCatagori}>
          <div className={styles.descriptionTop}>
            <h5 className="fontPropins16">Kreasi Indomi</h5>
            <div className={styles.dish}>
              <p>10 Hidangan</p>
              <img src={dropDownCatagori}></img>
            </div>
          </div>
          <h6 className={styles.descriptionBottom}>Editi Katagori</h6>
        </div>
      </div>
      <Link to="/menu-merchant">
      <div className={styles.wrappingBottom}>
        <button className={styles.addCatagori}>
          Tambah Menu atau Katagori
        </button>
      </div>
      </Link>
    </div>
  );
}
