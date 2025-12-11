// src/app.js
import { signIn, signOut, getUser } from './auth';
import { getUserFragments, createUserFragment, updateFragment, deleteFragment,viewUserFragment } from './api';

async function init() {
  const fragmentType = document.querySelector('#fragment-type');
  const userSection = document.querySelector('#user');
  const loginBtn = document.querySelector('#login');
  const logoutBtn = document.querySelector('#logout');
  const fragmentsSection = document.querySelector('#fragments');
  const fragmentInput = document.querySelector('#fragment-input'); // for text input
  const createFragmentBtn = document.querySelector('#create-fragment');
  const fragmentFileInput = document.querySelector('#fragment-file'); // for file input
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
  loginBtn.style.display = 'none';
  fragmentsSection.hidden = false;
  fragmentList.hidden = false;

  userSection.querySelector('.username').innerText = user.username;

  // Handle creating a new fragment
  createFragmentBtn.onclick = async () => {
    const type = fragmentType.value;
    let body;

    // Handle image/file fragment
    if (type.startsWith('image/')) {
      if (!fragmentFileInput.files || fragmentFileInput.files.length === 0) {
        alert('Please select a file before creating a fragment.');
        return;
      }
      body = await fragmentFileInput.files[0].arrayBuffer(); // read file as ArrayBuffer
    } else {
      // Handle text-based fragment
      const content = fragmentInput.value.trim();
      if (!content) {
        alert('Please enter some text before creating a fragment.');
        return;
      }
      body = content;
    }

    try {
      const newFragment = await createUserFragment(user, body, type);
      console.log('Created fragment:', newFragment);

      // Refresh list after creating
      const { fragments } = await getUserFragments(user);
      renderFragments(fragments, fragmentsOutput, user);

      // Clear inputs
      fragmentInput.value = '';
      if (type.startsWith('image/')) fragmentFileInput.value = '';
    } catch (err) {
      console.error('Failed to create fragment:', err);
      alert('Error creating fragment, check console.');
    }
  };

  // Fetch and render fragments
  try {
    const { fragments } = await getUserFragments(user);
    renderFragments(fragments, fragmentsOutput, user);
  } catch (err) {
    console.error('Failed to fetch fragments:', err);
  }
}



//works
function renderFragments(fragments, container, user) {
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

    // Create a container for buttons
    const buttonsDiv = document.createElement('div');
    buttonsDiv.style.marginTop = '5px';

    // Update button
    // const updateBtn = document.createElement('button');
    // updateBtn.textContent = 'Update';
    // updateBtn.onclick = async () => {
    //   const currentContent = frag.content || '';
    //   const newContent = prompt('Enter new content for this fragment:', currentContent);

    //   if (newContent !== null) {
    //     try {
    //       console.log('Updating fragment', frag.id, 'with content:', newContent);
    //       await updateFragment(user, frag.id, newContent, frag.type);
    //       const { fragments } = await getUserFragments(user);
    //       renderFragments(fragments, container, user);
    //     } catch (err) {
    //       console.error('Failed to update fragment', err);
    //       alert('Error updating fragment');
    //     }
    //   }
    // };


    // Update button
    const updateBtn = document.createElement('button');
    updateBtn.textContent = 'Update';

    // Disable update for image fragments
    if (frag.type.startsWith('image/')) {
      updateBtn.disabled = true;
      updateBtn.title = 'Updating images is not supported';
    } else {
      updateBtn.onclick = async () => {
        const currentContent = frag.content || '';
        const newContent = prompt('Enter new content for this fragment:', currentContent);

        if (newContent !== null) {
          try {
            console.log('Updating fragment', frag.id, 'with content:', newContent);
            await updateFragment(user, frag.id, newContent, frag.type);
            const { fragments } = await getUserFragments(user);
            renderFragments(fragments, container, user);
          } catch (err) {
            console.error('Failed to update fragment', err);
            alert('Error updating fragment');
          }
        }
      };
    }



    // Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.onclick = async () => {
      if (confirm('Are you sure you want to delete this fragment?')) {
        try {
          await deleteFragment(user, frag.id);
          const { fragments } = await getUserFragments(user);
          renderFragments(fragments, container, user);
        } catch (err) {
          console.error('Failed to delete fragment', err);
          alert('Error deleting fragment');
        }
      }
    };


    // VIEW button
const viewBtn = document.createElement('button');
viewBtn.textContent = 'View';
viewBtn.onclick = async () => {
  try {
    const { data, type } = await viewUserFragment(user, frag.id); // <--- renamed here
    let contentDisplay = '';

    if (type.startsWith('image/')) {
      const url = URL.createObjectURL(data);
      contentDisplay = `<img src="${url}" alt="Fragment Image" />`;
    } else if (type === 'application/json') {
      contentDisplay = `<pre>${JSON.stringify(data, null, 2)}</pre>`;
    } else {
      contentDisplay = `<pre>${data}</pre>`;
    }

    li.innerHTML += `<div class="fragment-view">${contentDisplay}</div>`;
  } catch (err) {
    console.error('Failed to fetch fragment:', err);
    alert('Error fetching fragment');
  }
};


    buttonsDiv.appendChild(updateBtn);
    buttonsDiv.appendChild(deleteBtn);
    buttonsDiv.appendChild(viewBtn);
    li.appendChild(buttonsDiv);

    container.appendChild(li);
  });
}


