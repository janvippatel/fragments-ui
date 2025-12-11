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


export async function updateFragment(user, id, content, type = 'text/plain') {
  try {
    // Correct endpoint (remove /content)
    const url = new URL(`/v1/fragments/${id}`, apiUrl);

    let body = content;

    // Handle JSON type
    if (type === 'application/json') {
      // Ensure valid JSON string
      body = JSON.stringify(JSON.parse(content));
    }

    const res = await fetch(url, {
      method: 'PUT',
      headers: {
        ...user.authorizationHeaders(type),
        'Content-Type': type, // must match existing fragment type
      },
      body,
    });

    console.log('Update response:', res);

    if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);

    const data = await res.json();
    console.log('Fragment updated:', data);
    return data;
  } catch (err) {
    console.error('Unable to update fragment', err);
    throw err;
  }
}


// Delete fragment by ID
export async function deleteFragment(user, id) {
  try {
    const url = new URL(`/v1/fragments/${id}`, apiUrl);
    const res = await fetch(url, {
      method: 'DELETE',
      headers: user.authorizationHeaders(),
    });

    if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);

    console.log('Fragment deleted:', id);
    return true;
  } catch (err) {
    console.error('Unable to delete fragment', err);
    throw err;
  }
}


//  * View (fetch) a single fragment’s content
//  */
export async function viewUserFragment(user, id) {
  console.log(`Viewing fragment ${id}`);

  try {
    const url = new URL(`/v1/fragments/${id}`, apiUrl);

    const res = await fetch(url, {
      method: "GET",
      headers: user.authorizationHeaders(),
    });

    if (!res.ok) {
      const txt = await res.text();
      throw new Error(`${res.status} ${res.statusText} - ${txt}`);
    }

    const contentType = res.headers.get("Content-Type") || "";
    let data;

    if (contentType.startsWith("image/")) {
      data = await res.blob();           // Image
    } else if (contentType === "application/json") {
      data = await res.json();           // JSON
    } else {
      data = await res.text();           // Text
    }

    return { data, type: contentType };
  } catch (err) {
    console.error("Unable to view fragment:", err);
    throw err;
  }
}




export async function createUserFragment(user, content, type) {
  console.log("Creating new fragment...");
  console.log("Content-Type header you are sending:", type);

  let body;

  // If this is a File from <input type="file">
  if (content instanceof File) {
    console.log("Detected File:", content);
    body = content; // send raw bytes
  }
  // If this is a Blob already
  else if (content instanceof Blob) {
    console.log("Detected Blob");
    body = content;
  }
  // JSON text
  else if (type === "application/json") {
    body = JSON.stringify(JSON.parse(content));
  }
  // Plain text / HTML / Markdown
  else {
    body = content;
  }

  const url = new URL("/v1/fragments", apiUrl);

  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: user.authorizationHeaders(type).Authorization,
      "Content-Type": type,
    },
    body: body,
  });

  console.log("Response:", res);

  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);

  return res.json();
}











