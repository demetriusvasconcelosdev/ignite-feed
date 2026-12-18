import * as domain from "../domain/feedback";
import { useSaved } from "./useSaved";
import { browserStorage } from "../infrastructure/browserStorage";
export function App() {
  const [comments, set] = useSaved<{ text: string; likes: number }[]>(
    browserStorage,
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
                set(comments.map((c) => (c === x ? domain.applaud(x) : c)))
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
