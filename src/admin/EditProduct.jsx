import { useEffect, useState } from "react";
import api from "../API/axios";
import { useNavigate, useParams } from "react-router-dom";

export default function EditProduct() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
    image: "",
    stock: ""
  });

  const allowedFields = [
    "title",
    "description",
    "price",
    "category",
    "image",
    "stock"
  ];

  const loadProduct = async () => {
    const res = await api.get("/products");
    const product = res.data.find((p) => p._id === id);

    if (product) {
      setForm(product);
    }
  };

  useEffect(() => {
    loadProduct();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await api.put(`/products/update/${id}`, form);

    alert("Product updated successfully");

    navigate("/admin/products");
  };

  return (
    <div className="max-w-lg mx-auto mt-10 bg-white p-6 shadow rounded">

      <h2>Edit product</h2>

      <form onSubmit={handleSubmit} className="space-y-3">
        {
          Object.keys(form).map((key) => {
            if (allowedFields.includes(key)) {
              return (
                <input
                  key={key}
                  name={key}
                  value={form[key]}
                  onChange={handleChange}
                  placeholder={key}
                  className="w-full p-2 border-gray-300 rounded"
                />
              );
            }
          })
        }

        <button
          type="submit"
          className="w-full bg-blue-500 text-white"
        >
          Product update
        </button>
      </form>

    </div>
  );
}