<script setup lang="ts">
import { Suspense } from 'vue';
import TodoList from './components/TodoList.vue';
</script>

<template>
  <main>
    <Suspense>
        <template #default>
          <TodoList />
        </template>
        <template #fallback>
          Loading users...
        </template>
    </Suspense>
  </main>
</template>
