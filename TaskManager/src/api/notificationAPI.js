const NOTIF_API = "http://localhost:5000/api/notifications";

export async function getNotifications(token) {
  const res = await fetch(NOTIF_API, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return res.json();
}
