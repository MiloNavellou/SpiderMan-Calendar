import React, { useState } from "react";

import bg_perso_game from "../img/bg_perso_game.png";

import "../jeu.css";

import { Link } from "react-router-dom";

export function SpiderGameLauncher({ setShowGame }) {
  const [isGameVisible, setIsGameVisible] = useState(false);
  //const [show, setShow] = useState(true);

  /*const disappear = () => {
    setShow(false);
  };*/

  return (
    <div className="containerStyle" style={containerStyle} id="divtodelete">
      {!isGameVisible ? (
        <div style={menuStyle}>
          <img src={bg_perso_game} className="bg_perso_game" alt="" />

          <h1 style={titleStyle}>PRÊT POUR L'AVENTURE ?</h1>

          <button
            className="btn_jouer"
            style={btnStyle}
            onClick={() => setIsGameVisible(true)}
          >
            GO!
          </button>

          <div className="text_game_container">
            <div>
              <h1>Apprends à tisser tes premières toiles</h1>
              <p>
                Pour devenir Spider-Man, il faut oser…
                <br />
                se jeter dans le vide. Apprends aux côtés de Miles Morales à
                tisser tes premières toiles. À ses débuts, Miles a dû <br />
                affronter le vertige en sautant du haut d’un immeuble. Suis-le,
                Il te montrera comment devenir un Spider-Man.
              </p>
            </div>

            <div className="objectif_container">
              <h1>Objectif</h1>
              <h2>Score: 100</h2>
            </div>
          </div>
        </div>
      ) : (
        <div style={gameWrapperStyle}>
          <button
            style={backBtnStyle}
            onClick={() => {
              // Prefer parent setter to remove the launcher from view
              if (typeof setShowGame === "function") {
                setShowGame(false);
              } else {
                setIsGameVisible(false);
              }
            }}
          >
            QUITTER
          </button>

          <iframe
            src="/Jeu.html"
            title="Spider Hook Game"
            style={iframeStyle}
            frameBorder="0"
          />
        </div>
      )}
    </div>
  );
}

// --- STYLES ---
const containerStyle = {
  // Positionnement fixe par rapport au viewport (fenêtre du navigateur)
  position: "fixed",
  top: 0,
  left: 0,

  // Dimensions forçées
  width: "100vw",
  height: "100vh",

  // Priorité d'affichage (pour passer au-dessus de tout le reste)
  zIndex: 999999999999,

  // Style visuel et centrage

  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  fontFamily: "sans-serif",

  // Optionnel : empêche les interactions avec le reste de la page
  margin: 0,
  padding: 0,
};

const menuStyle = {
  textAlign: "center",
  color: "white",
};

const titleStyle = {
  fontSize: "3rem",
  marginBottom: "30px",
  color: "#E23636",
};

const btnStyle = {
  padding: "20px 50px",
  fontSize: "20px",
  backgroundColor: "#2ecc71",
  color: "white",
  border: "none",
  borderRadius: "50px",
  cursor: "pointer",
  fontWeight: "bold",
  boxShadow: "0 5px 0 #27ae60",
};

const gameWrapperStyle = {
  position: "relative",
  width: "95%",
  height: "90%",
  border: "4px solid #333",
  borderRadius: "20px",
  overflow: "hidden",
};

const iframeStyle = {
  width: "100%",
  height: "100%",
  backgroundColor: "black",
};

const backBtnStyle = {
  position: "absolute",
  top: "10px",
  right: "10px",
  zIndex: 1000,
  padding: "10px 20px",
  backgroundColor: "#c0392b",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
};
