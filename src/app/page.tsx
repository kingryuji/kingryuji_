"use client";

import { useState, useCallback } from "react";
import styles from "./page.module.css";

type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");

  const addTodo = useCallback(() => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setTodos((prev) => [
      ...prev,
      { id: Date.now(), text: trimmed, completed: false },
    ]);
    setInput("");
  }, [input]);

  const toggleTodo = useCallback((id: number) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }, []);

  const deleteTodo = useCallback((id: number) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const remaining = todos.filter((t) => !t.completed).length;

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>ToDoリスト</h1>
          {todos.length > 0 && (
            <p className={styles.counter}>
              残り <span className={styles.count}>{remaining}</span> 件
            </p>
          )}
        </header>

        <div className={styles.inputArea}>
          <input
            className={styles.input}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTodo()}
            placeholder="新しいタスクを入力..."
            maxLength={100}
          />
          <button
            className={styles.addButton}
            onClick={addTodo}
            disabled={!input.trim()}
            aria-label="タスクを追加"
          >
            追加
          </button>
        </div>

        {todos.length === 0 ? (
          <div className={styles.empty}>
            <p className={styles.emptyText}>タスクがありません</p>
            <p className={styles.emptyHint}>上の入力欄からタスクを追加してください</p>
          </div>
        ) : (
          <ul className={styles.list}>
            {todos.map((todo) => (
              <li key={todo.id} className={styles.item}>
                <button
                  className={`${styles.checkbox} ${todo.completed ? styles.checked : ""}`}
                  onClick={() => toggleTodo(todo.id)}
                  aria-label={todo.completed ? "未完了に戻す" : "完了にする"}
                >
                  {todo.completed && (
                    <svg viewBox="0 0 12 10" fill="none" className={styles.checkIcon}>
                      <path
                        d="M1 5l3.5 3.5L11 1"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </button>
                <span className={`${styles.text} ${todo.completed ? styles.completedText : ""}`}>
                  {todo.text}
                </span>
                <button
                  className={styles.deleteButton}
                  onClick={() => deleteTodo(todo.id)}
                  aria-label="タスクを削除"
                >
                  <svg viewBox="0 0 14 14" fill="none" className={styles.deleteIcon}>
                    <path
                      d="M1 1l12 12M13 1L1 13"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
