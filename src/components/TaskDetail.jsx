import { useParams, Link } from 'react-router-dom';

const tasks = [
  { id: 1, title: "Water the houseplants", description: "Give the plants a little water and check their leaves." },
  { id: 2, title: "Pick wildflowers", description: "Gather flowers to make a bouquet." },
  { id: 3, title: "Clean up my desktop", description: "Delete old files and organize folders." },
  { id: 4, title: "Feed the birds", description: "Fill the bird feeder with seeds." },
  { id: 5, title: "Read a chapter", description: "Spend a quiet moment with a book." },
];

function TaskDetail() {
  const { id } = useParams();
  const task = tasks.find((task) => task.id === Number(id));

  if (!task) {
    return (
      <div className="task-detail">
        <h2>Task not found</h2>
        <p>That task ID doesn't exist.</p>
        <Link to="/">← Back to task list</Link>
      </div>
    );
  }

  return (
    <div className="task-detail">
      <h2>{task.title}</h2>
      <p>{task.description}</p>
      <Link to="/">← Back to task list</Link>
    </div>
  );
}

export default TaskDetail;