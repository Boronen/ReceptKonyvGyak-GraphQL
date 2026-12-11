//'nev','kat_id','kep_eleresi_ut','leiras'

export interface receptType{
    id: number,
    nev: string,
    kat_id: number,
    kep_eleresi_ut: string,
    leiras: string
}
export type UjRecept = Omit<receptType, "id">;
