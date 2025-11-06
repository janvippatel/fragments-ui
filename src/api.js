// // src/api.js

// //defaults to localhost:8080 if not set in env
// const apiUrl = process.env.API_URL || 'http://localhost:8080';
// //const apiUrl = process.env.API_URL || 'http://host.docker.internal:8080';


// export async function getUserFragments(user) {
//   console.log('Requesting user fragments data...');
//   try {
//     const fragmentsUrl = new URL('/v1/fragments?expand=1', apiUrl);
//     const res = await fetch(fragmentsUrl, {
//       headers: user.authorizationHeaders(),
//     });
//     if (!res.ok) {
//       throw new Error(`${res.status} ${res.statusText}`);
//     }
//     const data = await res.json();
//     console.log('Successfully got user fragments data', { data });
//     return { fragments: data.fragments || [] };
  
//   } catch (err) {
//     console.error('Unable to call GET /v1/fragments', { err });
//     return [];
//   }
// }

// export async function createUserFragment(user, content) {
//   console.log('Creating new fragment...');
//   try {
//     const fragmentsUrl = new URL('/v1/fragments', apiUrl);
//     const res = await fetch(fragmentsUrl, {
//       method: 'POST',
//       headers: {
//         ...user.authorizationHeaders(),
//         'Content-Type': 'dynamic',
//       },
//       body: content,
//     });

//     if (!res.ok) {
//       throw new Error(`${res.status} ${res.statusText}`);
//     }

//     const data = await res.json();
//     console.log('Successfully created fragment', { data });
//     return data;
//   } catch (err) {
//     console.error('Unable to call POST /v1/fragments', { err });
//     throw err;
//   }
// }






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

// export async function createUserFragment(user, content) {
//   console.log('Creating new fragment...');
//   try {
//     const fragmentsUrl = new URL('/v1/fragments', apiUrl);
//     const res = await fetch(fragmentsUrl, {
//       method: 'POST',
//       headers: {
//         ...user.authorizationHeaders(),
//         'Content-Type': 'application/json',  // fix here
//       },
//       body:  JSON.stringify({
//         type: 'text/plain',
//         content: content, // if JSON: JSON.stringify(content)
//     }),
//   });

//     if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);

//     const data = await res.json();
//     console.log('Successfully created fragment', data);
//     return data;
//   } catch (err) {
//     console.error('Unable to call POST /v1/fragments', err);
//     throw err;
//   }
// }


export async function createUserFragment(user, content) {
  console.log('Creating new fragment...');

  try {
    const fragmentsUrl = new URL('/v1/fragments', apiUrl);

    // Detect JSON input
    let type = 'text/plain';
    let parsedContent = content;

    try {
      JSON.parse(content);
      type = 'application/json';
    } catch (e) {
      // Not JSON — keep as text/plain
    }

    const res = await fetch(fragmentsUrl, {
      method: 'POST',
      headers: {
        ...user.authorizationHeaders(),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        type,
        content: parsedContent,
      }),
    });

    if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);

    const data = await res.json();
    console.log('✅ Successfully created fragment', data);
    return data;
  } catch (err) {
    console.error(' Unable to call POST /v1/fragments', err);
    throw err;
  }
}
