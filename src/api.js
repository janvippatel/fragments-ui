

//GIT CODE
// src/api.js
const apiUrl = process.env.API_URL || 'http://localhost:8080';
// Get a single fragment's content
// export async function getFragmentContent(user, id) {
//   try {
//     const url = new URL(`/v1/fragments/${id}`, apiUrl);
//     const res = await fetch(url, {
//       headers: user.authorizationHeaders(),
//     });
//     if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);

//     // Check the content type
//     const contentType = res.headers.get('Content-Type') || 'text/plain';

//     if (contentType.includes('application/json')) {
//       return JSON.stringify(await res.json(), null, 2); // formatted JSON
//     } else if (contentType.startsWith('text/')) {
//       return await res.text();
//     } else {
//       return '[Binary content cannot be displayed]';
//     }
//   } catch (err) {
//     console.error('Unable to fetch fragment content', err);
//     throw err;
//   }
// }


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


// Update fragment by ID (text/JSON only)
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

// Update fragment by ID
// export async function updateFragment(user, id, content, type = 'text/plain') {
//   try {
//     const url = new URL(`/v1/fragments/${id}/content`, apiUrl);
//     let body = content;

//     // Handle JSON type
//     if (type === 'application/json') {
//       body = JSON.stringify(JSON.parse(content));
//     }

//     const res = await fetch(url, {
//       method: 'PUT',
//       headers: {
//         ...user.authorizationHeaders(type),
//         'Content-Type': type,
//       },
//       body: body,
//     });
//     console.log('Update response:', res);
//     if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);

//     const data = await res.json();
//     console.log('Fragment updated:', data);
//     return data;
//   } catch (err) {
//     console.error('Unable to update fragment', err);
//     throw err;
//   }
// }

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







// export async function createUserFragment(user, content, type = "text/plain") {
//   console.log("Creating new fragment...");

//   try {
//     const fragmentsUrl = new URL("/v1/fragments", apiUrl);
//     let body = content;

//     // Auto-detect JSON if no type was provided
//     if (type === "application/json") {
//       try {
//         const parsed = JSON.parse(content);
//         body = JSON.stringify(parsed);
//       } catch {
//         throw new Error("Invalid JSON format");
//       }
//     }
//     else if (type === "text/plain") {
//       try {
//         const parsed = JSON.parse(content);
//         type = "application/json";
//         body = JSON.stringify(parsed); // Correct JSON body
//       } catch {
//         // Not JSON → stays text/plain
//       }
//     }

//     const res = await fetch(fragmentsUrl, {
//       method: "POST",
//       headers: {
//         ...user.authorizationHeaders(type),
//         "Content-Type": type,
//       },
//       body: body,
//     });

//     if (!res.ok) {
//       throw new Error(`${res.status} ${res.statusText}`);
//     }

//     const data = await res.json();
//     console.log("Successfully created fragment", data);
//     return data;
//   } catch (err) {
//     console.error("Unable to call POST /v1/fragments", err);
//     throw err;
//   }
// }

export async function createUserFragment(user, content, type) {
  console.log("Creating new fragment...");

  // Detect JSON creation from the textarea
  let body = content;

  // Case 1: Uploading a File / Blob (image, audio, etc.)
  if (content instanceof Blob) {
    body = content; // send raw file bytes
  } 
  // Case 2: JSON text entry
  else if (type === "application/json") {
    try {
      body = JSON.stringify(JSON.parse(content));
    } catch {
      throw new Error("Invalid JSON format");
    }
  }
  // Case 3: Plain text
  else if (type === "text/plain") {
    body = content;
  }

  const url = new URL("/v1/fragments", apiUrl);

  const res = await fetch(url, {
    method: "POST",
    headers: {
      ...user.authorizationHeaders(type),
      "Content-Type": type,
    },
    body,
  });

  console.log("Response:", res);

  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);

  return res.json();
}

