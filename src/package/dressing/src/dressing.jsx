import "../dressing.css";
import { useState, useEffect } from "react";
import { CircleBackslashIcon } from "@radix-ui/react-icons";

import spider from "../img/spider.png";
import spiderman from "../img/spiderman.png";
//import retour2 from "../img/retour2.png";
import calendrier2 from "../img/calendrier3.png";

import masque from "../img/asset/Masque_classique.png";
import Masque_Punk from "../img/asset/Masque_Punk.png";
import Masque_GothiqueV2 from "../img/asset/Masque_Gothique_noPic.png";
import BlackWhite_Masque from "../img/asset/BlackWhite_Masque.png";
import Miles_Masque from "../img/asset/Miles_Masque.png";
import Beauf_Masque from "../img/asset/Beauf_Masque.png";

import Combinaison_classique from "../img/asset/Combinaison_classique.png";
import Combinaisons_Punk from "../img/asset/Combinaisons_Punk.png";
import Combinaison_Gothique from "../img/asset/Combinaison_Gothique.png";
import BlackWhite_Combinaisons from "../img/asset/BlackWhite_Combinaisons.png";
import Miles_Combinaison from "../img/asset/Miles_Combinaison.png";
import Beauf_Combinaison from "../img/asset/Beauf_Combinaison.png";

import Familier_classique from "../img/asset/Gemini_Generated_Image_jdu632jdu632jdu6-removebg-preview 1.png";
import Familier_Punk from "../img/asset/Gemini_Generated_Image_iy80e0iy80e0iy80-removebg-preview 1.png";

import Griffes from "../img/asset/Griffes.png";
import Griffes_Verte from "../img/asset/Griffes_Verte.png";
import Bras_Octopus from "../img/asset/Bras_Octopus.png";

import { Link } from "react-router-dom";
import { $unlockedItems, $chossedItems } from "../../store/index.js";

export function Dressing() {
  const [unlockedItems, setUnlockedItems] = useState($unlockedItems.get());
  
  const [selectedAssets, setSelectedAsset] = useState({
    masque: null,
    torse: null,
    familier: null,
    arme: null
  });

  let chossedItems = $chossedItems.get()
  console.log("chossedItems",chossedItems)
  console.log("selectedAssets",selectedAssets)

  // S'abonner aux changements du store
  useEffect(() => {
    const unsubscribe = $unlockedItems.subscribe((value) => {
      setUnlockedItems(value);
    });

    return () => unsubscribe();
  }, []);

  const handleSelectAssets = (zone, item) => {
    setSelectedAsset((prev) => ({
      ...prev,
      [zone]: item,
    }));

    chossedItems[zone] = item
  };

  const masques = [masque, Masque_Punk, Masque_GothiqueV2, BlackWhite_Masque, Miles_Masque, Beauf_Masque];
  const combinaisons = [Combinaison_classique, Combinaisons_Punk, Combinaison_Gothique, BlackWhite_Combinaisons, Miles_Combinaison, Beauf_Combinaison];
  const familiers = [Familier_classique, Familier_Punk];
  const armes = [Griffes, Griffes_Verte, Bras_Octopus];

  return (
    <section className="dressing">
      <div className="store">
        <h1 className="title_dressing">Dressing</h1>
        <div className="retour_container">
          <Link to="/" className="link">
            <img className="retour" src={calendrier2} alt="" />
          </Link>
        </div>

        <h3 className="categorie_title">Masques</h3>
        <div className="asset_container">
          {masques.map((item, index) => {
            const isUnlocked = unlockedItems.masques.includes(index);
            return (
              <div key={index} className="asset_wrapper">
                <img
                  className={`img_asset ${
                    selectedAssets.masque === item ? "img_asset_active" : ""
                  } ${!isUnlocked ? "locked" : ""}`}
                  src={item}
                  alt=""
                  onClick={() => isUnlocked && handleSelectAssets("masque", item)}
                />
                {!isUnlocked && (
                  <div className="lock_overlay">🔒</div>
                )}
              </div>
            );
          })}
          <CircleBackslashIcon
            className="backslash"
            onClick={() => handleSelectAssets("masque", null)}
          />
        </div>

        <h3 className="categorie_title">Combinaisons</h3>
        <div className="asset_container">
          {combinaisons.map((item, index) => {
            const isUnlocked = unlockedItems.combinaisons.includes(index);
            return (
              <div key={index} className="asset_wrapper">
                <img
                  className={`img_asset ${
                    selectedAssets.torse === item ? "img_asset_active" : ""
                  } ${!isUnlocked ? "locked" : ""}`}
                  src={item}
                  alt=""
                  onClick={() => isUnlocked && handleSelectAssets("torse", item)}
                />
                {!isUnlocked && (
                  <div className="lock_overlay">🔒</div>
                )}
              </div>
            );
          })}
          <CircleBackslashIcon
            className="backslash"
            onClick={() => handleSelectAssets("torse", null)}
          />
        </div>

        <h3 className="categorie_title">Familiers</h3>
        <div className="asset_container">
          {familiers.map((item, index) => {
            const isUnlocked = unlockedItems.familiers.includes(index);
            return (
              <div key={index} className="asset_wrapper">
                <img
                  className={`img_asset ${
                    selectedAssets.familier === item ? "img_asset_active" : ""
                  } ${!isUnlocked ? "locked" : ""}`}
                  src={item}
                  alt=""
                  onClick={() => isUnlocked && handleSelectAssets("familier", item)}
                />
                {!isUnlocked && (
                  <div className="lock_overlay">🔒</div>
                )}
              </div>
            );
          })}
          <CircleBackslashIcon
            className="backslash"
            onClick={() => handleSelectAssets("familier", null)}
          />
        </div>

        <h3 className="categorie_title">Armes</h3>
        <div className="asset_container">
          {armes.map((item, index) => {
            const isUnlocked = unlockedItems.armes.includes(index);
            return (
              <div key={index} className="asset_wrapper">
                <img
                  className={`img_asset ${
                    selectedAssets.arme === item ? "img_asset_active" : ""
                  } ${!isUnlocked ? "locked" : ""}`}
                  src={item}
                  alt=""
                  onClick={() => isUnlocked && handleSelectAssets("arme", item)}
                />
                {!isUnlocked && (
                  <div className="lock_overlay">🔒</div>
                )}
              </div>
            );
          })}
          <CircleBackslashIcon
            className="backslash"
            onClick={() => handleSelectAssets("arme", null)}
          />
        </div>
      </div>
      
      <div className="model">
        <img className="model_humain" src={spiderman} alt="" />
        <div className="head">
          {chossedItems.masque && <img src={chossedItems.masque} alt="" />}
        </div>
        <div className="torse">
          {chossedItems.torse && <img src={chossedItems.torse} alt="" />}
        </div>
        <div className="familier">
          {chossedItems.familier && <img src={chossedItems.familier} alt="" />}
        </div>
        <div className="armes">
          {chossedItems.arme && <img src={chossedItems.arme} alt="" />}
        </div>
      </div>
      <img className="spider" src={spider} alt="" />
    </section>
  );
}