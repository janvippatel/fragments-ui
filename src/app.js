// src/app.js
import { signIn, signOut, getUser } from './auth';
import { getUserFragments, createUserFragment } from './api';

async function init() {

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
  //console.log('Login button:', loginBtn);

  // See if we're signed in
  const user = await getUser();
  if (!user) {
    //await signIn();
    userSection.hidden = true;
    //loginBtn.style.display = 'inline-block';
    logoutBtn.style.display = 'none';
    fragmentsSection.hidden = true;
    fragmentList.hidden = true;
    return;
  }
//   let user = await getUser();
//   if (!user) {
//   // Dummy user object with no auth (for local backend testing)
//   user = {
//     authorizationHeaders: () => ({ 'Content-Type': 'application/json' }),
//     username: 'Guest'
//   };
// }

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
      <strong>Size:</strong> ${frag.size} bytes <br>
      <strong>Created:</strong> ${frag.created}<br>
      <strong>Updated:</strong> ${frag.updated}
    `;
    container.appendChild(li);
  });
}

// Wait for DOM ready
addEventListener('DOMContentLoaded', init);
