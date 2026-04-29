import { Loan } from "./loan";

export const LOAN_DATA: Loan[] = [
    { id: 1, game: {id: 1, title: 'Juego 1', age: 12, category: { id: 1, name: 'Categoría 1' }, author: { id: 1, name: 'Autor 1', nationality: 'Nacionalidad 1' }}, client: { id: 1, name: 'Cliente 1' }, startDate: new Date('2025-12-01'), endDate: new Date('2026-01-01') },
    { id: 2, game: {id: 2, title: 'Juego 2', age: 22, category: { id: 2, name: 'Categoría 2' }, author: { id: 2, name: 'Autor 2', nationality: 'Nacionalidad 2' }}, client: { id: 2, name: 'Cliente 2' }, startDate: new Date('2026-02-02'), endDate: new Date('2026-03-02') },
    { id: 3, game: {id: 3, title: 'Juego 3', age: 32, category: { id: 3, name: 'Categoría 3' }, author: { id: 3, name: 'Autor 3', nationality: 'Nacionalidad 3' }}, client: { id: 3, name: 'Cliente 3' }, startDate: new Date('2026-03-03'), endDate: new Date('2026-04-01') },
    { id: 4, game: {id: 4, title: 'Juego 4', age: 42, category: { id: 4, name: 'Categoría 4' }, author: { id: 4, name: 'Autor 4', nationality: 'Nacionalidad 4' }}, client: { id: 4, name: 'Cliente 4' }, startDate: new Date('2026-04-04'), endDate: new Date('2026-05-01') },
]
