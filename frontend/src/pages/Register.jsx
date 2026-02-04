import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { register, clearError } from "../slices/authSlice";
import Input from "../components/Input";
import Button from "../components/Button";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    image: null,
  });

  const dispatch = useDispatch();
  const { isLoading, error } = useSelector((state) => state.auth);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      image: e.target.files[0],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const data = new FormData();
    data.append("name", formData.name);
    data.append("email", formData.email);
    data.append("password", formData.password);

    if (formData.image) {
      data.append("image", formData.image);
    }

    dispatch(register(data));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-6">
        <h2 className="text-center text-3xl font-bold">Create Account</h2>

        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded">
            {error}
            <button onClick={() => dispatch(clearError())} className="ml-2">
              ✕
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} encType="multipart/form-data">
          <Input
            name="name"
            placeholder="Name"
            onChange={handleChange}
            required
          />
          <Input
            name="email"
            type="email"
            placeholder="Email"
            onChange={handleChange}
            required
          />
          <Input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            required
          />
          <Input
            name="confirmPassword"
            type="password"
            placeholder="Confirm Password"
            onChange={handleChange}
            required
          />

          <input type="file" accept="image/*" onChange={handleImageChange} />

          <Button type="submit" disabled={isLoading}>
            {isLoading ? "Creating..." : "Register"}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Register;
