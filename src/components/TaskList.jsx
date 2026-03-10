import { Link } from 'react-router-dom';

const tasks = [
  { id: 1, title: "Water the houseplants", description: "Give the plants a little water and check their leaves." },
  { id: 2, title: "Pick wildflowers", description: "Gather flowers to make a bouquet." },
  { id: 3, title: "Clean up my desktop", description: "Delete old files and organize folders." },
  { id: 4, title: "Feed the birds", description: "Fill the bird feeder with seeds." },
  { id: 5, title: "Read a chapter", description: "Spend a quiet moment with a book." },
];

function TaskList() {
  return (
    <div className="task-list">
      <h1>My Task List</h1>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <Link to={`/task/${task.id}`}>{task.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskList;