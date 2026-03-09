import { useId } from "react";
import { fetchTodos } from "../../services/fetchTodos";

export default function HabitForm() {
  const id = useId();

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    const data = await fetchTodos();
    console.log(data);
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label htmlFor={`${id}-title`}>Title:</label>
      <input type="text" id={`${id}-title`} name="title" className="input" />

      <label htmlFor={`${id}-description`}>Description:</label>
      <textarea
        rows={4}
        id={`${id}-description`}
        name="description"
        className="textarea"
      />

      <label>Frequency:</label>
      <label>
        <input type="radio" name="frequency" value="daily" />
        Daily
      </label>
      <label>
        <input type="radio" name="frequency" value="weekly" />
        Weekly
      </label>

      <button type="submit" className="button">
        Create Habit
      </button>
    </form>
  );
}
