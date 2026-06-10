import React from "react";
import GameCard from "./GameCard";
import "./App.css";

function App() {
  const gamesData = [
    {
      id: 1,
      title: "The Last of Us Part II",
      developer: "Naughty Dog",
      description:
        "Perjalanan emosional yang penuh dendam dan pengorbanan di dunia pasca-apokaliptik yang brutal dan indah.",
      imageUrl:
        "https://images.unsplash.com/photo-1552820728-8b83bb6b2b0a?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 2,
      title: "Red Dead Redemption 2",
      developer: "Rockstar Games",
      description:
        "Kisah epik tentang Arthur Morgan dan geng Van der Linde yang berjuang bertahan di akhir era Wild West.",
      imageUrl:
        "https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 3,
      title: "God of War Ragnarök",
      developer: "Santa Monica Studio",
      description:
        "Kratos dan Atreus harus melakukan perjalanan ke masing-masing Sembilan Realm untuk mencari jawaban menjelang Ragnarök.",
      imageUrl:
        "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=800",
    },
  ];

  return (
    <div className="app-container">
      <header className="header">
        <h1>Epic Story-Driven Games</h1>
        <p>
          Menjelajahi narasi mendalam yang mendefinisikan ulang dunia gaming.
        </p>
      </header>

      <main className="game-grid">
        {gamesData.map((game) => (
          <GameCard
            key={game.id}
            title={game.title}
            developer={game.developer}
            description={game.description}
            imageUrl={game.imageUrl}
          />
        ))}
      </main>

      <footer className="footer">
        <p>
          Dibuat untuk Praktikum PDW11 | NIM: <strong>20240140186</strong>
        </p>
        <p>&copy; 2026 Story-Driven Showcase</p>
      </footer>
    </div>
  );
}

export default App;
