import { createPortal } from "react-dom";
import type { Habit } from "../../types/types";
import { useEffect, type Dispatch, type SetStateAction } from "react";

interface HabitModalProps {
  habit: Habit;
  closeModal: Dispatch<SetStateAction<boolean>>;
}

export default function HabitModal({ habit, closeModal }: HabitModalProps) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal(false);
    };

    window.addEventListener("keydown", handleEsc);

    return () => {
      window.removeEventListener("keydown", handleEsc);
    };
  }, [closeModal]);

  return createPortal(
    <div className="backdrop" onClick={() => closeModal(false)}>
      <div className="modal">
        <h3 className="modal-title">{habit.title}</h3>
        <p className="notes-title">{habit.description}</p>
        <p className="notes-title">Frequency: {habit.frequency}</p>
        <span>{habit.completed ? "Completed" : "Not Completed"}</span>
      </div>
    </div>,
    document.body,
  );
}
