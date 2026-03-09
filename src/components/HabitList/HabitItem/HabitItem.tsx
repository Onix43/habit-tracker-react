import type { Dispatch, SetStateAction } from "react";
import type { Habit } from "../../../types/types";
import HabitModal from "../../HabitModal/HabitModal";

interface HabitItemProps {
  habit: Habit;
  openModal: Dispatch<SetStateAction<boolean>>;
  isOpen: boolean;
}

export default function HabitItem({
  habit,
  openModal,
  isOpen,
}: HabitItemProps) {
  return (
    <div>
      <li className="note" onClick={() => openModal(true)}>
        <h2 className="notes-header">{habit.title}</h2>
      </li>
      {isOpen && <HabitModal habit={habit} closeModal={openModal} />}
    </div>
  );
}
