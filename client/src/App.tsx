import { BoardHeader } from "./components/BoardHeader/BoardHeader";
import { BoardColumn } from "./components/BoardColumn/BoardColumn";
import { NewCardForm } from "./components/NewCardForm/NewCardForm";
import styles from "./App.module.css";
import { useQuery } from "@tanstack/react-query";
import { fetchCards } from "./api/cards";
import { useBoardFiltersStore } from "./store/boardFiltersStore";

function App() {
  const hideDone = useBoardFiltersStore((state) => state.hideDone);
  const query = useQuery({
    queryKey: ["cards", hideDone],
    queryFn: () => fetchCards(hideDone),
  });

  return (
    <div className={styles.app}>
      <BoardHeader />
      <main className={styles.board}>
        <NewCardForm />
        {query.isLoading ? "Загружаемся" :
        
        <div className={styles.columns}>
          <BoardColumn cards={query.data ?? []}/>
        </div>
        }
      </main>
    </div>
  );
}

export default App;
