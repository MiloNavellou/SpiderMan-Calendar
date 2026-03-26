import bg_final from "../img/bg_final.png";
import dressing from "../img/dressing.png";
import banner from "../img/banner.png";
import { Link } from "react-router-dom";
import "../calendar.css";

import { SpiderGameLauncher, Timer } from "../index.js";

import masque from "../../dressing/img/asset/Masque_classique.png";
import Masque_Punk from "../../dressing/img/asset/Masque_Punk.png";
import Masque_GothiqueV2 from "../../dressing/img/asset/Masque_Gothique_noPic.png";
import BlackWhite_Masque from "../../dressing/img/asset/BlackWhite_Masque.png";
import Miles_Masque from "../../dressing/img/asset/Miles_Masque.png";
import Beauf_Masque from "../../dressing/img/asset/Beauf_Masque.png";

import Combinaison_classique from "../../dressing/img/asset/Combinaison_classique.png";
import Combinaisons_Punk from "../../dressing/img/asset/Combinaisons_Punk.png";
import Combinaison_Gothique from "../../dressing/img/asset/Combinaison_Gothique.png";
import BlackWhite_Combinaisons from "../../dressing/img/asset/BlackWhite_Combinaisons.png";
import Miles_Combinaison from "../../dressing/img/asset/Miles_Combinaison.png";
import Beauf_Combinaison from "../../dressing/img/asset/Beauf_Combinaison.png";

import Familier_classique from "../../dressing/img/asset/Gemini_Generated_Image_jdu632jdu632jdu6-removebg-preview 1.png";
import Familier_Punk from "../../dressing/img/asset/Gemini_Generated_Image_iy80e0iy80e0iy80-removebg-preview 1.png";

import Griffes from "../../dressing/img/asset/Griffes.png";
import Griffes_Verte from "../../dressing/img/asset/Griffes_Verte.png";
import Bras_Octopus from "../../dressing/img/asset/Bras_Octopus.png";

import cross from "../img/cross.png";

import { $openDays, $unlockedItems } from "../../store/index.js";
import { useState } from "react";

export function Calendar() {
  const [boosterDay, setBoosterDay] = useState(null);
  const [showGame, setShowGame] = useState(false);

  // Définir tous les items disponibles
  const allItems = {
    masques: [
      { id: 0, image: masque, name: "Masque Classique" },
      { id: 1, image: Masque_Punk, name: "Masque Punk" },
      { id: 2, image: Masque_GothiqueV2, name: "Masque Gothique" },
      { id: 3, image: BlackWhite_Masque, name: "Masque Black & White" },
      { id: 4, image: Miles_Masque, name: "Masque Miles" },
      { id: 5, image: Beauf_Masque, name: "Masque Beauf" },
    ],
    combinaisons: [
      { id: 0, image: Combinaison_classique, name: "Combinaison Classique" },
      { id: 1, image: Combinaisons_Punk, name: "Combinaison Punk" },
      { id: 2, image: Combinaison_Gothique, name: "Combinaison Gothique" },
      {
        id: 3,
        image: BlackWhite_Combinaisons,
        name: "Combinaison Black & White",
      },
      { id: 4, image: Miles_Combinaison, name: "Combinaison Miles" },
      { id: 5, image: Beauf_Combinaison, name: "Combinaison Beauf" },
    ],
    familiers: [
      { id: 0, image: Familier_classique, name: "Familier Classique" },
      { id: 1, image: Familier_Punk, name: "Familier Punk" },
    ],
    armes: [
      { id: 0, image: Griffes, name: "Griffes" },
      { id: 1, image: Griffes_Verte, name: "Griffes Vertes" },
      { id: 2, image: Bras_Octopus, name: "Bras Octopus" },
    ],
  };

  const getRandomUnlockedItem = () => {
    const unlockedItems = $unlockedItems.get();

    // Créer un tableau de tous les items non débloqués
    const lockedItems = [];

    Object.keys(allItems).forEach((category) => {
      allItems[category].forEach((item) => {
        if (!unlockedItems[category].includes(item.id)) {
          lockedItems.push({ category, ...item });
        }
      });
    });

    // Si tous les items sont débloqués
    if (lockedItems.length === 0) {
      return null;
    }

    // Sélectionner un item aléatoire
    const randomIndex = Math.floor(Math.random() * lockedItems.length);
    return lockedItems[randomIndex];
  };

  const handleOpenDay = (num) => {
    const openDays = $openDays.get();

    // Vérifier si le jour peut être ouvert
    if (num === 1 || openDays[num - 1] === true) {
      // Si le jour n'est pas déjà ouvert
      if (!openDays[num]) {
        // Débloquer un item aléatoire
        const unlockedItem = getRandomUnlockedItem();

        if (unlockedItem) {
          const currentUnlocked = $unlockedItems.get();
          $unlockedItems.set({
            ...currentUnlocked,
            [unlockedItem.category]: [
              ...currentUnlocked[unlockedItem.category],
              unlockedItem.id,
            ],
          });

          // Marquer le jour comme ouvert
          $openDays.set({
            ...openDays,
            [num]: true,
          });

          // Afficher le booster avec l'item débloqué
          setBoosterDay({ num, item: unlockedItem });
          // n'ouvrir le jeu que pour la case 3
          if (num === 3) {
            setShowGame(true);
          }
        }
      } else {
        // Si déjà ouvert, ouvrir le jeu seulement si c'est la case 3, sinon afficher un message
        if (num === 3) {
          setShowGame(true);
        } else {
          alert("Cette case est déjà ouverte !");
        }
      }
    } else {
      alert("Vous devez ouvrir les cases précédentes d'abord !");
    }
  };

  return (
    <div>
      {showGame && <SpiderGameLauncher setShowGame={setShowGame} />}
      <div className="btn_dressing_container">
        <Link to="/dressing">
          <img className="todressgin" src={dressing} alt="" />
        </Link>
      </div>
      <div className="banner_container">
        <img src={banner} alt="" />
        <h2 className="introduction_title">Into The Chrismas-verse</h2>
        <Timer/>
      </div>
      <div className="case_container">
        {[...Array(17)].map((_, i) => (
          <div
            key={i + 1}
            className={`case ${$openDays.get()[i + 1] ? "opened" : ""}`}
            id={`case_${i + 1}`}
            onClick={() => handleOpenDay(i + 1)}
          >
            {i + 1}
          </div>
        ))}
      </div>
      <img src={bg_final} alt="" className="house" />

      {boosterDay && (
        <div className="booster_overlay">
          <div className="booster">
            <img
              onClick={() => setBoosterDay(null)}
              src={cross}
              alt=""
              className="cross"
            />
            <div className="info_item_container">
              <img
                src={boosterDay.item.image}
                alt={boosterDay.item.name}
                className="obj"
              />
              <h3>Nouvel item</h3>
              <h2>{boosterDay.item.name}</h2>

              <Link to="/dressing" className="link_to_dressing">
                <div className="div_to_dressing">Dressing</div>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
