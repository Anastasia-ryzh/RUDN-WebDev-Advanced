import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteCard, toggleCardDone } from "../../api/cards";
import styles from "./BoardCard.module.css";

type BoardCardProps = {
  id: string;
  title: string;
  isDone: boolean;
};

export function BoardCard({ id, title, isDone }: BoardCardProps) {
  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: deleteCard,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cards"] });
    },
    onError: () => {
      alert("Не удалось удалить карточку");
    },
  });

  const doneMutation = useMutation({
    mutationFn: (isDone: boolean) => toggleCardDone(id, isDone),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cards"] });
    },
    onError: () => {
      alert("Не удалось обновить отметку");
    },
  });

  const handleDelete = () => {
    if (window.confirm("Удалить карточку?")) {
      deleteMutation.mutate(id);
    }
  };

  const handleDoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    doneMutation.mutate(e.currentTarget.checked);
  };

  return (
    <div className={isDone ? styles.isDone : styles.card}>
      <span className={styles.title}>{title}</span>
      <div className={styles.footer}>
        <label className={styles.doneRow}>
          <input
            type="checkbox"
            checked={isDone}
            onChange={handleDoneChange}
            disabled={doneMutation.isPending}
          />
          <span>Выполнено</span>
        </label>
        <button
          className={styles.deleteBtn}
          onClick={handleDelete}
          disabled={deleteMutation.isPending}
        >×</button>
      </div>
    </div>
  );
}
