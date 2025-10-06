// // // // src/app.js

// // // import { signIn, getUser } from './auth';
// // // import { getUserFragments } from './api';
// // // async function init() {
// // //   // Get our UI elements
// // //   const userSection = document.querySelector('#user');
// // //   const loginBtn = document.querySelector('#login');

// // //   // Wire up event handlers to deal with login and logout.
// // //   loginBtn.onclick = () => {
// // //     // Sign-in via the Amazon Cognito Hosted UI (requires redirects), see:
// // //     signIn();
// // //   };

// // //   // See if we're signed in (i.e., we'll have a `user` object)
// // //   const user = await getUser();
// // //   if (!user) {
// // //     return;
// // //   }

// // //   async function init() {
  
// // //   const user = await getUser();
  
// // //   // Do an authenticated request to the fragments API server and log the result
// // //   const userFragments = await getUserFragments(user);

// // //   // TODO: later in the course, we will show all the user's fragments in the HTML...
// // // }

// // //   // Update the UI to welcome the user
// // //   userSection.hidden = false;

// // //   // Show the user's username
// // //   userSection.querySelector('.username').innerText = user.username;

// // //   // Disable the Login button
// // //   loginBtn.disabled = true;
// // // }

// // // // Wait for the DOM to be ready, then start the app
// // // addEventListener('DOMContentLoaded', init);



// // // src/app.js
// // import { signIn, signOut, getUser } from './auth';
// // import { getUserFragments } from './api';

// // async function init() {
// //   // Get our UI elements
// //   const userSection = document.querySelector('#user');
// //   const loginBtn = document.querySelector('#login');
// //   const logoutBtn = document.querySelector('#logout');
// //   const fragmentsList = document.querySelector('#fragments');

// //   // Wire up event handlers
// //   loginBtn.onclick = () => signIn();
// //   logoutBtn.onclick = () => signOut();

// //   // See if we're signed in
// //   const user = await getUser();
// //   if (!user) {
// //     // Not logged in: keep login button enabled, hide user section + logout
// //     userSection.hidden = true;
// //     logoutBtn.style.display = 'none';
// //     return;
// //   }

// //   // If logged in, update UI
// //   userSection.hidden = false;
// //   logoutBtn.style.display = 'inline-block';
// //   loginBtn.style.display = 'none'; // hide login once logged in

// //   // Show the user's username
// //   userSection.querySelector('.username').innerText = user.username;

// //   // Fetch user’s fragments
// //   try {
// //     const userFragments = await getUserFragments(user);

// //     // Render them (for now, just dump JSON prettily into a <pre> or <div>)
// //     if (fragmentsList) {
// //       fragmentsList.innerText = JSON.stringify(userFragments, null, 2);
// //     }

// //     console.log('User Fragments:', userFragments);
// //   } catch (err) {
// //     console.error('Failed to fetch fragments:', err);
// //   }
// // }

// // // Wait for the DOM to be ready, then start the app
// // addEventListener('DOMContentLoaded', init);




// // src/app.js
// import { signIn, signOut, getUser } from './auth';
// import { getUserFragments, createUserFragment } from './api';

// async function init() {
//   // Get our UI elements
//   const userSection = document.querySelector('#user');
//   const loginBtn = document.querySelector('#login');
//   const logoutBtn = document.querySelector('#logout');
//   const fragmentsSection = document.querySelector('#fragments');
//   const fragmentInput = document.querySelector('#fragment-input');
//   const createFragmentBtn = document.querySelector('#create-fragment');
//   const fragmentList = document.querySelector('#fragment-list');
//   const fragmentsOutput = document.querySelector('#fragments-output');

//   // Wire up event handlers
//   loginBtn.onclick = () => signIn();
//   logoutBtn.onclick = () => signOut();

//   // See if we're signed in
//   const user = await getUser();
//   if (!user) {
//     userSection.hidden = true;
//     logoutBtn.style.display = 'none';
//     fragmentsSection.hidden = true;
//     fragmentList.hidden = true;
//     return;
//   }

//   // If logged in, update UI
//   userSection.hidden = false;
//   logoutBtn.style.display = 'inline-block';
//   loginBtn.style.display = 'none'; // hide login
//   fragmentsSection.hidden = false;
//   fragmentList.hidden = false;

