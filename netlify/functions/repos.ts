export default async (request: Request) => {
  const login = new URL(request.url).searchParams.get("login");

  if (!login) {
    return Response.json(
      { error: "GitHub username saknas" },
      { status: 400 }
    );
  }

  try {
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(login)}/repos`
    );

    if (!response.ok) {
      return Response.json(
        { error: "Kunde inte hämta repositories" },
        { status: response.status }
      );
    }

    const data = await response.json();

    return Response.json(data);
  } catch {
    return Response.json(
      { error: "Ett serverfel inträffade" },
      { status: 500 }
    );
  }
};