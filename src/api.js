

//GIT CODE
// src/api.js
const apiUrl = process.env.API_URL || 'http://localhost:8080';

export async function getUserFragments(user) {
  console.log('Requesting user fragments data...');
  try {
    const fragmentsUrl = new URL('/v1/fragments?expand=1', apiUrl);
    const res = await fetch(fragmentsUrl, {
      headers: user.authorizationHeaders(),
    });
    if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
    const data = await res.json();
    console.log('Successfully got user fragments data', data);
    return { fragments: data.fragments || [] };
  } catch (err) {
    console.error('Unable to call GET /v1/fragments', err);
    return [];
  }
}






export async function createUserFragment(user, content, type = "text/plain") {
  console.log("Creating new fragment...");

  try {
    const fragmentsUrl = new URL("/v1/fragments", apiUrl);
    let body = content;

    // Auto-detect JSON if no type was provided
    if (type === "application/json") {
      try {
        const parsed = JSON.parse(content);
        body = JSON.stringify(parsed);
      } catch {
        throw new Error("Invalid JSON format");
      }
    }
    else if (type === "text/plain") {
      try {
        const parsed = JSON.parse(content);
        type = "application/json";
        body = JSON.stringify(parsed); // Correct JSON body
      } catch {
        // Not JSON → stays text/plain
      }
    }

    const res = await fetch(fragmentsUrl, {
      method: "POST",
      headers: {
        ...user.authorizationHeaders(type),
        "Content-Type": type,
      },
      body: body,
    });

    if (!res.ok) {
      throw new Error(`${res.status} ${res.statusText}`);
    }

    const data = await res.json();
    console.log("Successfully created fragment", data);
    return data;
  } catch (err) {
    console.error("Unable to call POST /v1/fragments", err);
    throw err;
  }
}