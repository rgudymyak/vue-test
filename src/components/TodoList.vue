<script setup lang="ts">
import { usePaginate } from '@/composables/paginate';
import { computed, reactive, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useGetTodos } from "../api/useGetTodos";

const route = useRoute()
const router = useRouter()

const URL = 'https://jsonplaceholder.typicode.com/todos'


const { data } = await useGetTodos(URL)
const { currentPage, 
        todosPerPage,
        totalPages,
} = usePaginate()

const searchTodo = ref('')

const filters = reactive({
    search: route.query.search as string || searchTodo,
    category: route.query.category as string || "",
    page: Number(route.query.page) || 1
})

const updateURL = () => {
    const query: any = { ...filters }

    Object.keys(query).forEach(key => {
        if (!query[key] || query[key] === 1) delete query[key];
    })

    router.push({ query })
}

const setCategory = (category: string) => {
    filters.category = category
    filters.page = 1
    updateURL()
}

const handleFilterChange = () => {
    filters.page = 1
    updateURL()
}

watch(() => filters.page, (newPage) => {
  currentPage.value = newPage
})

const changePage = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages.value) return

    filters.page = newPage
    updateURL()
}

const filteredTodos = computed(() => {
    if (filters.category === 'completed') {
        return data.value?.filter(todo => todo.completed)
    } else if (filters.category === 'panding') {
        return data.value?.filter(todo => !todo.completed)
    } else {
        return data.value
    }   
})

const searchTodos = computed(() => {
    if (!searchTodo.value) {
        return filteredTodos.value
    }

    return filteredTodos.value?.filter(todo => todo.title.toLocaleLowerCase().includes(searchTodo.value.toLocaleLowerCase()))
})

const paginatedTodos = computed(() => {
    const start = (filters.page - 1) * todosPerPage.value
    const end = start + todosPerPage.value
    return searchTodos.value?.slice(start, end)
})
</script>

<template lang="pug">
.container
  div
    input(type="text" v-model="filters.search"  @input="handleFilterChange")
    button(@click="setCategory('all')" @change="handleFilterChange") Все задачи
    button(@click="setCategory('completed')" @change="handleFilterChange") Выполненные задачи
    button(@click="setCategory('panding')" @change="handleFilterChange") Невыполненные задачи
  
  .title-wrapper
    .title(v-for="item in paginatedTodos" :key="item.id")
      | {{ item.title }} - {{ item.completed ? 'выполненные' : 'в ожидании' }}
  
  div
    button(@click="changePage(filters.page - 1)" :disabled="filters.page === 1") Назад
    span Страница {{ filters.page }}
    button(@click="changePage(filters.page + 1)" :disabled="filters.page > totalPages") Вперед
</template>

<style>
.container {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 10px;
    margin: 0 auto;
    max-width: 1200px;
    height: 100vh;
}

.title-wrapper {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.title {
    font-size: 16px;
    font-weight: 500;
}
</style>
