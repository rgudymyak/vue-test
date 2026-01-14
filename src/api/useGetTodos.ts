import type { Todos } from "@/types/types"
import { ref } from "vue"

export async function useGetTodos(url: string) {
    const data = ref<Todos[]>([])
    await fetch(url).then(res => res.json()).then(json => (data.value = json))

    return { data }
}