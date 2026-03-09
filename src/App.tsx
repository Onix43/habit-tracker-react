import HabitForm from "./components/HabitForm/HabitForm";
import HabitList from "./components/HabitList/HabitList";

function App() {
  return (
    <main className="app">
      <h1 className="title">Habit Tracker</h1>
      <HabitForm />
      <HabitList />
    </main>
  );
}

export default App;
