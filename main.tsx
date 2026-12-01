import "./style.css";
import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";

function useSaved<T>(name: string, initial: T) {
  const [state, set] = useState<T>(
    () => JSON.parse(localStorage.getItem(name) || "null") ?? initial,
  );
  useEffect(
    () => localStorage.setItem(name, JSON.stringify(state)),
    [name, state],
  );
  return [state, set] as const;
}
function money(amount: number) {
  return amount.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
function App() {
  const [comments, set] = useSaved<{ text: string; likes: number }[]>(
    "feedback",
    [],
  );

  return (
    <>
      <header>
        <b>◈　Ignite Feed</b>
        
      </header>
      <h1>Diário de código</h1>
      <article>
        <small>Equipe • Hoje</small>
        <h2>Primeiro deploy</h2>
        <p>
          Terminamos a primeira versão da plataforma. O que você gostaria de ver
          na próxima entrega?
        </p>
      </article>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const text = String(new FormData(e.currentTarget).get("body")).trim();
          if (text) {
            set([{ text, likes: 0 }, ...comments]);
            e.currentTarget.reset();
          }
        }}
      >
        <label>
          Seu feedback
          <textarea required name="body" />
        </label>
        <button>Publicar</button>
      </form>
      {comments.map((x, i) => (
        <article key={i}>
          <p>{x.text}</p>
          <nav>
            <button
              onClick={() =>
                set(
                  comments.map((c) =>
                    c === x ? { ...x, likes: c.likes + 1 } : c,
                  ),
                )
              }
            >
              Aplaudir · {x.likes}
            </button>
            <button onClick={() => set(comments.filter((c) => c !== x))}>
              Excluir
            </button>
          </nav>
        </article>
      ))}
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
