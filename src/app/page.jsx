
"use client";
import { useState, useEffect, useRef } from "react";
import "./globals.css";

export default function Page() {
  const name1 = "Kauan";
  const name2 = "Alice";

 
  const deterministicScore = (a, b) => {
    const s = [...(a + b)].reduce((acc, ch, i) => acc + ch.charCodeAt(0) * (i + 1), 0);
    return (s % 100) + 1;
  };

  
  const [score, setScore] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
   
    if (score === 100 && audioRef.current) {
      try {
        audioRef.current.currentTime = 0;
        audioRef.current.volume = 0.8;
        audioRef.current.play().catch(() => {});
      } catch (e) {}
    }
  }, [score]);

  const recalculate = () => {
    setScore((prev) => {
      const next = Math.min(100, prev + 7);


      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), next === 100 ? 3000 : 1200);

    
      if (next === 100 && audioRef.current) {
        try {
          audioRef.current.currentTime = 0;
          audioRef.current.volume = 0.8;
          audioRef.current.play().catch(() => {});
        } catch (e) {}
      }

      return next;
    });
  };

  const heartCount = Math.max(1, Math.min(15, Math.ceil(score / 7)));

  return (
    <main className="page">
      <div className="card">
        <h1 className="title">Meu Amor ❤️</h1>
        <img src="/kauan-alice.jpg" alt="Kauan e Alice" className="photo" />

        <div className="couple">
          <div className="name-block">
            <img src="/kauan.jpg" alt="Kauan" className="avatar-img" />
            <div className="name">Kauan</div>
          </div>

          <div className="heart-big" aria-hidden>
            ❤️
          </div>

          <div className="name-block">
            <img src="/alice.jpg" alt="Alice" className="avatar-img" />
            <div className="name">Alice</div>
          </div>
        </div>

        <div className="result">
          <div className="score">{score}%</div>
          <div className="meter">
            <div className="meter-fill" style={{ width: `${score}%` }} />
          </div>
          <div className="hearts-row" aria-hidden>
            {Array.from({ length: heartCount }).map((_, i) => (
              <span key={i} className="mini-heart" style={{ animationDelay: `${i * 80}ms` }}>
                ❤️
              </span>
            ))}
          </div>
        </div>

        <p className="message">
          {score > 80
            ? "Entre risadas e brigas bobas, a gente foi virando um só 😍"
            : score > 60
            ? "A rotina ficou bonita desde que você entrou nela"
            : score > 40
            ? "Naquele dia, sem perceber, comecei a te amar... ❤️"
            : "Quando eu toquei na sua mão pela primeira vez, senti que o tempo parou"}
        </p>

        <div className="actions">
          {score === 100 && (
            <div className="heart-rain">
              {Array.from({ length: 40 }).map((_, i) => (
                <span
                  key={i}
                  className="falling-heart"
                  style={{
                    left: `${Math.random() * 100}%`,
                    animationDelay: `${(Math.random() * 2).toFixed(2)}s`,
                    fontSize: `${12 + Math.random() * 20}px`,
                  }}
                >
                  ❤️
                </span>
              ))}
            </div>
          )}

          <button className="btn" onClick={recalculate}>
            Calcular novamente
          </button>
          <a
            className="btn btn-outline"
            href={`https://wa.me/?text=${encodeURIComponent(`Kauan ❤️ Alice — compatibilidade: ${score}% 😍`)}`}
            target="_blank"
            rel="noreferrer"
          >
            Compartilhar
          </a>
        </div>

        {showConfetti && <div className="confetti" />}
      </div>

      <footer className="footer">Feito com ❤️ — Kauan & Alice</footer>
      <audio ref={audioRef} src="/love.mp3" preload="auto" />
    </main>
  );
}