//   // Show the user's username
//   userSection.querySelector('.username').innerText = user.username;

//   // Handle creating a new fragment
//   createFragmentBtn.onclick = async () => {
//     const content = fragmentInput.value.trim();
//     if (!content) {
//       alert('Please enter some text before creating a fragment.');
//       return;
//     }

//     try {
//       const newFragment = await createUserFragment(user, content);
//       console.log('Created fragment:', newFragment);

//       // Refresh list after creating
//       const userFragments = await getUserFragments(user);
//       renderFragments(userFragments, fragmentsOutput);
//       fragmentInput.value = '';
//     } catch (err) {
//       console.error('Failed to create fragment:', err);
//       alert('Error creating fragment, check console.');
//     }
//   };

//   // Fetch and render fragments
//   try {
//     const userFragments = await getUserFragments(user);
//     renderFragments(userFragments, fragmentsOutput);
//   } catch (err) {
//     console.error('Failed to fetch fragments:', err);
//   }
// }

// function renderFragments(fragments, container) {
//   container.innerHTML = '';
//   if (!fragments || fragments.length === 0) {
//     container.innerHTML = '<li>No fragments found</li>';
//     return;
//   }

//   fragments.forEach((frag) => {
//     const li = document.createElement('li');
//      li.innerHTML = `
//       <strong>ID:</strong> ${frag.id}<br>
//       <strong>Type:</strong> ${frag.type}<br>
//       <strong>Size:</strong> ${frag.size} bytes
//     `;
//     //li.textContent = `${frag.id} (${frag.type})`;
//     container.appendChild(li);
//   });
// }

// // Wait for DOM ready
// addEventListener('DOMContentLoaded', init);




//////////
// src/app.js
import { signIn, signOut, getUser } from './auth';
import { getUserFragments, createUserFragment } from './api';

async function init() {
  // Get our UI elements
  const userSection = document.querySelector('#user');
  const loginBtn = document.querySelector('#login');
  const logoutBtn = document.querySelector('#logout');
  const fragmentsSection = document.querySelector('#fragments');
  const fragmentInput = document.querySelector('#fragment-input');
  const createFragmentBtn = document.querySelector('#create-fragment');
  const fragmentList = document.querySelector('#fragment-list');
  const fragmentsOutput = document.querySelector('#fragments-output');

  // Wire up event handlers
  loginBtn.onclick = () => signIn();
  logoutBtn.onclick = () => signOut();

  // See if we're signed in
  const user = await getUser();
  if (!user) {
    userSection.hidden = true;
    logoutBtn.style.display = 'none';
    fragmentsSection.hidden = true;
    fragmentList.hidden = true;
    return;
  }

  // If logged in, update UI
  userSection.hidden = false;
  logoutBtn.style.display = 'inline-block';
  loginBtn.style.display = 'none'; // hide login
  fragmentsSection.hidden = false;
  fragmentList.hidden = false;

  // Show the user's username
  userSection.querySelector('.username').innerText = user.username;

  // Handle creating a new fragment
  createFragmentBtn.onclick = async () => {
    const content = fragmentInput.value.trim();
    if (!content) {
      alert('Please enter some text before creating a fragment.');
      return;
    }

    try {
      const newFragment = await createUserFragment(user, content);
      console.log('Created fragment:', newFragment);

      // Refresh list after creating
      const { fragments } = await getUserFragments(user);
      renderFragments(fragments, fragmentsOutput);
      fragmentInput.value = '';
    } catch (err) {
      console.error('Failed to create fragment:', err);
      alert('Error creating fragment, check console.');
    }
  };

  // Fetch and render fragments
  try {
    const { fragments } = await getUserFragments(user);
    renderFragments(fragments, fragmentsOutput);
  } catch (err) {
    console.error('Failed to fetch fragments:', err);
  }
}

function renderFragments(fragments, container) {
  container.innerHTML = '';
  if (!fragments || fragments.length === 0) {
    container.innerHTML = '<li>No fragments found</li>';
    return;
  }

  fragments.forEach((frag) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <strong>ID:</strong> ${frag.id}<br>
      <strong>Type:</strong> ${frag.type}<br>
      <strong>Size:</strong> ${frag.size} bytes
    `;
    container.appendChild(li);
  });
}

// Wait for DOM ready
addEventListener('DOMContentLoaded', init);
