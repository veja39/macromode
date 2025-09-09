import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { register } from "../services/auth";

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    age: "",
    heightCm: "",
    weightKg: "",
    gender: "other",
    vegetarian: false,
    allergens: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        age: Number(formData.age),
        heightCm: Number(formData.heightCm),
        weightKg: Number(formData.weightKg),
        gender: formData.gender,
        preferences: {
          vegetarian: formData.vegetarian,
          allergens: formData.allergens
            .split(",")
            .map((a) => a.trim())
            .filter((a) => a.length > 0),
        },
      };

      const data = await register(payload);
      console.log(data);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      navigate("/dashboard");
    } catch (err: any) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto mt-10 bg-white shadow p-6 rounded space-y-4"
    >
      <h2 className="text-2xl font-bold">Register</h2>

      <input
        type="text"
        name="name"
        placeholder="Full Name"
        value={formData.name}
        onChange={handleChange}
        className="border p-2 w-full"
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        className="border p-2 w-full"
        required
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
        className="border p-2 w-full"
        required
      />

      <div className="flex space-x-2">
        <input
          type="number"
          name="age"
          placeholder="Age"
          value={formData.age}
          onChange={handleChange}
          className="border p-2 w-1/3"
        />
        <input
          type="number"
          name="heightCm"
          placeholder="Height (cm)"
          value={formData.heightCm}
          onChange={handleChange}
          className="border p-2 w-1/3"
        />
        <input
          type="number"
          name="weightKg"
          placeholder="Weight (kg)"
          value={formData.weightKg}
          onChange={handleChange}
          className="border p-2 w-1/3"
        />
      </div>

      <select
        name="gender"
        value={formData.gender}
        onChange={handleChange}
        className="border p-2 w-full"
      >
        <option value="other">Other</option>
        <option value="male">Male</option>
        <option value="female">Female</option>
      </select>

      <label className="flex items-center space-x-2">
        <input
          type="checkbox"
          name="vegetarian"
          checked={formData.vegetarian}
          onChange={handleChange}
        />
        <span>Vegetarian</span>
      </label>

      <input
        type="text"
        name="allergens"
        placeholder="Allergens (comma-separated)"
        value={formData.allergens}
        onChange={handleChange}
        className="border p-2 w-full"
      />

      <button
        type="submit"
        className="bg-green-600 text-white w-full py-2 rounded"
      >
        Register
      </button>
    </form>
  );
}
