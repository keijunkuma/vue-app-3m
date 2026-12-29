<template>
  <h1>Hello App!</h1>
  <p><strong>Current route path:</strong> {{ $route.fullPath }}</p>
  <nav>
    <RouterLink to="/">Go to Home</RouterLink>
    <RouterLink to="/PostPage">Go to Postpage</RouterLink>
    <RouterLink to="/UserPage">Go to Userpage</RouterLink>
    <RouterLink to="/PhotoPage">Go to Photopage</RouterLink>
  </nav>
  <main>
    <RouterView />
  </main>
</template>