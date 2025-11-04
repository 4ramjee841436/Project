import "./App.css";
import { useForm } from "react-hook-form";

function App() {
  // Initialize React Hook Form
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // Handle form submission
  const onSubmit = (data) => {
    console.log("Form Data:", data);
    alert(`Hello ${data.firstName} ${data.lastName}`);
  };

  return (
    <div className="App">
      <h2>React Hook Form Example</h2>

      {/* handleSubmit automatically handles validation */}
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* First Name */}
        <div>
          <label>First Name:</label>
          <input
            {...register("firstName", { required: "First name is required" })}
            placeholder="Enter your first name"
          />
          {errors.firstName && (
            <p style={{ color: "red" }}>{errors.firstName.message}</p>
          )}
        </div>

        <br />

        {/* Last Name */}
        <div>
          <label>Last Name:</label>
          <input
            {...register("lastName", { required: "Last name is required" })}
            placeholder="Enter your last name"
          />
          {errors.lastName && (
            <p style={{ color: "red" }}>{errors.lastName.message}</p>
          )}
        </div>

        <br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default App;
