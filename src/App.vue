<script setup></script>

<template>
  <header>
    <div class="wrapper">
      <nav>
        <router-link to="/">Home</router-link>
        <router-link to="/add">Add Book</router-link>
      </nav>
    </div>
  </header>

  <main>
    <router-view />
  </main>
</template>

<style scoped>
header {
  background-color: #333;
  padding: 1rem;
  margin-bottom: 2rem;
}

nav {
  display: flex;
  gap: 1rem;
  justify-content: center;
}

nav a {
  color: white;
  text-decoration: none;
  font-weight: bold;
}

nav a.router-link-exact-active {
  color: #42b983;
}

main {
  text-align: center;
}
</style>
