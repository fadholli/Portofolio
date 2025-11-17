import react from "react";
import styles from "./styles.module.css";
import foodSalmon from "../../assets/images/Salmon with Beaurre Cheese Sauce.jpg";
import calmari from "../../assets/images/Calamari.jpg";
import Chicken from "../../assets/images/Chicken Parmigiana.jpg";
import imgMenu from "../../assets/images/Bottegea’s Fried Rice.jpg";
import likeMenuBottom from "../../assets/icons/likMenuBottom.png";
import union from "../../assets/icons/iconPlus.png";
import rectangel from "../../assets/icons/iconMin.png";


export function MenuTruncate () {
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
                <div className={styles.truncateModule}>
                  <p className={(styles.truncateModule, "truncate line-clamp")}>
                    Bottegea's Fried Rice
                  </p>
                </div>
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
                <div className={styles.truncateModule}>
                  <p className={(styles.truncateModule, "truncate line-clamp")}>
                    Salmon with Beaurr.....
                  </p>
                </div>
                <div className={styles.bottomTruncate}>
                  <div className={styles.pricePopular}>
                    <p className={styles.priceTop}>Rp320.0000</p>
                  </div>
                  <div className={styles.addPopular}>Add</div>
                </div>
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
                <p className={styles.headerPrice}>Calamari</p>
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
                <p className={styles.headerPrice}>Chicken Parmigiana</p>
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
export function MenuTruncateScroll () {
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
                <div className={styles.truncateModule}>
                  <p className={(styles.truncateModule, "truncate line-clamp")}>
                    Bottegea's Fried Rice
                  </p>
                </div>
                <div className={styles.pricePopular}>
                  <p className={styles.priceTop}>Rp98.0000</p>
                  <p className={styles.priceBottom}>Rp120.000</p>
                </div>
                <div className={styles.addMenu}>
                  <button className={styles.note}>Note</button>
                  <div className={styles.circle}>
                    <img className={styles.union} src={union}></img>
                  </div>
                  <h3>+</h3>
                  <div className={styles.circle}>
                    <img className={styles.rectangel} src={rectangel}></img>
                  </div>
                </div>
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
                <div className={styles.truncateModule}>
                  <p className={(styles.truncateModule, "truncate line-clamp")}>
                    Salmon with Beaurr.....
                  </p>
                </div>
                <div className={styles.bottomTruncate}>
                  <div className={styles.pricePopular}>
                    <p className={styles.priceTop}>Rp320.0000</p>
                  </div>
                  <div className={styles.addPopular}>Add</div>
                </div>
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
                <p className={styles.headerPrice}>Calamari</p>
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
                <p className={styles.headerPrice}>Chicken Parmigiana</p>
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