import react from "react";
import styles from "./descriptionMenu.module.css";
import likeMenuBottom from "../../assets/icons/likMenuBottom.png";
import foodSalmon from "../../assets/images/Salmon with Beaurre Cheese Sauce.jpg";
import calmari from "../../assets/images/Calamari.jpg";
import Chicken from "../../assets/images/Chicken Parmigiana.jpg";
import imgMenu from "../../assets/images/Bottegea’s Fried Rice.jpg";

export function DescriptionMenu () {
     return (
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
              <div className={styles.popularBottom}>
                <p className={styles.headerPopular}>Bottegea's Fried Rice</p>
                <div className={styles.pricePopular}>
                  <p className={styles.priceTop}>Rp98.0000</p>
                  <p className={styles.priceBottom}>Rp120.000</p>
                </div>
                <div className={styles.addPopular}>Add</div>
              </div>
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
              <div className={styles.popularNormal}>
                <p className={styles.headerPopular}>Salmon with Beaurr..</p>
                <div className={styles.pricePopular}>
                  <p className={styles.priceTop}>Rp320.0000</p>
                </div>
                <div className={styles.addPopular}>Add</div>
              </div>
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
                <p className={styles.headerPopular}>Calamari</p>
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
                <p className={styles.headerPopular}>Chicken Parmigiana</p>
                <div>
                  <p className={styles.priceTop}>Rp198.0000</p>
                </div>
                <div className={styles.addPopular}>Add</div>
              </div>
            </div>
          </div>
        </div>
     )
}