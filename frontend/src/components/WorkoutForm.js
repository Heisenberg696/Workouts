import { useState } from "react";
import axios from "axios";
import { useWorkoutsContext } from "../hooks/useWorkoutsContext";
import { useAuthContext } from "../hooks/useAuthContext";

const WorkoutForm = () => {
  const [title, setTitle] = useState("");
  const [load, setLoad] = useState("");
  const [reps, setReps] = useState("");
  const [error, setError] = useState(null);

  const { dispatch } = useWorkoutsContext();
  const { user } = useAuthContext();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      setError("You must be loggged in");
      return;
    }
    const workout = { title, load, reps };

    try {
      const response = await axios.post("/api/workouts", workout, {
        headers: { Authorization: `Bearer ${user.token}` },
      });

      if (response.status === 200 || response.status === 201) {
        setError(null);
        setTitle("");
        setLoad("");
        setReps("");
        console.log("new workout added:", response.data);
        dispatch({ type: "CREATE_WORKOUT", payload: response.data });
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  return (
    <form className="create" onSubmit={handleSubmit}>
      <h3>Add a new Workout</h3>
      <label>Create title</label>
      <input
        type="text"
        onChange={(e) => setTitle(e.target.value)}
        value={title}
      />
      <label>Loads (in kg)</label>
      <input
        type="text"
        onChange={(e) => setLoad(e.target.value)}
        value={load}
      />
      <label>Number of reps</label>
      <input
        type="text"
        onChange={(e) => setReps(e.target.value)}
        value={reps}
      />
      <button style={{ color: "white", backgroundColor: "blue" }}>
        Submit
      </button>
      {error && <div className="error">{error}</div>}
    </form>
  );
};

export default WorkoutForm;
