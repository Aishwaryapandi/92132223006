export async function Log(stack, level, packageName, message) {
  const logData = {
    stack,
    level,
    package: packageName,
    message,
  };

  try {
    const response = await fetch('http://20.244.56.144/evaluation-service/logs', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJhaXNod2FyeWFwYW5kaTk1OEBnbWFpbC5jb20iLCJleHAiOjE3NTQxMTkzNTUsImlhdCI6MTc1NDExODQ1NSwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6ImQ0YTBlNGFmLTkyY2MtNDZhMi1hOTUyLTY0Zjk1MDI3YTI2MCIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImFpc2h3YXJ5YSBwIiwic3ViIjoiYmJlYjg2NmMtZDIyOC00MGY1LWI5NTctM2UyMWIwMWRjN2FmIn0sImVtYWlsIjoiYWlzaHdhcnlhcGFuZGk5NThAZ21haWwuY29tIiwibmFtZSI6ImFpc2h3YXJ5YSBwIiwicm9sbE5vIjoiOTIxMzIyMjMwMDYiLCJhY2Nlc3NDb2RlIjoickJQZlNTIiwiY2xpZW50SUQiOiJiYmViODY2Yy1kMjI4LTQwZjUtYjk1Ny0zZTIxYjAxZGM3YWYiLCJjbGllbnRTZWNyZXQiOiJ2U3VZYVNuREFXUEJ3emtUIn0.PqnKZXib6V4_tL0Z12Wt6riJphz_J0xzmJa16wI1N8o'
      },
      body: JSON.stringify(logData),
    });

    const result = await response.json();
    console.log("Log Response:", result);
  } catch (error) {
    console.error("Logging Failed:", error);
  }
}
