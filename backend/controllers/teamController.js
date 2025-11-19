import Team from "../models/team.js";

export const addTeam = async (req, res) => {
  try {
    const { name, position, experience, skills, imageUrl } = req.body;

    const member = new Team({
      name,
      position,
      experience,
      skills,
      imageUrl
    });

    const saved = await member.save();
    res.status(201).json({ message: "Team member added", data: saved });

  } catch (err) {
    res.status(500).json({ message: "Error adding team", error: err.message });
  }
};

export const getTeam = async (req, res) => {
  try {
    const team = await Team.find().sort({ createdAt: -1 });
    res.status(200).json(team);
  } catch (err) {
    res.status(500).json({ message: "Error fetching team", error: err.message });
  }
};
