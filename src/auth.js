// src/auth.js

import { UserManager } from 'oidc-client-ts';

const cognitoAuthConfig = {
  //authority: `https://${process.env.AWS_COGNITO_DOMAIN}`, 
  authority: `https://cognito-idp.us-east-1.amazonaws.com/${process.env.AWS_COGNITO_POOL_ID}`,
  client_id: process.env.AWS_COGNITO_CLIENT_ID,
  redirect_uri: process.env.OAUTH_SIGN_IN_REDIRECT_URL,
  response_type: 'code',
  scope: 'phone openid email',
  
  revokeTokenTypes: ['refresh_token'],
 
  automaticSilentRenew: false,
  post_logout_redirect_uri: window.location.origin,
};

// Create a UserManager instance
const userManager = new UserManager({
  ...cognitoAuthConfig,
});

export async function signIn() {
  
  await userManager.signinRedirect();
}

export async function signOut() {
  await userManager.signoutRedirect();
}


// Create a simplified view of the user, with an extra method for creating the auth headers
// function formatUser(user) {
//   console.log('User Authenticated', { user });
//   return {
//     // If you add any other profile scopes, you can include them here
//     username: user.profile['cognito:username'],
//     email: user.profile.email,
//     idToken: user.id_token,
//     accessToken: user.access_token,
//     authorizationHeaders: (type = 'application/json') => ({
//       'Content-Type': type,
//       Authorization: `Bearer ${user.id_token}`,
//     }),
//   };
// }



//l1
function formatUser(user) {
  console.log('User Authenticated', { user });
  return {
<<<<<<< HEAD
=======
   
>>>>>>> 6f140853ff25c3f07f4038d7573f642f5fea5fad
    username: user.profile['cognito:username'],
    email: user.profile.email,
    idToken: user.id_token,
    accessToken: user.access_token,

    authorizationHeaders: () => ({
      Authorization: `Bearer ${user.id_token}`,
    }),
  };
}


export async function getUser() {
 
  if (window.location.search.includes('code=')) {
    const user = await userManager.signinCallback();
     console.log('[DEBUG] signinCallback user:', user); // <-- log everything
  
    window.history.replaceState({}, document.title, window.location.pathname);
    return formatUser(user);
  }


  const user = await userManager.getUser();
    console.log('[DEBUG] getUser fetched user:', user); // <-- log everything
  return user ? formatUser(user) : null;
}