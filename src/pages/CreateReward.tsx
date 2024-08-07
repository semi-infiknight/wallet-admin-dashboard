import React, { useState } from "react";

const CreateReward = () => {
  const initialFormState = {
    name: "",
    description: "",
    isActive: false,
    links: [],
    expiry: 0,
    expiryDate: "",
    expiryTime: "",
    burnEXP: "",
    tokenAddress: "",
    tokenAmount: "",
    chain: "",
    identifier: "",
  };

  const apiUrl = import.meta.env.VITE_API_URL;

  const [formData, setFormData] = useState(initialFormState);

  const handleChange = (e: any) => {
    const { name, value, type, checked } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleLinksChange = (e: any) => {
    const links = e.target.value.split(",").map((link: string) => link.trim());

    setFormData((prevData) => ({ ...prevData, links }));
  };

  const handleExpiryChange = (e: any) => {
    const { name, value } = e.target;

    setFormData((prevData) => {
      const newData = { ...prevData, [name]: value };

      // If both date and time are set, calculate the timestamp
      if (newData.expiryDate && newData.expiryTime) {
        const dateTime = new Date(
          `${newData.expiryDate}T${newData.expiryTime}`,
        );

        newData.expiry = dateTime.getTime() / 1000; // Convert to Unix timestamp (seconds)
      }

      return newData;
    });
  };

  const createNewReward = async () => {
    const response = await fetch(`${apiUrl}/reward`, {
      method: "POST",
      headers: {
        address: "0x2723a2756ecb99b3b50f239782876fb595728ac0",
      },
      body: JSON.stringify(formData),
    });

    if (response.ok) {
      // alert("Reward created successfully!");
    } else {
      // alert("Error creating reward");,
    }
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    // console.log(formData);
    await createNewReward();
    // setFormData(initialFormState);
  };

  return (
    <div className="w-full max-h-full flex justify-center overflow-y-scroll ">
      <div className="bg-white h-fit w-full border max-w-[500px] rounded-xl my-[4%] p-4 ">
        <h2 className="text-2xl font-bold mb-4">Create Reward</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block mb-2">Name:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-2 border rounded"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block mb-2">Description:</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full p-2 border rounded"
              required
            />
          </div>
          <div className="mb-4">
            <label className="flex items-center">
              <input
                type="checkbox"
                name="isActive"
                checked={formData.isActive}
                onChange={handleChange}
                className="mr-2"
              />
              Is Active
            </label>
          </div>
          <div className="mb-4">
            <label className="block mb-2">Links (comma-separated):</label>
            <input
              type="text"
              name="links"
              value={formData.links.join(", ")}
              onChange={handleLinksChange}
              className="w-full p-2 border rounded"
            />
          </div>
          <div className="mb-4">
            <label className="block mb-2">Expiry Date:</label>
            <input
              type="date"
              name="expiryDate"
              value={formData.expiryDate}
              onChange={handleExpiryChange}
              className="w-full p-2 border rounded"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block mb-2">Expiry Time:</label>
            <input
              type="time"
              name="expiryTime"
              value={formData.expiryTime}
              onChange={handleExpiryChange}
              className="w-full p-2 border rounded"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block mb-2">Burn EXP:</label>
            <input
              type="number"
              name="burnEXP"
              value={formData.burnEXP}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            />
          </div>
          <div className="mb-4">
            <label className="block mb-2">Token Address:</label>
            <input
              type="text"
              name="tokenAddress"
              value={formData.tokenAddress}
              onChange={handleChange}
              className="w-full p-2 border rounded"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block mb-2">Token Amount:</label>
            <input
              type="text"
              name="tokenAmount"
              value={formData.tokenAmount}
              onChange={handleChange}
              className="w-full p-2 border rounded"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block mb-2">Chain:</label>
            <input
              type="text"
              name="chain"
              value={formData.chain}
              onChange={handleChange}
              className="w-full p-2 border rounded"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block mb-2">identifier:</label>
            <input
              type="text"
              name="identifier"
              value={formData.identifier}
              onChange={handleChange}
              className="w-full p-2 border rounded"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
          >
            Create Reward
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateReward;
