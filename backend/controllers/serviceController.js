import Service from "../models/service.js";

export const addService = async (req, res) => {
  const data = await Service.create(req.body);
  res.json(data);
};

export const getServices = async (req, res) => {
  const data = await Service.find();
  res.json(data);
};
