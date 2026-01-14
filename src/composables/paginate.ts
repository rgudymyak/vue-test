import { computed, ref } from "vue"

const DATA_LENGTH = 200


export const usePaginate = () => {
    const currentPage = ref(1)
    const todosPerPage = ref(10)
    const totalPages = computed(() => Math.ceil((DATA_LENGTH) / todosPerPage.value))

    return {
        currentPage,
        todosPerPage,
        totalPages,
    }
}