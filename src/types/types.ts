export interface Todos {
    userId: number
    id: number
    title: string
    completed: boolean

}

export interface Filters {
    search: string
    category: string
    page: number
}