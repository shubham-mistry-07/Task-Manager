import Team from "../models/Team.js";

export const getTeams = async (req, res) => {
  const teams = await Team.find().populate("members").populate("tasks");
  res.json(teams);
};
