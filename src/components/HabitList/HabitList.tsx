import { useEffect, useState } from "react";
import { fetchTodos } from "../../services/fetchTodos";
import HabitItem from "./HabitItem/HabitItem";
import type { Habit } from "../../types/types";
import { mapTodoToHabit } from "../../mappers/todoMapper";

export default function HabitList() {
  const [list, setList] = useState<Habit[]>([]);
  const [modalIsOpen, setModalIsOpen] = useState<boolean>(false);

  useEffect(() => {
    fetchTodos().then((res) => {
      const mapped = mapTodoToHabit(res);
      setList(mapped);
    });
  }, []);
  return (
    <ul className="note-list">
      {list &&
        list.map((item) => (
          <HabitItem
            habit={item}
            key={item.id}
            isOpen={modalIsOpen}
            openModal={setModalIsOpen}
          />
        ))}
    </ul>
  );
}
