const TEAM_API = "http://localhost:5000/api/teams";

export async function getTeams(token) {
  const res = await fetch(TEAM_API, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return res.json();
}
