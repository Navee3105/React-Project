import { useState } from "react";
import Payment from "./Payment";

import leo from "./leo.jpg";
import karuppu from "./karuppu.jpg";
import thaai from "./thaai.jpg";
import withlove from "./withlove.jpg";
import jailer from "./jailer.jpg";
import sirai from "./sirai.jpg";
import lik from "./lik.jpg";
import kgf from "./kgf.jpg";
import hiinana from "./hiinana.jpg";
import jana from "./jana.jpg";
import lubber from "./lubber.jpg";
import dada from "./dada.jpg";

function Homepage({ username, setIsLogin }) {
  const [page, setPage] = useState("home");

  const movies = [
    { name: "Leo", image: leo },
    { name: "Karuppu", image: karuppu },
    { name: "Thaai", image: thaai },
    { name: "With Love", image: withlove },
    { name: "Jailer", image: jailer },
    { name: "Sirai", image: sirai },
    { name: "KGF", image: kgf },
    { name: "Hiinana", image: hiinana },
    { name: "Jana", image: jana },
    { name: "Lubber", image: lubber },
    { name: "Dada", image: dada },
    { name: "LIK", image: lik },
  ];

  return (
    <div className="home-page">
      <nav className="navbar">
        <h1>NETFLIX</h1>

        <ul>
          <li onClick={() => setPage("home")}>Home</li>
          <li onClick={() => setPage("home")}>Movies</li>
          <li onClick={() => setPage("home")}>Tamil Movies</li>
          <li onClick={() => setPage("payment")}>Payment</li>
        </ul>

        <button onClick={() => setIsLogin(false)}>Logout</button>
      </nav>

      {page === "home" && (
        <>
          <div className="banner">
            <div className="banner-content">
              <h2>Welcome, {username}</h2>
              <h1>Tamil Movies</h1>
              <p>Watch unlimited Tamil Movies and TV Shows.</p>
              <button>▶ Watch Now</button>
            </div>
          </div>

          <h2 className="row-title">Trending Tamil Movies</h2>

          <div className="movie-row">
            {movies.map((movie, index) => (
              <div className="movie-card" key={index}>
                <img src={movie.image} alt={movie.name} />
                <h3>{movie.name}</h3>
              </div>
            ))}
          </div>
        </>
      )}

      {page === "payment" && <Payment />}
    </div>
  );
}

export default Homepage;