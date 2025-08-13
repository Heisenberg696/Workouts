import axios from "axios";
import { useWorkoutsContext } from "../hooks/useWorkoutsContext";
import { useAuthContext } from "../hooks/useAuthContext";

const WorkoutDetails = ({ workout }) => {
  const { dispatch } = useWorkoutsContext();
  const { user } = useAuthContext();

  const handleClick = async () => {
    if (!user) {
      return;
    }
    try {
      const response = await axios.delete(`/api/workouts/${workout._id}`, {
        headers: { Authorization: `Bearer ${user.token}` },
      });

      if (response.status === 200) {
        dispatch({ type: "DELETE_WORKOUT", payload: response.data });
      }
    } catch (error) {
      console.error("Failed to delete workout:", error);
      // Optionally show user feedback
      // alert("Failed to delete workout. Please try again.");
    }
  };

  return (
    <div className="workout-details">
      <h4>{workout.title}</h4>
      <p>
        <strong>Load (kg): </strong>
        {workout.load}
      </p>
      <p>
        <strong>Number of reps: </strong>
        {workout.reps}
      </p>
      <p>{workout.createdAt}</p>
      <span className="material-symbols-outlined" onClick={handleClick}>
        Delete
      </span>
    </div>
  );
};

export default WorkoutDetails;
