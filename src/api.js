// // src/api.js

// //defaults to localhost:8080 if not set in env
// const apiUrl = process.env.API_URL || 'http://localhost:8080';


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
//   //l1
//   console.log('AUTH HEADERS:', user.authorizationHeaders()); // TEMP DEBUG
//   try {
//     const fragmentsUrl = new URL('/v1/fragments', apiUrl);
//     const res = await fetch(fragmentsUrl, {
//       method: 'POST',
//       headers: {
//         'Authorization': `Bearer ${user.idToken}`,
//         //...user.authorizationHeaders(),
//         'Content-Type': 'text/plain',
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


// src/api.js

// Defaults to localhost:8080 if not set in env
const apiUrl = process.env.API_URL || 'http://localhost:8080';

/**
 * Build authorization headers using the user's ID token
 * @param {Object} user - must have `idToken` property (Cognito ID token)
 */
function buildAuthHeaders(user) {
  if (!user?.idToken) {
    throw new Error('User ID token is missing. Cannot authorize request.');
  }
  return {
    'Authorization': `Bearer ${user.idToken}`,
  };
}

/**
 * Get all fragments for a user
 * @param {Object} user - { idToken }
 */
export async function getUserFragments(user) {
  console.log('Requesting user fragments data...');
  try {
    const fragmentsUrl = new URL('/v1/fragments?expand=1', apiUrl);

    const res = await fetch(fragmentsUrl, {
      headers: buildAuthHeaders(user),
    });

    if (!res.ok) {
      throw new Error(`${res.status} ${res.statusText}`);
    }

    const data = await res.json();
    console.log('Successfully got user fragments data', { data });
    return { fragments: data.fragments || [] };

  } catch (err) {
    console.error('Unable to call GET /v1/fragments', { err });
    return [];
  }
}

/**
 * Create a new fragment for the user
 * @param {Object} user - { idToken }
 * @param {string|Buffer} content
 */
export async function createUserFragment(user, content) {
  console.log('Creating new fragment...');
  console.log('ID TOKEN:', user.idToken); // Debug check

  try {
    const fragmentsUrl = new URL('/v1/fragments', apiUrl);

    const res = await fetch(fragmentsUrl, {
      method: 'POST',
      headers: {
        ...buildAuthHeaders(user),
        'Content-Type': 'text/plain',
      },
      body: content,
    });

    if (!res.ok) {
      throw new Error(`${res.status} ${res.statusText}`);
    }

    const data = await res.json();
    console.log('Successfully created fragment', { data });
    return data;

  } catch (err) {
    console.error('Unable to call POST /v1/fragments', { err });
    throw err;
  }
}
