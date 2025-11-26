const TASK_API = "http://localhost:5000/api/tasks";

export async function getTasks(token) {
  const res = await fetch(TASK_API, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return res.json();
}

export async function createTask(token, taskData) {
  const res = await fetch(TASK_API, {
    method: "POST",
    headers: { 
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(taskData),
  });

  return res.json();
}
