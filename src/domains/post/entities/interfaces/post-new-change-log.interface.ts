export interface IPostNewChangeLog {
    readonly createdAt: Date

    rememberChange(field: string, oldValue: string, newValue: string): void
}